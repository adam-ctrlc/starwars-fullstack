export default function SearchPanel() {
  return (
    <form
      action="/search"
      className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/70 p-6 sm:flex-row"
    >
      <input
        name="q"
        placeholder="Search people, films, planets, starships..."
        className="flex-1 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500"
      />
      <button
        type="submit"
        className="rounded-2xl bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
      >
        Scan Archive
      </button>
    </form>
  );
}
