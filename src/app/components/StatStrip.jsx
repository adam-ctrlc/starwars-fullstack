const stats = [
  { label: "Source", value: "SWAPI v1" },
  { label: "Data Refresh", value: "5 minutes" },
  { label: "Records", value: "10" },
];

export default function StatStrip() {
  return (
    <section className="grid gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 text-slate-100"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
            {stat.label}
          </p>
          <p className="mt-2 text-lg font-semibold">{stat.value}</p>
        </div>
      ))}
    </section>
  );
}
