import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Account",
};

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 className="font-serif text-2xl font-bold text-stone-900">Your account</h1>
      <p className="mt-3 text-sm text-stone-600">
        Sign-in, order history, and saved addresses will plug in here when you
        connect auth (e.g. NextAuth / Clerk) and a database. The storefront is
        already structured for it.
      </p>
      <Link
        href="/products"
        className="mt-6 inline-flex rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-stone-900 hover:bg-amber-300"
      >
        Continue shopping
      </Link>
    </div>
  );
}
