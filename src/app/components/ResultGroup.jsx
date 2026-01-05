export default function ResultGroup({ title, items, getLabel }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      {items.length ? (
        <ul className="mt-4 space-y-3 text-sm text-slate-200">
          {items.map((item, index) => (
            <li key={`${getLabel(item)}-${index}`}>
              <span className="text-slate-100">{getLabel(item)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-slate-400">No matches found.</p>
      )}
    </div>
  );
}
