import type { OrderTotals } from "@/lib/pricing";

export type PaymentStatus =
  | "created"
  | "pending"
  | "paid"
  | "failed"
  | "refunded";

export interface CustomerDetails {
  name: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  pincode: string;
  state: string;
}

export interface StoreOrder {
  id: string;
  receipt: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  razorpaySignature?: string;
  status: PaymentStatus;
  paymentMethod: "razorpay" | "cod";
  customer: CustomerDetails;
  totals: OrderTotals;
  createdAt: string;
  paidAt?: string;
  notes?: string;
}

/**
 * In-memory order store.
 * Swap for Postgres / Redis in production (same interface).
 */
const ordersById = new Map<string, StoreOrder>();
const ordersByRazorpayId = new Map<string, string>();

export function createOrderId(): string {
  return `JN${Date.now().toString(36).toUpperCase()}${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;
}

export function saveOrder(order: StoreOrder): StoreOrder {
  ordersById.set(order.id, order);
  if (order.razorpayOrderId) {
    ordersByRazorpayId.set(order.razorpayOrderId, order.id);
  }
  return order;
}

export function getOrder(id: string): StoreOrder | undefined {
  return ordersById.get(id);
}

export function getOrderByRazorpayId(
  razorpayOrderId: string
): StoreOrder | undefined {
  const id = ordersByRazorpayId.get(razorpayOrderId);
  return id ? ordersById.get(id) : undefined;
}

export function markOrderPaid(
  orderId: string,
  payment: {
    razorpayPaymentId: string;
    razorpaySignature?: string;
  }
): StoreOrder | undefined {
  const order = ordersById.get(orderId);
  if (!order) return undefined;
  const updated: StoreOrder = {
    ...order,
    status: "paid",
    razorpayPaymentId: payment.razorpayPaymentId,
    razorpaySignature: payment.razorpaySignature,
    paidAt: new Date().toISOString(),
  };
  ordersById.set(orderId, updated);
  return updated;
}

export function toPublicOrder(order: StoreOrder) {
  return {
    id: order.id,
    receipt: order.receipt,
    status: order.status,
    paymentMethod: order.paymentMethod,
    razorpayOrderId: order.razorpayOrderId,
    razorpayPaymentId: order.razorpayPaymentId,
    customer: {
      name: order.customer.name,
      phone: order.customer.phone,
      city: order.customer.city,
      state: order.customer.state,
      pincode: order.customer.pincode,
    },
    items: order.totals.items.map((i) => ({
      name: i.name,
      quantity: i.quantity,
      unitPrice: i.unitPrice,
      lineTotal: i.lineTotal,
    })),
    subtotal: order.totals.subtotal,
    shipping: order.totals.shipping,
    discount: order.totals.discount,
    total: order.totals.total,
    createdAt: order.createdAt,
    paidAt: order.paidAt,
  };
}
