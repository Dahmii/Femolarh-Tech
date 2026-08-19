import Link from "next/link";
import { BUSINESS } from "@/lib/data";
import { generalInquiryLink } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-ink-800 bg-ink-900 pb-20 md:pb-0">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-8 rounded-full bg-volt-500 flex items-center justify-center display font-bold text-sm">
              FT.
            </span>
            <span className="display font-semibold text-base">
              Femolarh<span className="text-volt-400">Tech</span>
            </span>
          </div>
          <p className="text-sm text-mist-300 leading-relaxed">
            Brand new and premium UK-used phones, laptops, and electronics — tested, graded, and backed by warranty.
          </p>
          <span className="inline-flex items-center gap-1.5 mt-4 text-xs font-medium text-amber-400 mono">
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M12 3v18" strokeLinecap="round" />
            </svg>
            {BUSINESS.delivery}
          </span>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Shop</h3>
          <ul className="space-y-2 text-sm text-mist-300">
            <li><Link href="/shop?category=iphone" className="hover:text-volt-400">iPhone</Link></li>
            <li><Link href="/shop?category=samsung" className="hover:text-volt-400">Samsung</Link></li>
            <li><Link href="/shop?category=laptop" className="hover:text-volt-400">Laptops</Link></li>
            <li><Link href="/shop?category=accessories" className="hover:text-volt-400">Accessories</Link></li>
            <li><Link href="/shop?condition=uk-used" className="hover:text-volt-400">UK Used – Premium</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Visit the store</h3>
          <address className="not-italic text-sm text-mist-300 leading-relaxed">
            {BUSINESS.address}<br />
            {BUSINESS.city}<br />
            {BUSINESS.hours}
          </address>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-3">Talk to us</h3>
          <a
            href={generalInquiryLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mb-3 text-sm font-medium text-[#2fd66b] hover:brightness-110"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 3a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.9-1.2A8.5 8.5 0 1 0 12 3Z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            WhatsApp: +{BUSINESS.whatsappNumber}
          </a>
          <p className="text-sm text-mist-300">{BUSINESS.email}</p>
        </div>
      </div>

      <div className="border-t border-ink-800">
        <div className="max-w-6xl mx-auto px-4 py-4 text-xs text-mist-400 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</span>
          <span>Obafemi Awolowo University, Ile-Ife, Osun State</span>
        </div>
      </div>
    </footer>
  );
}
