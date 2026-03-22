import type { ShopProduct } from "@/content/shop-content";
import { ProductCard } from "@/components/shop/ProductCard";

interface ProductGridProps {
  products: ShopProduct[];
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)] bg-[var(--color-elevated)] p-10 text-center">
        <h3 className="font-display text-4xl tracking-tight">No products in this filter.</h3>
        <p className="mt-3 text-sm text-[var(--color-muted)]">
          Update `content/shop-content.ts` or switch category/sort.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} delayMs={80 + index * 40} />
      ))}
    </div>
  );
}
