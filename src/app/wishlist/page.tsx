import type { Metadata } from "next";
import Link from "next/link";
import { Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Wishlist",
};

export default function WishlistPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <Heart className="mx-auto h-12 w-12 text-stone-300" />
      <h1 className="mt-4 font-serif text-2xl font-bold text-stone-900">
        Wishlist
      </h1>
      <p className="mt-2 text-sm text-stone-600">
        Save favourites for later — coming with user accounts. For now, add
        pieces to your cart anytime.
      </p>
      <Link
        href="/products"
        className="mt-6 inline-flex rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-stone-900 hover:bg-amber-300"
      >
        Browse jewellery
      </Link>
    </div>
  );
}
