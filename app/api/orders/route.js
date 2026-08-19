import { NextResponse } from "next/server";
import { getProductById } from "@/lib/data";
import { createOrder, listOrders } from "@/lib/db";

// POST /api/orders
// body: { customer: {name, phone, email, address, city}, items: [{id, qty}], paymentMethod: "paystack" | "whatsapp" }
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { customer, items, paymentMethod } = body || {};

  if (!customer || !customer.name || !customer.phone || !customer.address) {
    return NextResponse.json(
      { error: "Missing required customer details (name, phone, address)" },
      { status: 400 }
    );
  }
  if (!Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  // Re-price server-side from the catalog so client cannot tamper with totals.
  const lineItems = [];
  for (const item of items) {
    const product = getProductById(item.id);
    if (!product) {
      return NextResponse.json({ error: `Unknown product: ${item.id}` }, { status: 400 });
    }
    const qty = Math.max(1, Number(item.qty) || 1);
    lineItems.push({
      id: product.id,
      name: product.name,
      price: product.price,
      qty,
      subtotal: product.price * qty
    });
  }

  const total = lineItems.reduce((sum, li) => sum + li.subtotal, 0);

  const order = createOrder({
    customer,
    items: lineItems,
    total,
    paymentMethod: paymentMethod === "whatsapp" ? "whatsapp" : "paystack",
    status: paymentMethod === "whatsapp" ? "awaiting_confirmation" : "pending"
  });

  return NextResponse.json({ order }, { status: 201 });
}

// GET /api/orders — lightweight listing (would be auth-gated in production)
export async function GET() {
  return NextResponse.json({ orders: listOrders() });
}
