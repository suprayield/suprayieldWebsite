const ICON_BTN =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-paper/75 transition-colors hover:bg-white/10 hover:text-paper disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent";

function Icon({ d }: { d: string }) {
  return (
    <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export default function ChatHeader({ titleId, canBack, onBack, onRestart, onClose }: {
  titleId: string; canBack: boolean; onBack: () => void; onRestart: () => void; onClose?: () => void;
}) {
  return (
    <header className="flex items-center gap-3 border-b border-white/10 py-3.5 pl-4 pr-2 sm:pl-5 [@media(max-height:560px)]:py-1">
      <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/60 font-display text-2xl italic text-gold-light max-[359px]:hidden">
        S
      </span>
      <div className="min-w-0 flex-1">
        <h2 id={titleId} className="text-sm font-bold uppercase tracking-[0.24em] text-paper">Supra</h2>
        <p className="text-[0.75rem] leading-snug text-gold-light [@media(max-height:560px)]:hidden">SupraYield Property Assistant</p>
        <p className="mt-0.5 flex items-center gap-1.5 text-[0.69rem] leading-snug text-paper/65 [@media(max-height:560px)]:hidden">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8fbf8a]" />
          Here to help you explore property opportunities
        </p>
      </div>
      <div className="flex">
        <button type="button" className={ICON_BTN} onClick={onBack} disabled={!canBack} aria-label="Back to previous question" title="Back">
          <Icon d="M9 14L4 9l5-5M4 9h11a5 5 0 010 10h-3" />
        </button>
        <button type="button" className={ICON_BTN} onClick={onRestart} disabled={!canBack} aria-label="Clear conversation and start again" title="Start again">
          <Icon d="M20 12a8 8 0 11-2.3-5.6M20 3v4h-4" />
        </button>
        {onClose && (
          <button type="button" className={ICON_BTN} onClick={onClose} aria-label="Close chat" title="Close">
            <Icon d="M6 6l12 12M18 6L6 18" />
          </button>
        )}
      </div>
    </header>
  );
}
