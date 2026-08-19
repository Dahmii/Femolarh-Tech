import { NextResponse } from "next/server";
import { getProductById, getProductBySlug } from "@/lib/data";

// GET /api/products/:id  — id may be a product id or slug
export async function GET(_request, { params }) {
  const product = getProductById(params.id) || getProductBySlug(params.id);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }
  return NextResponse.json({ product });
}
