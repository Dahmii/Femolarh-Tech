"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatNaira } from "@/lib/data";
import { useCart } from "@/components/CartProvider";
import { productInquiryLink } from "@/lib/whatsapp";

export default function ProductDetail({ product }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const isNew = product.condition === "new";

  function handleAdd() {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  function handleBuyNow() {
    addItem(product, qty);
    router.push("/checkout");
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="relative aspect-square bg-ink-850 border border-ink-700 rounded-xl2 overflow-hidden">
        <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
        <span
          className={`absolute top-3 left-3 mono text-xs font-medium px-2.5 py-1 rounded-full ${
            isNew ? "bg-volt-500/90 text-white" : "bg-amber-500/90 text-ink-950"
          }`}
        >
          {isNew ? "BRAND NEW" : "UK USED — PREMIUM"}
        </span>
      </div>

      <div className="flex flex-col">
        <nav className="text-xs text-mist-400 mb-2 flex items-center gap-1.5">
          <Link href="/shop" className="hover:text-volt-400">Shop</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category}`} className="hover:text-volt-400 capitalize">
            {product.category}
          </Link>
        </nav>

        <h1 className="display text-2xl sm:text-3xl font-semibold leading-tight">{product.name}</h1>

        <div className="flex items-baseline gap-3 mt-4">
          <span className="mono text-2xl font-semibold text-white">{formatNaira(product.price)}</span>
          {product.oldPrice && (
            <span className="mono text-base text-mist-400 line-through">{formatNaira(product.oldPrice)}</span>
          )}
        </div>

        <p className="text-sm text-mist-300 mt-4 leading-relaxed">{product.description}</p>

        <div className="mt-5">
          <h3 className="text-xs font-semibold text-mist-200 uppercase tracking-wide mb-2">Specifications</h3>
          <ul className="grid grid-cols-2 gap-2">
            {product.specs.map((s) => (
              <li key={s} className="mono text-xs text-mist-300 bg-ink-850 border border-ink-700 rounded-lg px-3 py-2">
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex items-center gap-2 text-xs">
          <span className={`w-2 h-2 rounded-full ${product.stock > 0 ? "bg-green-400" : "bg-red-400"}`} />
          <span className="text-mist-300">
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </span>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <div className="flex items-center border border-ink-700 rounded-full h-11">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-10 h-full flex items-center justify-center text-lg text-mist-300 hover:text-white"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-8 text-center text-sm mono">{qty}</span>
            <button
              onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
              className="w-10 h-full flex items-center justify-center text-lg text-mist-300 hover:text-white"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <button
            onClick={handleAdd}
            disabled={product.stock === 0}
            className="flex-1 h-11 rounded-full bg-ink-850 border border-volt-500 text-volt-400 text-sm font-semibold hover:bg-volt-500/10 transition-colors tap-scale disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {added ? "Added ✓" : "Add to Cart"}
          </button>
        </div>

        <div className="mt-3 flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleBuyNow}
            disabled={product.stock === 0}
            className="flex-1 h-11 rounded-full bg-volt-600 hover:bg-volt-500 text-white text-sm font-semibold transition-colors tap-scale disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Buy Now
          </button>
          <a
            href={productInquiryLink(product)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 h-11 rounded-full bg-[#25D366] text-ink-950 text-sm font-semibold flex items-center justify-center gap-2 hover:brightness-105 transition-all tap-scale"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 3a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.9-1.2A8.5 8.5 0 1 0 12 3Z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Ask on WhatsApp
          </a>
        </div>

        <p className="text-xs text-mist-500 mt-5">
          Warranty and delivery details are confirmed at checkout. Nationwide delivery available on every order.
        </p>
      </div>
    </div>
  );
}
