import { NextResponse } from "next/server";
import { updateOrderStatus, getOrder } from "@/lib/db";

// POST /api/payment/verify
// body: { orderId, reference }
//
// Verifies a Paystack transaction reference server-side using the secret key
// before marking the order paid. Never trust a client-side "success" callback
// alone — always re-verify with the payment provider.
export async function POST(request) {
  const { orderId, reference } = await request.json();

  if (!orderId || !reference) {
    return NextResponse.json({ error: "orderId and reference are required" }, { status: 400 });
  }

  const order = getOrder(orderId);
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    return NextResponse.json(
      {
        error:
          "Payment verification is not configured. Set PAYSTACK_SECRET_KEY in your environment to enable live payment verification."
      },
      { status: 501 }
    );
  }

  try {
    const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
      headers: { Authorization: `Bearer ${secretKey}` },
      cache: "no-store"
    });
    const data = await res.json();

    if (!res.ok || !data.status) {
      return NextResponse.json({ error: "Verification request failed" }, { status: 502 });
    }

    const paid = data.data?.status === "success" && data.data?.amount === order.total * 100;

    if (!paid) {
      updateOrderStatus(orderId, "failed", { reference });
      return NextResponse.json({ error: "Payment could not be verified", verified: false }, { status: 402 });
    }

    const updated = updateOrderStatus(orderId, "paid", { reference });
    return NextResponse.json({ order: updated, verified: true });
  } catch (err) {
    return NextResponse.json({ error: "Verification error", detail: String(err) }, { status: 500 });
  }
}
