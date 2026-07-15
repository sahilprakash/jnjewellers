import { NextResponse } from "next/server";
import {
  getOrderByRazorpayId,
  markOrderPaid,
} from "@/lib/orders";
import { verifyWebhookSignature } from "@/lib/razorpay";

export const runtime = "nodejs";

/**
 * Razorpay webhook for real-time payment events.
 * Configure URL: https://jnjewellers.com/api/payments/webhook
 * Events: payment.captured, payment.failed, order.paid
 * Set RAZORPAY_WEBHOOK_SECRET in env.
 */
export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get("x-razorpay-signature");

    if (process.env.RAZORPAY_WEBHOOK_SECRET) {
      const ok = verifyWebhookSignature(rawBody, signature);
      if (!ok) {
        return NextResponse.json(
          { error: "Invalid webhook signature" },
          { status: 400 }
        );
      }
    } else {
      console.warn(
        "[webhook] RAZORPAY_WEBHOOK_SECRET not set — skipping signature check (dev only)"
      );
    }

    const event = JSON.parse(rawBody) as {
      event: string;
      payload?: {
        payment?: {
          entity?: {
            id?: string;
            order_id?: string;
            status?: string;
          };
        };
        order?: {
          entity?: {
            id?: string;
            status?: string;
          };
        };
      };
    };

    const payment = event.payload?.payment?.entity;
    const orderId = payment?.order_id;

    if (
      (event.event === "payment.captured" || event.event === "order.paid") &&
      orderId &&
      payment?.id
    ) {
      const order = getOrderByRazorpayId(orderId);
      if (order && order.status !== "paid") {
        markOrderPaid(order.id, {
          razorpayPaymentId: payment.id,
        });
        console.info(`[webhook] Marked ${order.id} paid via ${event.event}`);
      }
    }

    if (event.event === "payment.failed" && orderId) {
      const order = getOrderByRazorpayId(orderId);
      if (order) {
        console.warn(`[webhook] Payment failed for order ${order.id}`);
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("[webhook]", err);
    return NextResponse.json({ error: "Webhook handler error" }, { status: 500 });
  }
}
