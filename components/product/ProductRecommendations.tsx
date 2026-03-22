import type { ShopProduct } from "@/content/shop-content";
import { ProductCard } from "@/components/shop/ProductCard";

interface ProductRecommendationsProps {
  products: ShopProduct[];
}

export function ProductRecommendations({ products }: ProductRecommendationsProps) {
  return (
    <div className="space-y-6">
      <div className="reveal flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">
          You may also like
        </h2>
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
          Curated pairing
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} delayMs={100 + index * 40} />
        ))}
      </div>
    </div>
  );
}
