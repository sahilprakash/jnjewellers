import { Star } from "lucide-react";
import clsx from "clsx";

export function StarRating({
  rating,
  size = "sm",
  showValue = false,
}: {
  rating: number;
  size?: "sm" | "md";
  showValue?: boolean;
}) {
  const dim = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";
  return (
    <div className="inline-flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star
            key={n}
            className={clsx(
              dim,
              n <= Math.round(rating)
                ? "fill-amber-400 text-amber-400"
                : "fill-stone-200 text-stone-200"
            )}
          />
        ))}
      </div>
      {showValue && (
        <span className="text-sm font-medium text-stone-700">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
