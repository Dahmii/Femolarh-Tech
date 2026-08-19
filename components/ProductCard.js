"use client";

import Image from "next/image";
import Link from "next/link";
import { formatNaira } from "@/lib/data";
import { useCart } from "./CartProvider";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const isNew = product.condition === "new";
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : null;

  return (
    <div className="group relative flex flex-col bg-ink-850 border border-ink-700 rounded-xl2 overflow-hidden hover:border-volt-500/60 transition-colors">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-square bg-ink-800">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 22vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <span
            className={`absolute top-2 left-2 mono text-[10px] font-medium px-2 py-1 rounded-full ${
              isNew ? "bg-volt-500/90 text-white" : "bg-amber-500/90 text-ink-950"
            }`}
          >
            {isNew ? "NEW" : "UK USED"}
          </span>
          {discount && (
            <span className="absolute top-2 right-2 mono text-[10px] font-semibold px-2 py-1 rounded-full bg-ink-950/80 text-white border border-ink-700">
              -{discount}%
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-col gap-1.5 p-3 flex-1">
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-sm font-medium text-white leading-snug line-clamp-2 hover:text-volt-400 transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-baseline gap-2 mt-auto pt-1">
          <span className="mono text-sm font-semibold text-white">{formatNaira(product.price)}</span>
          {product.oldPrice && (
            <span className="mono text-xs text-mist-400 line-through">{formatNaira(product.oldPrice)}</span>
          )}
        </div>
        <button
          onClick={() => addItem(product, 1)}
          className="mt-2 w-full h-9 rounded-full bg-volt-600 hover:bg-volt-500 text-white text-xs font-semibold transition-colors tap-scale"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
