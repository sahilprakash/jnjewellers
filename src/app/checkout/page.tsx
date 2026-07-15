"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/store/cart";
import { getProductById } from "@/lib/products";
import { formatINR } from "@/lib/format";
import { loadRazorpayScript } from "@/lib/load-razorpay";
import { useEffect, useState } from "react";
import {
  CheckCircle2,
  CreditCard,
  Loader2,
  ShieldCheck,
  Smartphone,
  Building2,
  Banknote,
} from "lucide-react";
import type { RazorpaySuccessResponse } from "@/types/razorpay";

type PaymentMethod = "razorpay" | "cod";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, mrpTotal, clear } = useCart();
  const [mounted, setMounted] = useState(false);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [razorpayEnabled, setRazorpayEnabled] = useState(false);
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("razorpay");
  const [codPlaced, setCodPlaced] = useState<string | null>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    fetch("/api/payments/config")
      .then((r) => r.json())
      .then((d: { razorpayEnabled?: boolean }) => {
        setRazorpayEnabled(Boolean(d.razorpayEnabled));
        if (!d.razorpayEnabled) setPaymentMethod("cod");
      })
      .catch(() => setRazorpayEnabled(false));
  }, []);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 text-center text-stone-500">
        Loading…
      </div>
    );
  }

  if (codPlaced) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-500" />
        <h1 className="mt-4 font-serif text-2xl font-bold text-stone-900">
          COD order placed
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Order ID: <strong>{codPlaced}</strong>. Pay cash/UPI when your
          jewellery is delivered.
        </p>
        <Link
          href={`/order/success?orderId=${encodeURIComponent(codPlaced)}&method=cod`}
          className="mt-6 inline-flex rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-stone-900 hover:bg-amber-300"
        >
          View order details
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

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setPaying(true);

    const form = e.currentTarget;
    const fd = new FormData(form);
    const customer = {
      name: String(fd.get("name") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      email: String(fd.get("email") ?? ""),
      address: String(fd.get("address") ?? ""),
      city: String(fd.get("city") ?? ""),
      pincode: String(fd.get("pincode") ?? ""),
      state: String(fd.get("state") ?? ""),
    };

    try {
      const res = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
          })),
          customer,
          paymentMethod,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not create order");
      }

      // Cash on Delivery
      if (data.mode === "cod") {
        clear();
        setCodPlaced(data.orderId);
        setPaying(false);
        return;
      }

      // Razorpay Checkout
      const scriptOk = await loadRazorpayScript();
      if (!scriptOk || !window.Razorpay) {
        throw new Error(
          "Could not load Razorpay. Check your network and try again."
        );
      }

      const jnOrderId = data.orderId as string;

      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency || "INR",
        name: "JN Jewellers",
        description: `Order ${jnOrderId}`,
        order_id: data.razorpayOrderId,
        prefill: {
          name: data.prefill?.name || customer.name,
          contact: data.prefill?.contact || customer.phone,
          email: data.prefill?.email || customer.email,
        },
        notes: {
          jn_order_id: jnOrderId,
        },
        theme: { color: "#f59e0b" },
        handler: async (response: RazorpaySuccessResponse) => {
          try {
            const verifyRes = await fetch("/api/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                orderId: jnOrderId,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const verifyData = await verifyRes.json();
            if (!verifyRes.ok) {
              throw new Error(verifyData.error || "Verification failed");
            }
            clear();
            router.push(
              `/order/success?orderId=${encodeURIComponent(jnOrderId)}&paymentId=${encodeURIComponent(response.razorpay_payment_id)}`
            );
          } catch (err) {
            setError(
              err instanceof Error
                ? err.message
                : "Payment received but verification failed. Contact support with your payment ID."
            );
            setPaying(false);
          }
        },
        modal: {
          ondismiss: () => {
            setPaying(false);
            setError("Payment cancelled. You can try again when ready.");
          },
        },
      });

      rzp.on("payment.failed", (resp: unknown) => {
        const r = resp as { error?: { description?: string } };
        setError(
          r?.error?.description ||
            "Payment failed. Please try another method."
        );
        setPaying(false);
      });

      rzp.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
      setPaying(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
        Secure checkout
      </h1>
      <p className="mt-1 flex items-center gap-1.5 text-sm text-stone-500">
        <ShieldCheck className="h-4 w-4 text-emerald-600" />
        PCI-compliant payments via Razorpay · UPI, cards, netbanking
      </p>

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
              <Field label="Full name" name="name" required autoComplete="name" />
              <Field
                label="Phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="10-digit mobile"
              />
              <div className="sm:col-span-2">
                <Field
                  label="Email (for payment receipt)"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="optional but recommended"
                />
              </div>
              <div className="sm:col-span-2">
                <Field
                  label="Address line"
                  name="address"
                  required
                  autoComplete="street-address"
                />
              </div>
              <Field label="City" name="city" required autoComplete="address-level2" />
              <Field
                label="PIN code"
                name="pincode"
                required
                autoComplete="postal-code"
                pattern="\d{6}"
                placeholder="6 digits"
              />
              <Field
                label="State"
                name="state"
                required
                autoComplete="address-level1"
              />
            </div>
          </section>

          <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-bold uppercase tracking-wide text-stone-800">
              Payment method
            </h2>

            {!razorpayEnabled && (
              <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                Online payments need Razorpay keys. Add{" "}
                <code className="font-mono">RAZORPAY_KEY_ID</code> and{" "}
                <code className="font-mono">RAZORPAY_KEY_SECRET</code> to{" "}
                <code className="font-mono">.env.local</code>, then restart the
                server. COD is still available.
              </div>
            )}

            <div className="mt-4 space-y-2">
              <PayOption
                selected={paymentMethod === "razorpay"}
                disabled={!razorpayEnabled}
                onSelect={() => setPaymentMethod("razorpay")}
                icon={<Smartphone className="h-5 w-5" />}
                title="Pay online (recommended)"
                desc="UPI · Cards · Netbanking · Wallets — powered by Razorpay"
              />
              <PayOption
                selected={paymentMethod === "cod"}
                onSelect={() => setPaymentMethod("cod")}
                icon={<Banknote className="h-5 w-5" />}
                title="Cash on Delivery"
                desc="Pay when jewellery is delivered (select cities)"
              />
            </div>

            {paymentMethod === "razorpay" && razorpayEnabled && (
              <div className="mt-4 flex flex-wrap gap-3 text-xs text-stone-500">
                <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2 py-1">
                  <Smartphone className="h-3.5 w-3.5" /> UPI
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2 py-1">
                  <CreditCard className="h-3.5 w-3.5" /> Cards
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2 py-1">
                  <Building2 className="h-3.5 w-3.5" /> Netbanking
                </span>
              </div>
            )}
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

          {error && (
            <p className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={paying}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-orange-500 py-3 text-sm font-bold text-white hover:bg-orange-400 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {paying ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Processing…
              </>
            ) : paymentMethod === "cod" ? (
              <>Place COD order · {formatINR(total)}</>
            ) : (
              <>Pay securely · {formatINR(total)}</>
            )}
          </button>
          <p className="mt-2 text-center text-[11px] text-stone-400">
            Amounts are recalculated on the server. You only pay the verified
            total.
          </p>
        </aside>
      </form>
    </div>
  );
}

function PayOption({
  selected,
  disabled,
  onSelect,
  icon,
  title,
  desc,
}: {
  selected: boolean;
  disabled?: boolean;
  onSelect: () => void;
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onSelect}
      className={`flex w-full items-start gap-3 rounded-lg border px-3 py-3 text-left transition ${
        selected
          ? "border-amber-500 bg-amber-50 ring-1 ring-amber-400"
          : "border-stone-200 hover:border-amber-300"
      } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
    >
      <span
        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
          selected
            ? "border-amber-600 bg-amber-600"
            : "border-stone-300 bg-white"
        }`}
      >
        {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
      </span>
      <span className="text-amber-800">{icon}</span>
      <span>
        <span className="block text-sm font-semibold text-stone-900">
          {title}
        </span>
        <span className="block text-xs text-stone-500">{desc}</span>
      </span>
    </button>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
  placeholder,
  pattern,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  pattern?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="font-medium text-stone-700">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        pattern={pattern}
        className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
      />
    </label>
  );
}
