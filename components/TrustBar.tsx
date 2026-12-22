const points = [
  { title: "Investment-led thinking", text: "Yield, cash flow and growth kept separate" },
  { title: "Australia-wide search", text: "Shaped by your goals, not a set city" },
  { title: "Personal representation", text: "You speak with Supra, one to one" },
];

export default function TrustBar() {
  return (
    <div className="bg-ink text-paper py-10 px-6 sm:px-8 lg:px-16 grid grid-cols-1 sm:grid-cols-3 gap-8 relative z-10">
      {points.map((p) => (
        <div key={p.title} className="text-center">
          <span className="font-cormorant font-light text-3xl lg:text-4xl text-gold-light block">{p.title}</span>
          <span className="font-mono text-[0.62rem] tracking-[0.16em] uppercase text-paper/70 mt-2 block">{p.text}</span>
        </div>
      ))}
    </div>
  );
}
