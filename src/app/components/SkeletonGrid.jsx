export default function SkeletonGrid({ items = 6 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: items }).map((_, index) => (
        <div
          key={`skeleton-${index}`}
          className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg"
        >
          <div className="h-44 w-full animate-pulse rounded-2xl bg-slate-800/80" />
          <div className="mt-5 h-6 w-3/4 animate-pulse rounded-full bg-slate-800/80" />
          <div className="mt-4 space-y-2">
            <div className="h-4 w-full animate-pulse rounded-full bg-slate-800/70" />
            <div className="h-4 w-5/6 animate-pulse rounded-full bg-slate-800/70" />
            <div className="h-4 w-2/3 animate-pulse rounded-full bg-slate-800/70" />
          </div>
        </div>
      ))}
    </div>
  );
}
