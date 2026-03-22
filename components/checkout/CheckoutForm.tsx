import type { PaymentOption, ShippingOption } from "@/content/checkout-content";

interface CheckoutFormProps {
  shippingOptions: ShippingOption[];
  paymentOptions: PaymentOption[];
  trustNotes: string[];
}

const inputBase =
  "w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]";

export function CheckoutForm({
  shippingOptions,
  paymentOptions,
  trustNotes,
}: CheckoutFormProps) {
  return (
    <div className="reveal space-y-10 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-elevated)] p-6 shadow-[var(--shadow-soft)]">
      <section className="space-y-4">
        <h2 className="font-display text-3xl tracking-tight">Contact</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <input className={inputBase} placeholder="Email address" type="email" />
          <input className={inputBase} placeholder="Phone (optional)" type="tel" />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-3xl tracking-tight">Shipping Address</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <input className={inputBase} placeholder="First name" />
          <input className={inputBase} placeholder="Last name" />
        </div>
        <input className={inputBase} placeholder="Street address" />
        <input className={inputBase} placeholder="Apartment, suite (optional)" />
        <div className="grid gap-4 md:grid-cols-3">
          <input className={inputBase} placeholder="City" />
          <input className={inputBase} placeholder="State / Region" />
          <input className={inputBase} placeholder="Postal code" />
        </div>
        <input className={inputBase} placeholder="Country" />
        <label className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
          <input type="checkbox" className="h-4 w-4 accent-[var(--color-accent-strong)]" />
          Billing address same as shipping
        </label>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-3xl tracking-tight">Shipping Method</h2>
        <div className="space-y-3">
          {shippingOptions.map((option, index) => (
            <label
              key={option.id}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-md)] border px-4 py-3 text-sm ${
                index === 0
                  ? "border-[var(--color-text)] bg-[var(--color-surface)]"
                  : "border-[var(--color-border)] bg-transparent"
              }`}
            >
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
                  {option.label}
                </p>
                <p className="text-sm text-[var(--color-text)]">{option.detail}</p>
              </div>
              <span className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
                ${option.price}
              </span>
            </label>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-display text-3xl tracking-tight">Payment</h2>
        <div className="space-y-3">
          {paymentOptions.map((option, index) => (
            <label
              key={option.id}
              className={`flex items-center justify-between rounded-[var(--radius-md)] border px-4 py-3 text-sm ${
                index === 0
                  ? "border-[var(--color-text)] bg-[var(--color-surface)]"
                  : "border-[var(--color-border)] bg-transparent"
              }`}
            >
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
                  {option.label}
                </p>
                <p className="text-sm text-[var(--color-text)]">{option.detail}</p>
              </div>
            </label>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <input className={inputBase} placeholder="Card number" />
          <input className={inputBase} placeholder="Name on card" />
          <input className={inputBase} placeholder="MM / YY" />
          <input className={inputBase} placeholder="CVC" />
        </div>
      </section>

      <div className="flex flex-col gap-3">
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full bg-[var(--color-text)] px-6 py-3 text-sm uppercase tracking-[0.08em] text-[var(--color-surface)] transition duration-300 hover:bg-[var(--color-accent-strong)]"
        >
          Place Order
        </button>
        <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
          By placing the order you agree to the terms and privacy policy.
        </p>
      </div>

      <ul className="space-y-2 text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
        {trustNotes.map((note) => (
          <li key={note}>- {note}</li>
        ))}
      </ul>
    </div>
  );
}
