import { notFound } from "next/navigation";
import { getProductBySlug, PRODUCTS, formatNaira } from "@/lib/data";
import ProductDetail from "./ProductDetail";
import ProductGrid from "@/components/ProductGrid";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Product not found — doobrystore" };
  return {
    title: `${product.name} — doobrystore`,
    description: product.description
  };
}

export default function ProductPage({ params }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 pb-24 md:pb-10">
      <ProductDetail product={product} />

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="display text-lg font-semibold mb-4">You may also like</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
