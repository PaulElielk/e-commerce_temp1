import Link from "next/link";
import type { ShopCategory, ShopFilterItem, ShopSort, ShopSortItem } from "@/content/shop-content";

interface ShopFiltersProps {
  categories: ShopFilterItem[];
  sorts: ShopSortItem[];
  activeCategory: ShopCategory;
  activeSort: ShopSort;
}

function buildShopHref(category: ShopCategory, sort: ShopSort) {
  const params = new URLSearchParams();
  if (category !== "all") {
    params.set("category", category);
  }
  if (sort !== "featured") {
    params.set("sort", sort);
  }
  const query = params.toString();
  return query ? `/shop?${query}` : "/shop";
}

export function ShopFilters({
  categories,
  sorts,
  activeCategory,
  activeSort,
}: ShopFiltersProps) {
  return (
    <div className="reveal mb-10 space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        {categories.map((category) => {
          const isActive = activeCategory === category.value;
          return (
            <Link
              key={category.value}
              href={buildShopHref(category.value, activeSort)}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.16em] transition ${
                isActive
                  ? "border-[var(--color-text)] bg-[var(--color-text)] text-[var(--color-elevated)]"
                  : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)] hover:border-[var(--color-accent)] hover:text-[var(--color-text)]"
              }`}
            >
              {category.label}
            </Link>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
        <span>Sort:</span>
        {sorts.map((sortOption) => {
          const isActive = activeSort === sortOption.value;
          return (
            <Link
              key={sortOption.value}
              href={buildShopHref(activeCategory, sortOption.value)}
              className={`transition ${isActive ? "text-[var(--color-text)] underline underline-offset-4" : "hover:text-[var(--color-text)]"}`}
            >
              {sortOption.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
