interface ProductDetailsProps {
  highlights: string[];
  materials: string[];
  care: string[];
  sizes: string[];
}

export function ProductDetails({ highlights, materials, care, sizes }: ProductDetailsProps) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-elevated)] p-6">
        <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
          Highlights
        </h3>
        <ul className="mt-4 space-y-2 text-sm text-[var(--color-muted)]">
          {highlights.map((item) => (
            <li key={item}>- {item}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-elevated)] p-6">
        <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
          Materials
        </h3>
        <ul className="mt-4 space-y-2 text-sm text-[var(--color-muted)]">
          {materials.map((item) => (
            <li key={item}>- {item}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-elevated)] p-6">
        <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">Care</h3>
        <ul className="mt-4 space-y-2 text-sm text-[var(--color-muted)]">
          {care.map((item) => (
            <li key={item}>- {item}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-elevated)] p-6">
        <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
          Size Range
        </h3>
        <p className="mt-4 text-sm text-[var(--color-muted)]">
          {sizes.join(", ")}
        </p>
        <p className="mt-2 text-xs uppercase tracking-[0.16em] text-[var(--color-accent-strong)]">
          Size guide coming soon
        </p>
      </div>
    </div>
  );
}
