import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}

export function Section({
  id,
  className = "",
  innerClassName = "",
  children,
}: SectionProps) {
  return (
    <section id={id} className={`py-16 md:py-24 ${className}`}>
      <div className={`mx-auto w-full max-w-7xl px-6 md:px-10 ${innerClassName}`}>
        {children}
      </div>
    </section>
  );
}
