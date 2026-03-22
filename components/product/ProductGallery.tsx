import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
  name: string;
}

export function ProductGallery({ images, name }: ProductGalleryProps) {
  const [primary, ...rest] = images;
  const secondaryImages = rest.slice(0, 2);

  return (
    <div className="reveal grid gap-4 md:grid-cols-[1.4fr_0.6fr]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-soft)]">
        <Image
          src={primary}
          alt={`${name} main image`}
          fill
          sizes="(max-width: 768px) 100vw, 45vw"
          className="object-cover"
        />
      </div>
      <div className="grid gap-4">
        {secondaryImages.map((image, index) => (
          <div
            key={`${image}-${index}`}
            className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-elevated)]"
          >
            <Image
              src={image}
              alt={`${name} detail view ${index + 1}`}
              fill
              sizes="(max-width: 768px) 45vw, 20vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
