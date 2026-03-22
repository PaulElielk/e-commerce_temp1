import type { CartPageContent } from "@/content/cart-content";
import type { ShopProduct } from "@/content/shop-content";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { Section } from "@/components/ui/Section";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { CartSummary } from "@/components/cart/CartSummary";

export interface CartLineItem {
  product: ShopProduct;
  quantity: number;
  note?: string;
}

interface CartPageProps {
  content: CartPageContent;
  items: CartLineItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export function CartPage({
  content,
  items,
  subtotal,
  shipping,
  tax,
  total,
}: CartPageProps) {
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
          {items.length === 0 ? (
            <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border)] bg-[var(--color-elevated)] p-10 text-center">
              <h2 className="font-display text-4xl tracking-tight">Your cart is empty.</h2>
              <p className="mt-3 text-sm text-[var(--color-muted)]">
                Explore the seasonal edit to build your wardrobe.
              </p>
            </div>
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-2 shadow-[var(--shadow-soft)]">
                {items.map((item) => (
                  <CartItemRow
                    key={item.product.id}
                    product={item.product}
                    quantity={item.quantity}
                    note={item.note}
                  />
                ))}
              </div>
              <CartSummary
                subtotal={subtotal}
                shipping={shipping}
                tax={tax}
                total={total}
                valueNotes={content.valueNotes}
              />
            </div>
          )}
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
