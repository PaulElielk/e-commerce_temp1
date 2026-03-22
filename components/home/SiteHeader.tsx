import Link from "next/link";
import type { ActionLink, NavItem } from "@/content/home-content";
import { ButtonLink } from "@/components/ui/ButtonLink";

interface SiteHeaderProps {
  brandName: string;
  announcement: string;
  nav: NavItem[];
  cta: ActionLink;
}

export function SiteHeader({ brandName, announcement, nav, cta }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-bg)]/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl flex-col px-6 py-4 md:px-10">
        <p className="mb-3 text-center text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)] md:text-left">
          {announcement}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display text-2xl tracking-[0.08em] text-[var(--color-text)] md:text-3xl"
          >
            {brandName}
          </Link>
          <nav className="order-3 flex w-full flex-wrap justify-center gap-6 text-xs uppercase tracking-[0.2em] text-[var(--color-muted)] md:order-2 md:w-auto md:justify-end">
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition hover:text-[var(--color-text)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="order-2 md:order-3">
            <ButtonLink href={cta.href} variant={cta.variant}>
              {cta.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
