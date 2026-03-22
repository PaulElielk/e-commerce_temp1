interface EditorialHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  className?: string;
}

export function EditorialHeading({
  eyebrow,
  title,
  description,
  centered = false,
  className = "",
}: EditorialHeadingProps) {
  const align = centered ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-4 ${align} ${className}`}>
      {eyebrow ? (
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-4xl leading-[0.95] tracking-tight md:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-sm leading-7 text-[var(--color-muted)] md:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
