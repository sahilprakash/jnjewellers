import { NextResponse } from "next/server";
import { isRazorpayConfigured } from "@/lib/razorpay";

/** Public payment config for the checkout UI (never exposes secrets). */
export async function GET() {
  return NextResponse.json({
    razorpayEnabled: isRazorpayConfigured(),
    currency: "INR",
    methods: {
      upi: true,
      card: true,
      netbanking: true,
      wallet: true,
      cod: true,
    },
  });
}
