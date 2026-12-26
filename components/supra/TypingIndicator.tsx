export default function TypingIndicator() {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md bg-charcoal px-4 py-3.5" aria-hidden="true">
      {[0, 150, 300].map((delay) => (
        <span key={delay} className="h-1.5 w-1.5 rounded-full bg-gold-light motion-safe:animate-blink" style={{ animationDelay: `${delay}ms` }} />
      ))}
    </div>
  );
}
