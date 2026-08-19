import { NextResponse } from "next/server";
import { PRODUCTS } from "@/lib/data";

// GET /api/products?category=iphone&condition=new&q=pro&min=0&max=2000000&sort=price-asc
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const condition = searchParams.get("condition");
  const q = searchParams.get("q")?.toLowerCase().trim();
  const min = searchParams.get("min");
  const max = searchParams.get("max");
  const sort = searchParams.get("sort");
  const featured = searchParams.get("featured");

  let results = [...PRODUCTS];

  if (category && category !== "all") {
    results = results.filter((p) => p.category === category);
  }
  if (condition && condition !== "all") {
    results = results.filter((p) => p.condition === condition);
  }
  if (q) {
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.specs.some((s) => s.toLowerCase().includes(q))
    );
  }
  if (min) results = results.filter((p) => p.price >= Number(min));
  if (max) results = results.filter((p) => p.price <= Number(max));
  if (featured === "true") results = results.filter((p) => p.featured);

  if (sort === "price-asc") results.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") results.sort((a, b) => b.price - a.price);
  if (sort === "newest") results.sort((a, b) => (a.id < b.id ? 1 : -1));

  return NextResponse.json({ count: results.length, products: results });
}
