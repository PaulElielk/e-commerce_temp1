import type { CheckoutPageContent } from "@/content/checkout-content";
import type { CartLineItem } from "@/components/cart/CartPage";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { Section } from "@/components/ui/Section";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { CheckoutSummary } from "@/components/checkout/CheckoutSummary";

interface CheckoutPageProps {
  content: CheckoutPageContent;
  items: CartLineItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export function CheckoutPage({
  content,
  items,
  subtotal,
  shipping,
  tax,
  total,
}: CheckoutPageProps) {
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
            <CheckoutForm
              shippingOptions={content.shippingOptions}
              paymentOptions={content.paymentOptions}
              trustNotes={content.trustNotes}
            />
            <CheckoutSummary
              items={items}
              subtotal={subtotal}
              shipping={shipping}
              tax={tax}
              total={total}
            />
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
