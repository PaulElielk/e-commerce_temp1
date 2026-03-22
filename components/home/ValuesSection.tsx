import type { ValueItem } from "@/content/home-content";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { Section } from "@/components/ui/Section";

interface ValuesSectionProps {
  title: string;
  description: string;
  values: ValueItem[];
}

export function ValuesSection({ title, description, values }: ValuesSectionProps) {
  return (
    <Section id="craft" className="bg-[var(--color-surface)]">
      <EditorialHeading
        title={title}
        description={description}
        className="reveal mb-10"
        centered
      />
      <div className="grid gap-5 md:grid-cols-3">
        {values.map((value, index) => (
          <article
            key={value.title}
            className="reveal rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-elevated)] p-7"
            style={{ animationDelay: `${0.1 + index * 0.08}s` }}
          >
            <h3 className="font-display text-3xl tracking-tight">{value.title}</h3>
            <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
              {value.description}
            </p>
          </article>
        ))}
      </div>
    </Section>
  );
}
