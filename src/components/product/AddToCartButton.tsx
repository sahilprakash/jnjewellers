"use client";

import { useState } from "react";
import { ShoppingCart, Check, Zap } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCart } from "@/store/cart";

export function AddToCartButton({
  productId,
  large,
}: {
  productId: string;
  large?: boolean;
}) {
  const addItem = useCart((s) => s.addItem);
  const router = useRouter();
  const [added, setAdded] = useState(false);

  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition active:scale-[0.98]";
  const size = large ? "px-6 py-3 text-base" : "px-4 py-2.5 text-sm";

  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => {
          addItem(productId);
          setAdded(true);
          setTimeout(() => setAdded(false), 1500);
        }}
        className={`${base} ${size} bg-amber-400 text-stone-900 hover:bg-amber-300`}
      >
        {added ? (
          <>
            <Check className="h-5 w-5" /> Added to Cart
          </>
        ) : (
          <>
            <ShoppingCart className="h-5 w-5" /> Add to Cart
          </>
        )}
      </button>
      <button
        type="button"
        onClick={() => {
          addItem(productId);
          router.push("/checkout");
        }}
        className={`${base} ${size} bg-orange-500 text-white hover:bg-orange-400`}
      >
        <Zap className="h-5 w-5" /> Buy Now
      </button>
    </div>
  );
}
