import Image from "next/image";
import Link from "next/link";
import type { CollectionItem } from "@/content/home-content";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { Section } from "@/components/ui/Section";

interface CollectionsSectionProps {
  title: string;
  description: string;
  collections: CollectionItem[];
}

export function CollectionsSection({
  title,
  description,
  collections,
}: CollectionsSectionProps) {
  return (
    <Section id="collections">
      <EditorialHeading title={title} description={description} className="reveal mb-10" />
      <div className="grid gap-6 md:grid-cols-3">
        {collections.map((item, index) => (
          <Link
            key={item.title}
            href={item.href}
            className={`group reveal rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-elevated)] p-3 shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]`}
            style={{ animationDelay: `${0.12 + index * 0.08}s` }}
          >
            <div className="relative mb-4 aspect-[4/5] overflow-hidden rounded-[calc(var(--radius-lg)-0.5rem)]">
              <Image
                src={item.image}
                alt={`${item.title} placeholder image`}
                fill
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, 30vw"
              />
            </div>
            <h3 className="font-display text-3xl tracking-tight">{item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">{item.subtitle}</p>
          </Link>
        ))}
      </div>
    </Section>
  );
}
