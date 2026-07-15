import clsx from "clsx";

const JEWEL_ICONS: Record<string, string> = {
  rings: "◇",
  necklaces: "◈",
  earrings: "✦",
  bangles: "○",
  pendants: "✧",
  mangalsutra: "❋",
};

export function ProductImage({
  name,
  categorySlug,
  gradient,
  className,
  large,
}: {
  name: string;
  categorySlug: string;
  gradient: string;
  className?: string;
  large?: boolean;
}) {
  const icon = JEWEL_ICONS[categorySlug] ?? "◆";
  return (
    <div
      className={clsx(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br",
        gradient,
        className
      )}
      role="img"
      aria-label={name}
    >
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/50 blur-2xl" />
        <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-amber-300/40 blur-2xl" />
      </div>
      <span
        className={clsx(
          "relative select-none font-serif text-amber-800/40",
          large ? "text-8xl" : "text-5xl"
        )}
      >
        {icon}
      </span>
      <div className="absolute bottom-2 left-2 rounded bg-white/80 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-stone-600 backdrop-blur">
        JN
      </div>
    </div>
  );
}
