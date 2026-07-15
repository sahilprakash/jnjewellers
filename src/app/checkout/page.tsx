"use client";

import Link from "next/link";
import { useCart } from "@/store/cart";
import { getProductById } from "@/lib/products";
import { formatINR } from "@/lib/format";
import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function CheckoutPage() {
  const { items, subtotal, mrpTotal, clear } = useCart();
  const [mounted, setMounted] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 text-center text-stone-500">
        Loading…
      </div>
    );
  }

  if (placed) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-500" />
        <h1 className="mt-4 font-serif text-2xl font-bold text-stone-900">
          Order placed successfully!
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Thank you for shopping at JN Jewellers. Your order ID is{" "}
          <strong className="text-stone-900">{orderId}</strong>.
        </p>
        <p className="mt-2 text-xs text-stone-500">
          This is a demo checkout — connect Razorpay / Stripe and a real backend
          when you&apos;re ready to accept payments.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-stone-900 hover:bg-amber-300"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="font-serif text-2xl font-bold text-stone-900">
          Nothing to checkout
        </h1>
        <Link
          href="/products"
          className="mt-4 inline-block text-sm font-semibold text-amber-800 hover:underline"
        >
          Browse products
        </Link>
      </div>
    );
  }

  const sub = subtotal();
  const mrp = mrpTotal();
  const shipping = sub >= 2999 ? 0 : 99;
  const total = sub + shipping;

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const id = `JN${Date.now().toString(36).toUpperCase()}`;
    setOrderId(id);
    clear();
    setPlaced(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
        Checkout
      </h1>

      <form
        onSubmit={onSubmit}
        className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]"
      >
        <div className="space-y-6">
          <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wide text-stone-800">
              Delivery address
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Field label="Full name" name="name" required />
              <Field label="Phone" name="phone" type="tel" required />
              <div className="sm:col-span-2">
                <Field label="Address line" name="address" required />
              </div>
              <Field label="City" name="city" required />
              <Field label="PIN code" name="pincode" required />
              <Field label="State" name="state" required />
            </div>
          </section>

          <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wide text-stone-800">
              Payment method
            </h2>
            <div className="mt-4 space-y-2">
              {[
                "UPI (GPay / PhonePe / Paytm)",
                "Credit / Debit Card",
                "Net Banking",
                "Cash on Delivery (select cities)",
              ].map((method, i) => (
                <label
                  key={method}
                  className="flex cursor-pointer items-center gap-3 rounded-lg border border-stone-200 px-3 py-2.5 hover:border-amber-400"
                >
                  <input
                    type="radio"
                    name="payment"
                    defaultChecked={i === 0}
                    className="accent-amber-600"
                    required
                  />
                  <span className="text-sm text-stone-800">{method}</span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs text-stone-500">
              Demo mode: no real payment is charged. Wire Razorpay/Stripe for
              production.
            </p>
          </section>
        </div>

        <aside className="h-fit rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-bold uppercase tracking-wide text-stone-800">
            Order summary
          </h2>
          <ul className="mt-3 max-h-48 space-y-2 overflow-y-auto text-sm">
            {items.map((item) => {
              const p = getProductById(item.productId);
              if (!p) return null;
              return (
                <li key={item.productId} className="flex justify-between gap-2">
                  <span className="line-clamp-1 text-stone-600">
                    {p.name} × {item.quantity}
                  </span>
                  <span className="shrink-0 font-medium">
                    {formatINR(p.price * item.quantity)}
                  </span>
                </li>
              );
            })}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-stone-100 pt-4 text-sm">
            <div className="flex justify-between text-stone-600">
              <dt>MRP</dt>
              <dd>{formatINR(mrp)}</dd>
            </div>
            <div className="flex justify-between text-emerald-700">
              <dt>Discount</dt>
              <dd>−{formatINR(mrp - sub)}</dd>
            </div>
            <div className="flex justify-between text-stone-600">
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? "FREE" : formatINR(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-bold">
              <dt>Total</dt>
              <dd>{formatINR(total)}</dd>
            </div>
          </dl>
          <button
            type="submit"
            className="mt-5 w-full rounded-lg bg-orange-500 py-3 text-sm font-bold text-white hover:bg-orange-400"
          >
            Place order · {formatINR(total)}
          </button>
        </aside>
      </form>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-stone-700">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
      />
    </label>
  );
}
