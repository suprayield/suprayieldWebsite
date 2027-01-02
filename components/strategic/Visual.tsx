import Image from "next/image";
import type { Visual as VisualData } from "@/lib/strategic";
import Illustration from "./Illustration";

/** Fills its positioned parent with the page's photograph or drawing. */
export default function Visual({ visual, sizes, priority = false }: { visual: VisualData; sizes: string; priority?: boolean }) {
  if ("motif" in visual) return <Illustration motif={visual.motif} alt={visual.alt} />;
  return (
    <Image
      src={visual.src}
      alt={visual.alt}
      fill
      sizes={sizes}
      loading={priority ? "eager" : undefined}
      fetchPriority={priority ? "high" : undefined}
      className={`object-cover ${visual.focus ?? ""}`}
    />
  );
}
