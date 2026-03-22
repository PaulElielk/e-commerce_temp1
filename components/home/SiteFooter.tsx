import Link from "next/link";
import type { FooterLinkGroup } from "@/content/home-content";

interface SiteFooterProps {
  blurb: string;
  groups: FooterLinkGroup[];
  legal: string;
}

export function SiteFooter({ blurb, groups, legal }: SiteFooterProps) {
  return (
    <footer id="footer" className="border-t border-[var(--color-border)]">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.2fr_1fr] md:px-10">
        <div>
          <p className="font-display text-3xl leading-tight tracking-tight md:text-4xl">
            Designed as a reusable luxury-fashion homepage baseline.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--color-muted)]">{blurb}</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="transition hover:text-[var(--color-accent-strong)]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-[var(--color-border)] px-6 py-5 text-xs uppercase tracking-[0.16em] text-[var(--color-muted)] md:px-10">
        <div className="mx-auto max-w-7xl">{legal}</div>
      </div>
    </footer>
  );
}
