import type { Chip } from "@/lib/supra/types";

export default function SuggestedReplies({ chips, onChoose }: { chips: Chip[]; onChoose: (chip: Chip) => void }) {
  if (!chips.length) return null;
  return (
    <div role="group" aria-label="Suggested replies" className="flex flex-wrap gap-2 pt-1 motion-safe:animate-rise">
      {chips.map((chip) => (
        <button
          key={chip.label}
          type="button"
          onClick={() => onChoose(chip)}
          className="min-h-[40px] rounded-full border border-gold/40 px-3.5 py-2 text-left text-[0.8rem] leading-tight text-paper/90 transition-colors hover:border-gold hover:bg-gold hover:text-ink"
        >
          {chip.label}
        </button>
      ))}
    </div>
  );
}
