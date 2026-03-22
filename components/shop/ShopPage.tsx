import { ProductGrid } from "@/components/shop/ProductGrid";
import { ShopFilters } from "@/components/shop/ShopFilters";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { Section } from "@/components/ui/Section";
import type { ShopCategory, ShopPageContent, ShopProduct, ShopSort } from "@/content/shop-content";

interface ShopPageProps {
  content: ShopPageContent;
  products: ShopProduct[];
  activeCategory: ShopCategory;
  activeSort: ShopSort;
}

export function ShopPage({ content, products, activeCategory, activeSort }: ShopPageProps) {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <SiteHeader
        brandName={content.brandName}
        announcement={content.announcement}
        nav={content.nav}
        cta={content.headerCta}
      />
      <main>
        <Section className="pb-8 pt-14 md:pb-12 md:pt-18">
          <div className="reveal mb-10 max-w-3xl space-y-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">
              {content.hero.eyebrow}
            </p>
            <h1 className="font-display text-5xl leading-[0.9] tracking-tight md:text-7xl">
              {content.hero.title}
            </h1>
            <p className="text-base leading-8 text-[var(--color-muted)] md:text-lg">
              {content.hero.description}
            </p>
          </div>
          <ShopFilters
            categories={content.categories}
            sorts={content.sorts}
            activeCategory={activeCategory}
            activeSort={activeSort}
          />
          <ProductGrid products={products} />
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
