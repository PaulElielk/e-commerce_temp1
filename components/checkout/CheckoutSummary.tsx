import Image from "next/image";
import Link from "next/link";
import type { CartLineItem } from "@/components/cart/CartPage";

interface CheckoutSummaryProps {
  items: CartLineItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export function CheckoutSummary({
  items,
  subtotal,
  shipping,
  tax,
  total,
}: CheckoutSummaryProps) {
  return (
    <div className="reveal rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-soft)]">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-3xl tracking-tight">Order Summary</h3>
        <Link
          href="/cart"
          className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)] underline underline-offset-4"
        >
          Edit Cart
        </Link>
      </div>
      <div className="mt-6 space-y-4">
        {items.map((item) => (
          <div key={item.product.id} className="flex items-center gap-4">
            <div className="relative h-16 w-12 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-elevated)]">
              <Image
                src={item.product.image}
                alt={`${item.product.name} thumbnail`}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="flex-1">
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
                {item.product.category}
              </p>
              <p className="text-sm text-[var(--color-text)]">{item.product.name}</p>
              <p className="text-xs text-[var(--color-muted)]">Qty {item.quantity}</p>
            </div>
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
              ${item.product.price * item.quantity}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-6 space-y-3 text-sm text-[var(--color-muted)]">
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span className="text-[var(--color-text)]">${subtotal}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Shipping</span>
          <span className="text-[var(--color-text)]">${shipping}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Estimated tax</span>
          <span className="text-[var(--color-text)]">${tax}</span>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border)] pt-4 text-base">
          <span className="uppercase tracking-[0.16em]">Total</span>
          <span className="text-[var(--color-text)]">${total}</span>
        </div>
      </div>
    </div>
  );
}
