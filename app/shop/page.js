import { Suspense } from "react";
import ShopView from "./ShopView";

export const metadata = {
  title: "Shop — doobrystore",
  description: "Browse brand new and premium UK-used phones, laptops, and electronics."
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="max-w-6xl mx-auto px-4 py-10 text-mist-400 text-sm">Loading catalog…</div>}>
      <ShopView />
    </Suspense>
  );
}
