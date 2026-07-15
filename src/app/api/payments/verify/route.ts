import { NextResponse } from "next/server";
import {
  getOrder,
  getOrderByRazorpayId,
  markOrderPaid,
  toPublicOrder,
} from "@/lib/orders";
import { verifyPaymentSignature } from "@/lib/razorpay";

export const runtime = "nodejs";

interface VerifyBody {
  orderId: string;
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as VerifyBody;

    const {
      orderId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = body;

    if (
      !orderId ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return NextResponse.json(
        { error: "Missing payment verification fields" },
        { status: 400 }
      );
    }

    const order =
      getOrder(orderId) ?? getOrderByRazorpayId(razorpay_order_id);

    if (!order) {
      return NextResponse.json(
        { error: "Order not found. It may have expired — please try again." },
        { status: 404 }
      );
    }

    if (
      order.razorpayOrderId &&
      order.razorpayOrderId !== razorpay_order_id
    ) {
      return NextResponse.json(
        { error: "Order ID mismatch" },
        { status: 400 }
      );
    }

    if (order.status === "paid") {
      return NextResponse.json({
        success: true,
        alreadyPaid: true,
        order: toPublicOrder(order),
      });
    }

    const valid = verifyPaymentSignature({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature,
    });

    if (!valid) {
      return NextResponse.json(
        { error: "Invalid payment signature. Payment not confirmed." },
        { status: 400 }
      );
    }

    const paid = markOrderPaid(order.id, {
      razorpayPaymentId: razorpay_payment_id,
      razorpaySignature: razorpay_signature,
    });

    if (!paid) {
      return NextResponse.json(
        { error: "Failed to update order" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      order: toPublicOrder(paid),
    });
  } catch (err) {
    console.error("[verify]", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Payment verification failed",
      },
      { status: 500 }
    );
  }
}
