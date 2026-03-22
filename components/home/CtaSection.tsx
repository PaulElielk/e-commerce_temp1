import type { ActionLink } from "@/content/home-content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";

interface CtaSectionProps {
  title: string;
  description: string;
  action: ActionLink;
}

export function CtaSection({ title, description, action }: CtaSectionProps) {
  return (
    <Section id="cta" className="py-14 md:py-20">
      <div className="reveal rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-text)] px-6 py-12 text-center text-[var(--color-surface)] shadow-[var(--shadow-soft)] md:px-12">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted-on-dark)]">
          Private Access
        </p>
        <h2 className="font-display mt-4 text-4xl leading-[0.95] tracking-tight md:text-6xl">
          {title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--color-muted-on-dark)] md:text-base">
          {description}
        </p>
        <div className="mt-8">
          <ButtonLink
            href={action.href}
            variant={action.variant}
            className="border border-transparent bg-[var(--color-surface)] text-[var(--color-text)] hover:bg-[var(--color-accent)]"
          >
            {action.label}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
