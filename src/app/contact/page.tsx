import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact JN Jewellers customer care for orders, sizing, and support.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-serif text-3xl font-bold text-stone-900">Contact us</h1>
      <p className="mt-2 text-stone-600">
        We&apos;re here 10 AM – 8 PM IST, seven days a week.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {[
          {
            icon: Phone,
            title: "Phone",
            body: "+91 99999 00000",
            href: "tel:+919999900000",
          },
          {
            icon: Mail,
            title: "Email",
            body: "hello@jnjewellers.com",
            href: "mailto:hello@jnjewellers.com",
          },
          {
            icon: MapPin,
            title: "Studio",
            body: "India (pan-India shipping)",
          },
          {
            icon: Clock,
            title: "Hours",
            body: "10:00 – 20:00 IST",
          },
        ].map(({ icon: Icon, title, body, href }) => (
          <div
            key={title}
            className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
          >
            <Icon className="h-5 w-5 text-amber-600" />
            <h2 className="mt-2 text-sm font-semibold text-stone-900">{title}</h2>
            {href ? (
              <a href={href} className="mt-1 block text-sm text-amber-800 hover:underline">
                {body}
              </a>
            ) : (
              <p className="mt-1 text-sm text-stone-600">{body}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
