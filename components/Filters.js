"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { CATEGORIES, CONDITIONS } from "@/lib/data";

export default function Filters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const category = searchParams.get("category") || "all";
  const condition = searchParams.get("condition") || "all";
  const sort = searchParams.get("sort") || "";

  function updateParam(key, value) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap items-center gap-2 px-4 sm:px-0">
      <select
        value={category}
        onChange={(e) => updateParam("category", e.target.value)}
        className="bg-ink-850 border border-ink-700 text-sm text-white rounded-full px-3 py-2 focus:border-volt-500 outline-none"
      >
        <option value="all">All Categories</option>
        {CATEGORIES.map((c) => (
          <option key={c.id} value={c.id}>{c.label}</option>
        ))}
      </select>

      <select
        value={condition}
        onChange={(e) => updateParam("condition", e.target.value)}
        className="bg-ink-850 border border-ink-700 text-sm text-white rounded-full px-3 py-2 focus:border-volt-500 outline-none"
      >
        <option value="all">Any Condition</option>
        {CONDITIONS.map((c) => (
          <option key={c.id} value={c.id}>{c.label}</option>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => updateParam("sort", e.target.value)}
        className="bg-ink-850 border border-ink-700 text-sm text-white rounded-full px-3 py-2 focus:border-volt-500 outline-none ml-auto"
      >
        <option value="">Sort: Featured</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="newest">Newest</option>
      </select>
    </div>
  );
}
