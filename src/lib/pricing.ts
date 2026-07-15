import { getProductById } from "@/lib/products";
import type { CartItem } from "@/lib/types";

export const FREE_SHIPPING_THRESHOLD = 2999;
export const SHIPPING_FEE = 99;

export interface LineItem {
  productId: string;
  slug: string;
  name: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface OrderTotals {
  items: LineItem[];
  subtotal: number;
  mrpTotal: number;
  discount: number;
  shipping: number;
  total: number;
  /** Amount in paise for Razorpay */
  amountPaise: number;
}

/**
 * Server-authoritative pricing. Never trust client-sent totals.
 */
export function calculateOrderTotals(cartItems: CartItem[]): OrderTotals {
  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    throw new Error("Cart is empty");
  }

  const items: LineItem[] = [];
  let subtotal = 0;
  let mrpTotal = 0;

  for (const raw of cartItems) {
    const productId = String(raw.productId ?? "");
    const quantity = Math.min(10, Math.max(1, Math.floor(Number(raw.quantity) || 1)));
    const product = getProductById(productId);
    if (!product) {
      throw new Error(`Invalid product: ${productId}`);
    }
    if (!product.inStock) {
      throw new Error(`${product.name} is out of stock`);
    }

    const lineTotal = product.price * quantity;
    items.push({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      quantity,
      unitPrice: product.price,
      lineTotal,
    });
    subtotal += lineTotal;
    mrpTotal += product.mrp * quantity;
  }

  const discount = Math.max(0, mrpTotal - subtotal);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  if (total < 1) {
    throw new Error("Order total must be at least ₹1");
  }

  return {
    items,
    subtotal,
    mrpTotal,
    discount,
    shipping,
    total,
    amountPaise: Math.round(total * 100),
  };
}
