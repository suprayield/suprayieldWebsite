import type { ReactNode } from "react";
import ScrollReveal from "./ScrollReveal";

export default function SectionHeading({ eyebrow, title, id, children, className = "" }: {
  eyebrow: string; title: ReactNode; id?: string; children?: ReactNode; className?: string;
}) {
  return (
    <ScrollReveal className={`max-w-2xl ${className}`}>
      <p className="eyebrow mb-5">{eyebrow}</p>
      <h2 id={id} className="h-section">{title}</h2>
      {children && <div className="lede mt-5">{children}</div>}
    </ScrollReveal>
  );
}
