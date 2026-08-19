"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { formatNaira, BUSINESS } from "@/lib/data";

export default function OrderConfirmationPage({ params }) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/orders/${params.id}`)
      .then((res) => res.json())
      .then((data) => setOrder(data.order || null))
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return <div className="max-w-lg mx-auto px-4 py-20 text-center text-mist-400 text-sm">Loading order…</div>;
  }

  if (!order) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <h1 className="display text-xl font-semibold mb-2">Order not found</h1>
        <p className="text-sm text-mist-400 mb-6">We couldn't find that order reference.</p>
        <Link href="/shop" className="inline-flex h-11 px-6 rounded-full bg-volt-600 hover:bg-volt-500 text-white text-sm font-semibold items-center tap-scale">
          Continue shopping
        </Link>
      </div>
    );
  }

  const paid = order.status === "paid";
  const awaitingWa = order.status === "awaiting_confirmation";

  return (
    <div className="max-w-lg mx-auto px-4 py-14 pb-24 md:pb-14 text-center">
      <div
        className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-5 ${
          paid ? "bg-volt-500/15 border-2 border-volt-500" : "bg-amber-500/15 border-2 border-amber-500"
        }`}
      >
        <svg viewBox="0 0 24 24" className={`w-7 h-7 ${paid ? "text-volt-400" : "text-amber-400"}`} fill="none" stroke="currentColor" strokeWidth="1.8">
          {paid ? <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M12 8v5l3 3" strokeLinecap="round" strokeLinejoin="round" />}
        </svg>
      </div>

      <h1 className="display text-2xl font-semibold mb-2">
        {paid ? "Order confirmed" : awaitingWa ? "Order received — confirm on WhatsApp" : "Order placed"}
      </h1>
      <p className="text-sm text-mist-400 mb-6">
        Reference <span className="mono text-white">{order.id}</span>
      </p>

      <div className="bg-ink-850 border border-ink-700 rounded-xl2 p-4 text-left mb-6">
        {order.items.map((i) => (
          <div key={i.id} className="flex justify-between text-sm py-1.5 border-b border-ink-800 last:border-0">
            <span className="text-mist-300">{i.qty}x {i.name}</span>
            <span className="mono">{formatNaira(i.subtotal)}</span>
          </div>
        ))}
        <div className="flex justify-between text-base font-semibold pt-3 mt-1">
          <span>Total</span>
          <span className="mono">{formatNaira(order.total)}</span>
        </div>
      </div>

      <p className="text-sm text-mist-300 mb-8">
        {paid
          ? "Payment received. We'll reach out on " + order.customer.phone + " to confirm delivery details."
          : "We've saved your order. Please confirm it with us on WhatsApp so we can arrange delivery — reply with your order reference above."}
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href={`https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(`Hi doobrystore, following up on order ${order.id}.`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="h-11 px-6 rounded-full bg-[#25D366] text-ink-950 text-sm font-semibold flex items-center justify-center gap-2 hover:brightness-105 tap-scale"
        >
          Chat with us
        </a>
        <Link href="/shop" className="h-11 px-6 rounded-full border border-ink-700 hover:border-volt-500 text-sm font-medium flex items-center justify-center tap-scale">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
