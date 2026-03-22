import Image from "next/image";
import type { StoryBlock } from "@/content/home-content";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { Section } from "@/components/ui/Section";

interface StorySectionProps {
  stories: StoryBlock[];
}

export function StorySection({ stories }: StorySectionProps) {
  return (
    <Section id="story">
      <div className="space-y-16 md:space-y-24">
        {stories.map((story, index) => (
          <article
            key={story.title}
            className="grid gap-8 md:grid-cols-2 md:items-center md:gap-12"
          >
            <div
              className={`reveal ${story.reverse ? "md:order-2" : ""}`}
              style={{ animationDelay: `${0.08 + index * 0.06}s` }}
            >
              <EditorialHeading
                eyebrow={story.eyebrow}
                title={story.title}
                description={story.description}
              />
            </div>
            <div
              className={`reveal relative aspect-[5/4] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-soft)] ${story.reverse ? "md:order-1" : ""}`}
              style={{ animationDelay: `${0.14 + index * 0.06}s` }}
            >
              <Image
                src={story.image}
                alt={story.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 45vw"
              />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
