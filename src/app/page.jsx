import CategoryCard from "./components/CategoryCard";
import Link from "next/link";


const categories = [
  {
    title: "People",
    description: "Pilots, Jedi, scoundrels, and droids. Biometric dossiers.",
    href: "/people",
    wikiTitle: "Star Wars",
    fallbackImage:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Organizations",
    description: "Orders, factions, and military groups in the archive.",
    href: "/organizations",
    wikiTitle: "Galactic Empire",
    fallbackImage:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Locations",
    description: "Notable worlds and regions across the galaxy.",
    href: "/locations",
    wikiTitle: "Coruscant",
    fallbackImage:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Vehicles",
    description: "Speeders, walkers, and transports in the databank.",
    href: "/vehicles",
    wikiTitle: "AT-AT",
    fallbackImage:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Droids",
    description: "Mechanical units and protocol specialists.",
    href: "/droids",
    wikiTitle: "Droid (Star Wars)",
    fallbackImage:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Species",
    description: "Sentient species across the galaxy.",
    href: "/species",
    wikiTitle: "Wookiee",
    fallbackImage:
      "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Creatures",
    description: "Beasts and fauna cataloged in the archive.",
    href: "/creatures",
    wikiTitle: "Rancor",
    fallbackImage:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
  },
];

export default async function Page() {
  const categoryEntries = categories.map((category) => ({
    ...category,
    image: category.fallbackImage,
  }));

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(250,204,21,0.1),_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(56,189,248,0.18),_transparent_45%)]" />
        <div className="absolute inset-0 opacity-80">
          <div className="starfield absolute inset-0 bg-[radial-gradient(circle,_rgba(248,250,252,0.2)_1px,_transparent_1px)] bg-[length:30px_30px]" />
          <div className="starfield-slow absolute inset-0 bg-[radial-gradient(circle,_rgba(56,189,248,0.25)_1px,_transparent_1px)] bg-[length:140px_140px]" />
        </div>
        <div className="galaxy-sheen absolute inset-0 opacity-90">
          <div className="absolute -left-24 top-16 h-[28rem] w-[28rem] rounded-full bg-indigo-500/20 blur-[200px]" />
          <div className="absolute right-10 top-32 h-[24rem] w-[24rem] rounded-full bg-fuchsia-400/20 blur-[190px]" />
          <div className="absolute bottom-0 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[240px]" />
        </div>
      </div>
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-14 px-6 pb-20 pt-12 sm:px-10">
        <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.5em] text-amber-200/80">
              Holocron Landing
            </p>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Map the galaxy. Decode the dossiers. Navigate the archive.
            </h1>
            <p className="max-w-xl text-base text-slate-300 sm:text-lg">
              A Star Wars intelligence hub pulling live galactic archives to
              surface characters, ships, and worlds in one vault.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/people"
                className="rounded-2xl bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
              >
                Enter the Archive
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-2xl backdrop-blur">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Incoming Transmission
            </p>
            <h2 className="mt-4 text-2xl font-semibold text-white">
              Live transmissions from the galactic archive.
            </h2>
            <p className="mt-3 text-sm text-slate-300">
              Browse dossiers, trace supply lines, and study the saga timeline
              in one scanning console.
            </p>
            <div className="mt-6 space-y-3 text-sm text-slate-300">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3">
                <span>Active scans</span>
                <span className="text-amber-200">4 sectors</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3">
                <span>Archive modules</span>
                <span className="text-amber-200">People, ships</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3">
                <span>Signal clarity</span>
                <span className="text-amber-200">Stable</span>
              </div>
            </div>
          </div>
        </section>
        <section className="space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-200/40 px-3 py-1 text-[0.6rem] uppercase tracking-[0.4em] text-amber-200/90">
                Navigation
              </span>
              <h2 className="text-3xl font-semibold text-white">
                Explore the archive
              </h2>
              <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
                Select a sector to surface dossiers, intel briefs, and databank
                snapshots powered by the archive.
              </p>
            </div>
            <div className="text-xs uppercase tracking-[0.3em] text-slate-400">
              7 active sectors
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {categoryEntries.map((category) => (
              <CategoryCard key={category.title} {...category} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
