"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { CheckCircle2, Package, Loader2 } from "lucide-react";
import { formatINR } from "@/lib/format";

interface PublicOrder {
  id: string;
  status: string;
  paymentMethod: string;
  razorpayPaymentId?: string;
  total: number;
  shipping: number;
  subtotal: number;
  discount: number;
  items: { name: string; quantity: number; lineTotal: number }[];
  customer: { name: string; phone: string; city: string; state: string };
  paidAt?: string;
  createdAt: string;
}

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const paymentId = searchParams.get("paymentId");
  const method = searchParams.get("method");

  const [order, setOrder] = useState<PublicOrder | null>(null);
  const [loading, setLoading] = useState(Boolean(orderId));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!orderId) {
      setLoading(false);
      return;
    }
    fetch(`/api/orders/${encodeURIComponent(orderId)}`)
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || "Order not found");
        setOrder(data.order);
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-20 text-stone-500">
        <Loader2 className="h-5 w-5 animate-spin" /> Loading order…
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <div className="text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-500" />
        <h1 className="mt-4 font-serif text-2xl font-bold text-stone-900">
          {order?.paymentMethod === "cod" || method === "cod"
            ? "Order confirmed (COD)"
            : "Payment successful"}
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Thank you for shopping at JN Jewellers.
        </p>
      </div>

      {(orderId || paymentId) && (
        <div className="mt-6 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm">
          {orderId && (
            <p>
              <span className="text-stone-500">Order ID: </span>
              <strong className="font-mono text-stone-900">{orderId}</strong>
            </p>
          )}
          {(paymentId || order?.razorpayPaymentId) && (
            <p className="mt-1">
              <span className="text-stone-500">Payment ID: </span>
              <strong className="font-mono text-stone-900">
                {paymentId || order?.razorpayPaymentId}
              </strong>
            </p>
          )}
          {order && (
            <>
              <p className="mt-1">
                <span className="text-stone-500">Status: </span>
                <span className="font-semibold capitalize text-emerald-700">
                  {order.status}
                </span>
              </p>
              <p className="mt-1">
                <span className="text-stone-500">Ship to: </span>
                {order.customer.name}, {order.customer.city},{" "}
                {order.customer.state}
              </p>
              <ul className="mt-4 space-y-1 border-t border-stone-100 pt-3">
                {order.items.map((item, i) => (
                  <li key={i} className="flex justify-between gap-2">
                    <span className="text-stone-600">
                      {item.name} × {item.quantity}
                    </span>
                    <span>{formatINR(item.lineTotal)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex justify-between border-t border-stone-100 pt-3 font-bold">
                <span>Total paid</span>
                <span>{formatINR(order.total)}</span>
              </div>
            </>
          )}
          {error && !order && (
            <p className="mt-2 text-xs text-amber-700">
              {error}. Save your payment ID for support.
            </p>
          )}
        </div>
      )}

      <div className="mt-6 flex items-start gap-3 rounded-xl bg-amber-50 p-4 text-left text-sm text-amber-950">
        <Package className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
        <p>
          We&apos;ll pack your jewellery with care and ship with insurance. For
          help write to{" "}
          <a
            href="mailto:hello@jnjewellers.com"
            className="font-semibold underline"
          >
            hello@jnjewellers.com
          </a>
          .
        </p>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/products"
          className="rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-stone-900 hover:bg-amber-300"
        >
          Continue shopping
        </Link>
        <Link
          href="/"
          className="rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 hover:bg-stone-50"
        >
          Home
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-stone-500">Loading…</div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
