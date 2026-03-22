import type { ShopPageContent, ShopProduct } from "@/content/shop-content";
import type { ProductDetail } from "@/content/product-content";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { Section } from "@/components/ui/Section";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { ProductDetails } from "@/components/product/ProductDetails";
import { ProductStory } from "@/components/product/ProductStory";
import { ProductRecommendations } from "@/components/product/ProductRecommendations";

interface ProductPageProps {
  content: ShopPageContent;
  product: ShopProduct;
  detail?: ProductDetail;
  recommendations: ShopProduct[];
}

export function ProductPage({
  content,
  product,
  detail,
  recommendations,
}: ProductPageProps) {
  const fallbackDetail: ProductDetail = {
    id: product.id,
    description: product.subtitle,
    story: "A refined essential built for your daily rotation.",
    highlights: ["Tailored silhouette", "Premium construction", "Seasonless styling"],
    materials: ["Fabric details coming soon"],
    care: ["Care guidance coming soon"],
    sizes: ["XS", "S", "M", "L"],
    colorways: ["Default"],
    gallery: [
      product.image,
      "/images/placeholders/detail-01.svg",
      "/images/placeholders/detail-02.svg",
    ],
  };
  const resolvedDetail = detail ?? fallbackDetail;

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <SiteHeader
        brandName={content.brandName}
        announcement={content.announcement}
        nav={content.nav}
        cta={content.headerCta}
      />
      <main>
        <Section className="pb-10 pt-14 md:pb-16 md:pt-18">
          <p className="reveal text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
            Home / Shop / {product.name}
          </p>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <ProductGallery images={resolvedDetail.gallery} name={product.name} />
            <ProductPurchase
              name={product.name}
              subtitle={product.subtitle}
              price={product.price}
              badge={product.badge}
              category={product.category}
              description={resolvedDetail.description}
              colorways={resolvedDetail.colorways}
              sizes={resolvedDetail.sizes}
            />
          </div>
        </Section>
        <Section className="pt-4">
          <ProductDetails
            highlights={resolvedDetail.highlights}
            materials={resolvedDetail.materials}
            care={resolvedDetail.care}
            sizes={resolvedDetail.sizes}
          />
        </Section>
        <Section className="bg-[var(--color-surface)]">
          <ProductStory
            story={resolvedDetail.story}
            image={resolvedDetail.gallery[1] ?? resolvedDetail.gallery[0]}
            name={product.name}
          />
        </Section>
        <Section>
          <ProductRecommendations products={recommendations} />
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
