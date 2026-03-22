import Image from "next/image";
import Link from "next/link";
import type { ShopProduct } from "@/content/shop-content";

interface ProductCardProps {
  product: ShopProduct;
  delayMs?: number;
}

export function ProductCard({ product, delayMs = 0 }: ProductCardProps) {
  return (
    <article
      className="group reveal rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-elevated)] p-3 shadow-[var(--shadow-soft)]"
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative mb-4 aspect-[4/5] overflow-hidden rounded-[calc(var(--radius-lg)-0.5rem)] bg-[var(--color-surface)]">
          <Image
            src={product.image}
            alt={`${product.name} placeholder image`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 48vw, 30vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          {product.badge ? (
            <span className="absolute left-3 top-3 rounded-full bg-[var(--color-text)] px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[var(--color-elevated)]">
              {product.badge}
            </span>
          ) : null}
        </div>
        <div className="space-y-2 px-1 pb-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-3xl leading-none tracking-tight">{product.name}</h3>
            <p className="text-sm uppercase tracking-[0.14em] text-[var(--color-muted)]">
              ${product.price}
            </p>
          </div>
          <p className="text-sm leading-7 text-[var(--color-muted)]">{product.subtitle}</p>
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
            {product.category}
          </p>
        </div>
      </Link>
    </article>
  );
}
