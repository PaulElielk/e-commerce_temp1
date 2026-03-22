import type { AuthPageContent } from "@/content/auth-content";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { Section } from "@/components/ui/Section";
import { AuthForm } from "@/components/auth/AuthForm";

interface AuthPageProps {
  content: AuthPageContent;
}

export function AuthPage({ content }: AuthPageProps) {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <SiteHeader
        brandName={content.brandName}
        announcement={content.announcement}
        nav={content.nav}
        cta={content.headerCta}
      />
      <main>
        <Section className="pb-6 pt-14 md:pb-10 md:pt-18">
          <div className="reveal max-w-3xl space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
              {content.hero.eyebrow}
            </p>
            <h1 className="font-display text-5xl leading-[0.9] tracking-tight md:text-7xl">
              {content.hero.title}
            </h1>
            <p className="text-base leading-8 text-[var(--color-muted)] md:text-lg">
              {content.hero.description}
            </p>
          </div>
        </Section>
        <Section className="pt-0">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <AuthForm />
            <div className="reveal rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-soft)]">
              <h2 className="font-display text-3xl tracking-tight">Member Benefits</h2>
              <ul className="mt-6 space-y-3 text-sm text-[var(--color-muted)]">
                {content.benefits.map((benefit) => (
                  <li key={benefit}>- {benefit}</li>
                ))}
              </ul>
              <div className="mt-8 rounded-[var(--radius-md)] border border-dashed border-[var(--color-border)] p-5 text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">
                Private access invitations are sent weekly.
              </div>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter
        blurb={content.footer.blurb}
        groups={content.footer.groups}
        legal={content.footer.legal}
      />
    </div>
  );
}
