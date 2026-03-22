import { ButtonLink } from "@/components/ui/ButtonLink";

interface ProductPurchaseProps {
  name: string;
  subtitle: string;
  price: number;
  badge?: string;
  category: string;
  description: string;
  colorways: string[];
  sizes: string[];
}

export function ProductPurchase({
  name,
  subtitle,
  price,
  badge,
  category,
  description,
  colorways,
  sizes,
}: ProductPurchaseProps) {
  return (
    <div className="reveal space-y-6">
      <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
        <span>{category}</span>
        <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />
        <span>Ready to ship</span>
        {badge ? (
          <>
            <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />
            <span className="text-[var(--color-accent-strong)]">{badge}</span>
          </>
        ) : null}
      </div>
      <div>
        <h1 className="font-display text-5xl leading-[0.95] tracking-tight md:text-6xl">
          {name}
        </h1>
        <p className="mt-3 text-base leading-7 text-[var(--color-muted)]">{subtitle}</p>
      </div>
      <p className="text-2xl uppercase tracking-[0.12em] text-[var(--color-text)]">
        ${price}
      </p>
      <p className="text-sm leading-7 text-[var(--color-muted)]">{description}</p>
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
          Colors
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {colorways.map((color) => (
            <span
              key={color}
              className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-xs uppercase tracking-[0.16em]"
            >
              {color}
            </span>
          ))}
        </div>
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">Sizes</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {sizes.map((size) => (
            <span
              key={size}
              className="rounded-full border border-[var(--color-border)] bg-[var(--color-elevated)] px-4 py-2 text-xs uppercase tracking-[0.16em]"
            >
              {size}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-4 pt-2">
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full bg-[var(--color-text)] px-6 py-3 text-sm uppercase tracking-[0.08em] text-[var(--color-surface)] transition duration-300 hover:bg-[var(--color-accent-strong)]"
        >
          Add to Bag
        </button>
        <ButtonLink href="/#cta" variant="secondary">
          Book Styling
        </ButtonLink>
      </div>
      <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
        Free shipping on orders over $200
      </p>
    </div>
  );
}
