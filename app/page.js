import Link from "next/link";
import CategoryNav from "@/components/CategoryNav";
import ProductGrid from "@/components/ProductGrid";
import { PRODUCTS, BUSINESS } from "@/lib/data";

export default function HomePage() {
  const featured = PRODUCTS.filter((p) => p.featured);
  const newArrivals = [...PRODUCTS].sort((a, b) => (a.id < b.id ? 1 : -1)).slice(0, 8);
  const ukUsed = PRODUCTS.filter((p) => p.condition === "uk-used").slice(0, 8);

  return (
    <div className="pb-24 md:pb-0">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink-800">
        <div className="absolute inset-0 bg-gradient-to-br from-volt-700/20 via-ink-950 to-ink-950" />
        <div className="relative max-w-6xl mx-auto px-4 pt-10 pb-8 sm:pt-16 sm:pb-14">
          
          <h1 className="display text-3xl sm:text-5xl font-semibold leading-[1.1] tracking-tight max-w-xl">
            Brand new & premium UK-used devices, verified before they reach you.
          </h1>
          <p className="text-mist-300 mt-4 max-w-md text-sm sm:text-base">
            iPhones, Samsung, laptops, and accessories — tested, graded, and delivered nationwide with warranty on every order.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Link
              href="/shop"
              className="h-11 px-6 rounded-full bg-volt-600 hover:bg-volt-500 text-white text-sm font-semibold flex items-center transition-colors tap-scale"
            >
              Shop Now
            </Link>
            <Link
              href="/shop?condition=uk-used"
              className="h-11 px-6 rounded-full border border-ink-700 hover:border-volt-500 text-sm font-medium flex items-center transition-colors tap-scale"
            >
              Browse UK Used
            </Link>
          </div>
        </div>
      </section>

      {/* Category nav */}
      <section className="max-w-6xl mx-auto py-6">
        <h2 className="display text-sm font-semibold text-mist-200 px-4 mb-3 uppercase tracking-wide">
          Shop by Category
        </h2>
        <CategoryNav />
      </section>

      {/* Trust strip */}
      <section className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Verified Devices", detail: "Every unit tested & graded" },
          { label: "Warranty Included", detail: "Up to 1 year coverage" },
          { label: "Nationwide Delivery", detail: "Fast, tracked shipping" },
          { label: "WhatsApp Support", detail: "Real humans, real fast" }
        ].map((t) => (
          <div key={t.label} className="bg-ink-850 border border-ink-700 rounded-xl2 p-3">
            <p className="text-xs font-semibold text-white">{t.label}</p>
            <p className="text-[11px] text-mist-400 mt-0.5">{t.detail}</p>
          </div>
        ))}
      </section>

      {/* Featured */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="display text-lg font-semibold">Featured</h2>
          <Link href="/shop?featured=true" className="text-xs text-volt-400 font-medium hover:text-volt-300">
            View all
          </Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      {/* New arrivals */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="display text-lg font-semibold">New Arrivals</h2>
          <Link href="/shop?sort=newest" className="text-xs text-volt-400 font-medium hover:text-volt-300">
            View all
          </Link>
        </div>
        <ProductGrid products={newArrivals} />
      </section>

      {/* UK Used */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="display text-lg font-semibold">UK Used — Premium Grade</h2>
            <p className="text-xs text-mist-400 mt-0.5">Clean IMEI, verified battery health, inspected by our team.</p>
          </div>
          <Link href="/shop?condition=uk-used" className="text-xs text-volt-400 font-medium hover:text-volt-300 shrink-0 ml-3">
            View all
          </Link>
        </div>
        <ProductGrid products={ukUsed} />
      </section>

      {/* Location banner */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-ink-850 border border-ink-700 rounded-xl2 p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
          <div>
            <h3 className="display font-semibold text-white">Visit our store in OAU campus and UI campus</h3>
            {/* <p className="text-sm text-mist-300 mt-1">{BUSINESS.address}, {BUSINESS.city}</p> */}
          </div>
          <Link
            href="/shop"
            className="h-11 px-6 rounded-full bg-volt-600 hover:bg-volt-500 text-white text-sm font-semibold flex items-center justify-center transition-colors tap-scale shrink-0"
          >
            Shop the full catalog
          </Link>
        </div>
      </section>
    </div>
  );
}
