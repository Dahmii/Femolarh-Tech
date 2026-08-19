"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "./CartProvider";

export default function Header() {
  const router = useRouter();
  const { count } = useCart();
  const [q, setQ] = useState("");

  function handleSearch(e) {
    e.preventDefault();
    router.push(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : "/shop");
  }

  return (
    <header className="sticky top-0 z-40 bg-ink-950/95 backdrop-blur border-b border-ink-800">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="w-9 h-9 rounded-full bg-volt-500 flex items-center justify-center display font-bold text-white text-sm">
            FT.
          </span>
          <span className="display font-semibold text-lg tracking-tight hidden xs:inline">
            Femolarh<span className="text-volt-400">Tech</span>
          </span>
        </Link>

        <form onSubmit={handleSearch} className="flex-1 hidden md:flex">
          <div className="w-full flex items-center bg-ink-850 border border-ink-700 rounded-full px-4 h-10 focus-within:border-volt-500">
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-mist-400 mr-2 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
            </svg>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search iPhone, Samsung, laptops…"
              className="bg-transparent outline-none text-sm w-full placeholder:text-mist-400"
            />
          </div>
        </form>

        <div className="flex items-center gap-3 ml-auto">
          <Link
            href="/shop"
            className="hidden sm:inline text-sm text-mist-200 hover:text-white transition-colors"
          >
            Shop
          </Link>
          <Link href="/cart" className="relative flex items-center justify-center w-10 h-10 rounded-full bg-ink-850 border border-ink-700 hover:border-volt-500 transition-colors tap-scale">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="9" cy="20" r="1.4" />
              <circle cx="17" cy="20" r="1.4" />
              <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-volt-500 text-[10px] font-semibold flex items-center justify-center text-white">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      <form onSubmit={handleSearch} className="md:hidden px-4 pb-3">
        <div className="w-full flex items-center bg-ink-850 border border-ink-700 rounded-full px-4 h-10 focus-within:border-volt-500">
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-mist-400 mr-2 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search iPhone, Samsung, laptops…"
            className="bg-transparent outline-none text-sm w-full placeholder:text-mist-400"
          />
        </div>
      </form>
    </header>
  );
}
