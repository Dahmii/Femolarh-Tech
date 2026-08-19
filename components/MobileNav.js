"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";
import { generalInquiryLink } from "@/lib/whatsapp";

const ITEMS = [
  {
    href: "/",
    label: "Home",
    icon: (active) => (
      <path d="M4 11.5 12 4l8 7.5M6 10v9h12v-9" strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 2.2 : 1.8} />
    )
  },
  {
    href: "/shop",
    label: "Shop",
    icon: (active) => (
      <>
        <rect x="4" y="7" width="16" height="13" rx="1.6" strokeWidth={active ? 2.2 : 1.8} />
        <path d="M8 7V6a4 4 0 0 1 8 0v1" strokeWidth={active ? 2.2 : 1.8} strokeLinecap="round" />
      </>
    )
  },
  {
    href: "/cart",
    label: "Cart",
    icon: (active) => (
      <>
        <circle cx="9" cy="20" r="1.3" strokeWidth={active ? 2.2 : 1.8} />
        <circle cx="17" cy="20" r="1.3" strokeWidth={active ? 2.2 : 1.8} />
        <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6" strokeLinecap="round" strokeLinejoin="round" strokeWidth={active ? 2.2 : 1.8} />
      </>
    )
  }
];

export default function MobileNav() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-ink-900/95 backdrop-blur border-t border-ink-800 pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-4 h-16">
        {ITEMS.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} className="flex flex-col items-center justify-center gap-1 tap-scale relative">
              <svg viewBox="0 0 24 24" fill="none" stroke={active ? "#3d6bff" : "#8a92a3"} className="w-5 h-5">
                {item.icon(active)}
              </svg>
              <span className={`text-[10px] ${active ? "text-volt-400 font-medium" : "text-mist-400"}`}>
                {item.label}
              </span>
              {item.href === "/cart" && count > 0 && (
                <span className="absolute top-1 right-6 min-w-[16px] h-[16px] px-1 rounded-full bg-volt-500 text-[9px] font-semibold flex items-center justify-center text-white">
                  {count}
                </span>
              )}
            </Link>
          );
        })}
        <a
          href={generalInquiryLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 tap-scale"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="#2fd66b" className="w-5 h-5">
            <path
              d="M12 3a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.9-1.2A8.5 8.5 0 1 0 12 3Z"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M9 10.2c.3 2 2.1 3.8 4.1 4.1.9.1 1.1-.5 1.5-1 .1-.2 0-.4-.2-.5l-1.3-.6c-.2-.1-.4 0-.5.1l-.3.4c-.8-.4-1.5-1.1-1.9-1.9l.4-.3c.1-.1.2-.3.1-.5l-.6-1.3c-.1-.2-.3-.3-.5-.2-.6.4-1.1.6-.8 1.7Z" fill="#2fd66b" stroke="none" />
          </svg>
          <span className="text-[10px] text-mist-400">WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
