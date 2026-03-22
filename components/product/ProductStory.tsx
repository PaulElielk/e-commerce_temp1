import Image from "next/image";

interface ProductStoryProps {
  story: string;
  image: string;
  name: string;
}

export function ProductStory({ story, image, name }: ProductStoryProps) {
  return (
    <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
      <div className="reveal space-y-4">
        <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">
          Atelier Notes
        </p>
        <h2 className="font-display text-4xl leading-[0.98] tracking-tight md:text-5xl">
          Crafted for movement and longevity.
        </h2>
        <p className="text-sm leading-7 text-[var(--color-muted)]">{story}</p>
        <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">
          {name} line notes
        </p>
      </div>
      <div className="reveal relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-soft)]">
        <Image
          src={image}
          alt={`${name} editorial detail`}
          fill
          sizes="(max-width: 768px) 100vw, 40vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
