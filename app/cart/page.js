"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { formatNaira } from "@/lib/data";
import { cartOrderLink } from "@/lib/whatsapp";

export default function CartPage() {
  const { items, updateQty, removeItem, total, hydrated } = useCart();

  if (hydrated && items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center pb-24 md:pb-10">
        <div className="w-16 h-16 mx-auto rounded-full border-2 border-amber-500/70 flex items-center justify-center mb-5">
          <svg viewBox="0 0 24 24" className="w-7 h-7 text-amber-400" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="9" cy="20" r="1.4" />
            <circle cx="17" cy="20" r="1.4" />
            <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 className="display text-xl font-semibold mb-2">Your cart is empty</h1>
        <p className="text-sm text-mist-400 mb-6">Browse the catalog and add something you like.</p>
        <Link href="/shop" className="inline-flex h-11 px-6 rounded-full bg-volt-600 hover:bg-volt-500 text-white text-sm font-semibold items-center tap-scale">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 pb-32 md:pb-10">
      <h1 className="display text-2xl font-semibold mb-6">Your Cart</h1>

      <div className="flex flex-col gap-3">
        {items.map((item) => (
          <div key={item.id} className="flex gap-3 bg-ink-850 border border-ink-700 rounded-xl2 p-3">
            <div className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden bg-ink-800">
              <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
            </div>
            <div className="flex-1 flex flex-col justify-between min-w-0">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-white line-clamp-2">{item.name}</p>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-mist-400 hover:text-red-400 shrink-0"
                  aria-label={`Remove ${item.name}`}
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center border border-ink-700 rounded-full h-8">
                  <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-7 h-full text-mist-300 hover:text-white">−</button>
                  <span className="w-6 text-center text-xs mono">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-7 h-full text-mist-300 hover:text-white">+</button>
                </div>
                <span className="mono text-sm font-semibold">{formatNaira(item.price * item.qty)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-ink-850 border border-ink-700 rounded-xl2 p-4">
        <div className="flex items-center justify-between text-sm text-mist-300 mb-1">
          <span>Subtotal</span>
          <span className="mono">{formatNaira(total)}</span>
        </div>
        <p className="text-xs text-mist-500 mb-4">Delivery fee calculated at checkout based on location.</p>

        <Link
          href="/checkout"
          className="w-full h-12 rounded-full bg-volt-600 hover:bg-volt-500 text-white text-sm font-semibold flex items-center justify-center transition-colors tap-scale"
        >
          Proceed to Checkout
        </Link>

        <a
          href={cartOrderLink(items)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full mt-3 h-12 rounded-full bg-[#25D366] text-ink-950 text-sm font-semibold flex items-center justify-center gap-2 hover:brightness-105 transition-all tap-scale"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 3a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.9-1.2A8.5 8.5 0 1 0 12 3Z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Order via WhatsApp
        </a>
      </div>
    </div>
  );
}
