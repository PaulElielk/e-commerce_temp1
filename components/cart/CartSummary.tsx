import { ButtonLink } from "@/components/ui/ButtonLink";

interface CartSummaryProps {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  valueNotes: string[];
}

export function CartSummary({ subtotal, shipping, tax, total, valueNotes }: CartSummaryProps) {
  return (
    <div className="reveal rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-elevated)] p-6 shadow-[var(--shadow-soft)]">
      <h3 className="font-display text-3xl tracking-tight">Order Summary</h3>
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
      <div className="mt-6 flex flex-col gap-3">
        <ButtonLink href="/checkout" variant="primary">
          Proceed to Checkout
        </ButtonLink>
        <ButtonLink href="/shop" variant="secondary">
          Continue Shopping
        </ButtonLink>
      </div>
      <ul className="mt-6 space-y-2 text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
        {valueNotes.map((note) => (
          <li key={note}>- {note}</li>
        ))}
      </ul>
    </div>
  );
}
