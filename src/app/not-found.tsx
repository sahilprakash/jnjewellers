import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <p className="text-sm font-semibold text-amber-700">404</p>
      <h1 className="mt-2 font-serif text-3xl font-bold text-stone-900">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-stone-600">
        This page doesn&apos;t sparkle yet. Head back to the collection.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-stone-900 hover:bg-amber-300"
      >
        Go home
      </Link>
    </div>
  );
}
