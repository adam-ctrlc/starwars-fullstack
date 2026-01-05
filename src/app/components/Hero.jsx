export default function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-black px-8 py-16 text-white shadow-2xl">
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-cyan-400/30 blur-3xl" />
        <div className="absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl" />
      </div>
      <div className="relative space-y-6">
        <p className="text-sm uppercase tracking-[0.4em] text-cyan-200/80">
          Holocron Archive
        </p>
        <h1 className="max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
          Star Wars character dossiers, curated from the Outer Rim data net.
        </h1>
        <p className="max-w-2xl text-base text-slate-200/80 sm:text-lg">
          Browse canonical bio stats pulled directly from SWAPI and rendered
          through a clean, fast API proxy.
        </p>
      </div>
    </section>
  );
}
