import Link from "next/link";
import { CATEGORIES } from "@/lib/data";
import CategoryIcon from "./CategoryIcon";

export default function CategoryNav({ active = "all" }) {
  const all = [{ id: "all", label: "All", icon: "all" }, ...CATEGORIES];

  return (
    <nav aria-label="Shop by category" className="w-full">
      <div className="flex gap-4 overflow-x-auto no-scrollbar px-4 py-1 sm:flex-wrap sm:justify-center sm:overflow-visible">
        {all.map((cat) => {
          const isActive = active === cat.id;
          return (
            <Link
              key={cat.id}
              href={cat.id === "all" ? "/shop" : `/shop?category=${cat.id}`}
              className="flex flex-col items-center gap-2 shrink-0 w-16 group tap-scale"
            >
              <span
                className={`flex items-center justify-center w-14 h-14 rounded-full border-2 transition-colors ${
                  isActive
                    ? "border-amber-500 bg-amber-500/10"
                    : "border-amber-500/70 bg-ink-850 group-hover:bg-amber-500/10"
                }`}
              >
                <CategoryIcon name={cat.icon} className="w-6 h-6 text-amber-400" />
              </span>
              <span className="text-[11px] leading-tight text-mist-200 text-center group-hover:text-white">
                {cat.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
