const stats = [
  { number: "$2.4B", label: "Properties Analysed" },
  { number: "38%", label: "Avg. Value Uplift" },
  { number: "210+", label: "Deals Sourced" },
  { number: "94%", label: "Client Retention" },
];

export default function StatsBar() {
  return (
    <div className="bg-ink text-paper py-8 px-8 lg:px-16 grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <span className="font-cormorant font-light text-5xl text-gold-light block">
            {stat.number}
          </span>
          <span className="font-mono text-[0.62rem] tracking-[0.18em] uppercase opacity-50 mt-1 block">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
