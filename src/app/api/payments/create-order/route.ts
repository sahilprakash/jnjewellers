import { NextResponse } from "next/server";
import { calculateOrderTotals } from "@/lib/pricing";
import {
  createOrderId,
  saveOrder,
  type CustomerDetails,
} from "@/lib/orders";
import {
  getRazorpayInstance,
  getRazorpayKeyId,
  isRazorpayConfigured,
} from "@/lib/razorpay";
import type { CartItem } from "@/lib/types";

export const runtime = "nodejs";

interface CreateOrderBody {
  items: CartItem[];
  customer: CustomerDetails;
  paymentMethod?: "razorpay" | "cod";
}

function validateCustomer(c: CustomerDetails): string | null {
  if (!c?.name?.trim()) return "Name is required";
  if (!c?.phone?.trim() || c.phone.replace(/\D/g, "").length < 10)
    return "Valid phone number is required";
  if (!c?.address?.trim()) return "Address is required";
  if (!c?.city?.trim()) return "City is required";
  if (!c?.pincode?.trim() || !/^\d{6}$/.test(c.pincode.trim()))
    return "Valid 6-digit PIN code is required";
  if (!c?.state?.trim()) return "State is required";
  return null;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreateOrderBody;
    const paymentMethod = body.paymentMethod ?? "razorpay";

    const customerError = validateCustomer(body.customer);
    if (customerError) {
      return NextResponse.json({ error: customerError }, { status: 400 });
    }

    let totals;
    try {
      totals = calculateOrderTotals(body.items ?? []);
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "Invalid cart" },
        { status: 400 }
      );
    }

    const customer: CustomerDetails = {
      name: body.customer.name.trim(),
      phone: body.customer.phone.replace(/\D/g, "").slice(-10),
      email: body.customer.email?.trim() || undefined,
      address: body.customer.address.trim(),
      city: body.customer.city.trim(),
      pincode: body.customer.pincode.trim(),
      state: body.customer.state.trim(),
    };

    const orderId = createOrderId();
    const receipt = orderId.slice(0, 40);

    // Cash on Delivery — no Razorpay order
    if (paymentMethod === "cod") {
      const order = saveOrder({
        id: orderId,
        receipt,
        status: "pending",
        paymentMethod: "cod",
        customer,
        totals,
        createdAt: new Date().toISOString(),
        notes: "COD — collect on delivery",
      });

      return NextResponse.json({
        success: true,
        mode: "cod",
        orderId: order.id,
        total: order.totals.total,
      });
    }

    if (!isRazorpayConfigured()) {
      return NextResponse.json(
        {
          error:
            "Online payments are not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to .env.local",
          code: "RAZORPAY_NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    const razorpay = getRazorpayInstance();
    const rzOrder = await razorpay.orders.create({
      amount: totals.amountPaise,
      currency: "INR",
      receipt,
      notes: {
        jn_order_id: orderId,
        customer_name: customer.name,
        customer_phone: customer.phone,
      },
    });

    saveOrder({
      id: orderId,
      receipt,
      razorpayOrderId: rzOrder.id,
      status: "created",
      paymentMethod: "razorpay",
      customer,
      totals,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      mode: "razorpay",
      orderId,
      razorpayOrderId: rzOrder.id,
      amount: totals.amountPaise,
      currency: "INR",
      keyId: getRazorpayKeyId(),
      prefill: {
        name: customer.name,
        contact: customer.phone,
        email: customer.email ?? "",
      },
      summary: {
        subtotal: totals.subtotal,
        shipping: totals.shipping,
        discount: totals.discount,
        total: totals.total,
      },
    });
  } catch (err) {
    console.error("[create-order]", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Failed to create payment order",
      },
      { status: 500 }
    );
  }
}
