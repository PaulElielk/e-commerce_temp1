import type { HomePageContent } from "@/content/home-content";
import { CollectionsSection } from "@/components/home/CollectionsSection";
import { CtaSection } from "@/components/home/CtaSection";
import { HeroSection } from "@/components/home/HeroSection";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteHeader } from "@/components/home/SiteHeader";
import { StorySection } from "@/components/home/StorySection";
import { ValuesSection } from "@/components/home/ValuesSection";

interface HomePageProps {
  content: HomePageContent;
}

export function HomePage({ content }: HomePageProps) {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <SiteHeader
        brandName={content.brandName}
        announcement={content.announcement}
        nav={content.nav}
        cta={content.headerCta}
      />
      <main>
        <HeroSection hero={content.hero} />
        <CollectionsSection
          title={content.collectionsTitle}
          description={content.collectionsDescription}
          collections={content.collections}
        />
        <StorySection stories={content.stories} />
        <ValuesSection
          title={content.valuesTitle}
          description={content.valuesDescription}
          values={content.values}
        />
        <CtaSection
          title={content.cta.title}
          description={content.cta.description}
          action={content.cta.action}
        />
      </main>
      <SiteFooter
        blurb={content.footer.blurb}
        groups={content.footer.groups}
        legal={content.footer.legal}
      />
    </div>
  );
}
