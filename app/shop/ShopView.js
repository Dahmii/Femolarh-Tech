"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import CategoryNav from "@/components/CategoryNav";
import Filters from "@/components/Filters";
import ProductGrid from "@/components/ProductGrid";
import { CATEGORIES } from "@/lib/data";

export default function ShopView() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const category = searchParams.get("category") || "all";
  const condition = searchParams.get("condition") || "all";
  const q = searchParams.get("q") || "";
  const sort = searchParams.get("sort") || "";
  const featured = searchParams.get("featured") || "";

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (condition !== "all") params.set("condition", condition);
    if (q) params.set("q", q);
    if (sort) params.set("sort", sort);
    if (featured) params.set("featured", featured);

    fetch(`/api/products?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [category, condition, q, sort, featured]);

  const categoryLabel = CATEGORIES.find((c) => c.id === category)?.label;

  return (
    <div className="pb-24 md:pb-10">
      <div className="max-w-6xl mx-auto pt-6">
        <div className="px-4 mb-4">
          <h1 className="display text-2xl font-semibold">
            {q ? `Results for “${q}”` : categoryLabel || "All Products"}
          </h1>
          <p className="text-sm text-mist-400 mt-1">
            {loading ? "Loading…" : `${products.length} product${products.length === 1 ? "" : "s"}`}
          </p>
        </div>

        <div className="mb-4">
          <CategoryNav active={category} />
        </div>

        <div className="mb-5">
          <Filters />
        </div>

        <div className="px-4">
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-square rounded-xl2 bg-ink-850 animate-pulse" />
              ))}
            </div>
          ) : (
            <ProductGrid products={products} />
          )}
        </div>
      </div>
    </div>
  );
}
