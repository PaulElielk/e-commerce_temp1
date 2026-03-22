import Image from "next/image";
import Link from "next/link";
import type { ShopProduct } from "@/content/shop-content";

interface CartItemRowProps {
  product: ShopProduct;
  quantity: number;
  note?: string;
}

export function CartItemRow({ product, quantity, note }: CartItemRowProps) {
  const lineTotal = product.price * quantity;

  return (
    <div className="reveal grid gap-6 border-b border-[var(--color-border)] py-6 md:grid-cols-[120px_1fr_auto] md:items-center">
      <Link
        href={`/product/${product.id}`}
        className="relative aspect-[4/5] w-24 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)]"
      >
        <Image
          src={product.image}
          alt={`${product.name} thumbnail`}
          fill
          sizes="96px"
          className="object-cover"
        />
      </Link>
      <div className="space-y-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
            {product.category}
          </p>
          <h3 className="font-display text-3xl leading-tight">{product.name}</h3>
          <p className="text-sm text-[var(--color-muted)]">{product.subtitle}</p>
        </div>
        {note ? (
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-accent-strong)]">
            {note}
          </p>
        ) : null}
        <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
          <span>Qty</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="h-8 w-8 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-sm"
            >
              -
            </button>
            <span className="min-w-[32px] text-center">{quantity}</span>
            <button
              type="button"
              className="h-8 w-8 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-sm"
            >
              +
            </button>
          </div>
          <button
            type="button"
            className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)] underline underline-offset-4"
          >
            Remove
          </button>
        </div>
      </div>
      <div className="text-right text-xs uppercase tracking-[0.16em] text-[var(--color-muted)] md:text-right">
        <p>Item Total</p>
        <p className="mt-2 text-lg text-[var(--color-text)]">${lineTotal}</p>
      </div>
    </div>
  );
}
