import Image from "next/image";
import type { HeroContent } from "@/content/home-content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";

interface HeroSectionProps {
  hero: HeroContent;
}

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <Section className="pb-12 pt-14 md:pb-20 md:pt-20">
      <div className="grid items-end gap-8 md:grid-cols-[1.05fr_0.95fr] md:gap-12">
        <div className="reveal space-y-8">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">
            {hero.eyebrow}
          </p>
          <h1 className="font-display max-w-3xl text-5xl leading-[0.9] tracking-tight md:text-7xl">
            {hero.title}
          </h1>
          <p className="max-w-xl text-base leading-8 text-[var(--color-muted)] md:text-lg">
            {hero.description}
          </p>
          <div className="flex flex-wrap gap-4">
            {hero.actions.map((action) => (
              <ButtonLink key={action.label} href={action.href} variant={action.variant}>
                {action.label}
              </ButtonLink>
            ))}
          </div>
        </div>
        <div className="reveal reveal-delay-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-soft)]">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 45vw"
            />
          </div>
          <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
            {hero.image.note}
          </p>
        </div>
      </div>
    </Section>
  );
}
