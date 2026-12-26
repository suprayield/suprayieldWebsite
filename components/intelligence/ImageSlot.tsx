import Image from "next/image";
import type { Motif } from "@/lib/pi-shared";

/**
 * Reusable image area for Property Intelligence.
 *
 * - With `src`, renders an optimised next/image.
 * - Without `src`, renders a designed placeholder (line-art motif on a warm panel),
 *   so layouts never show a broken image and photography can be dropped in later.
 *
 * To replace a cover image: save public/images/property-intelligence/<slug>.jpg
 * (it is picked up automatically), or pass `src` explicitly for in-article images.
 */
type Props = {
  src?: string | null;
  alt: string;
  motif?: Motif;
  label?: string;
  /** Tailwind aspect utility, e.g. "aspect-[16/10]" */
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  rounded?: boolean;
};

function Motif({ motif }: { motif: Motif }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (motif) {
    case "chart":
      return (
        <g {...common} strokeWidth="1.5">
          <line x1="70" y1="230" x2="330" y2="230" />
          <rect x="90" y="170" width="34" height="60" />
          <rect x="146" y="140" width="34" height="90" />
          <rect x="202" y="110" width="34" height="120" />
          <rect x="258" y="70" width="34" height="160" />
          <polyline points="90,150 163,118 219,92 275,54" strokeDasharray="5 5" />
          <circle cx="275" cy="54" r="5" />
        </g>
      );
    case "keys":
      return (
        <g {...common} strokeWidth="1.5">
          <circle cx="140" cy="130" r="38" />
          <circle cx="140" cy="130" r="14" />
          <line x1="178" y1="130" x2="320" y2="130" />
          <line x1="280" y1="130" x2="280" y2="162" />
          <line x1="304" y1="130" x2="304" y2="152" />
          <line x1="70" y1="230" x2="330" y2="230" opacity=".5" />
        </g>
      );
    case "floor":
      return (
        <g {...common} strokeWidth="1.5">
          <rect x="70" y="50" width="260" height="190" />
          <line x1="210" y1="50" x2="210" y2="150" />
          <line x1="70" y1="150" x2="330" y2="150" />
          <line x1="140" y1="150" x2="140" y2="240" />
          <path d="M210 150 a24 24 0 0 1 24 -24" opacity=".6" />
          <path d="M140 196 a22 22 0 0 0 22 22" opacity=".6" />
          <line x1="330" y1="95" x2="330" y2="125" strokeWidth="4" />
        </g>
      );
    case "plan":
    default:
      return (
        <g {...common} strokeWidth="1.5">
          <polyline points="70,150 200,60 330,150" />
          <rect x="95" y="150" width="210" height="90" />
          <rect x="188" y="188" width="26" height="52" />
          <rect x="120" y="172" width="38" height="30" />
          <rect x="242" y="172" width="38" height="30" />
          <line x1="50" y1="240" x2="350" y2="240" />
        </g>
      );
  }
}

export default function ImageSlot({
  src,
  alt,
  motif = "plan",
  label,
  ratio = "aspect-[16/10]",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  className = "",
  rounded = true,
}: Props) {
  const shape = rounded ? "rounded-2xl" : "";
  if (src) {
    return (
      <div className={`relative overflow-hidden bg-cream ${ratio} ${shape} ${className}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      data-image-slot
      className={`relative overflow-hidden border border-border bg-gradient-to-br from-cream via-[#e3ddcd] to-[#d8cfb8] text-ink/35 ${ratio} ${shape} ${className}`}
    >
      {/* fine grid for a "research" feel */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(15,14,12,.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,14,12,.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 m-auto h-[78%] w-[78%]"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid meet"
      >
        <Motif motif={motif} />
      </svg>
      {label && (
        <span className="absolute left-4 top-4 bg-paper/90 px-2.5 py-1 font-sans font-semibold text-[0.68rem] uppercase tracking-[0.15em] text-gold-ink">
          {label}
        </span>
      )}
    </div>
  );
}
