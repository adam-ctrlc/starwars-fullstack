const labels = [
  { key: "birthYear", label: "Birth" },
  { key: "gender", label: "Gender" },
  { key: "height", label: "Height" },
  { key: "mass", label: "Mass" },
  { key: "films", label: "Films" },
];

export default function PeopleGrid({ people }) {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-100">Featured Beings</h2>
        <p className="text-sm text-slate-300">
          First batch of SWAPI characters, normalized for the holocron.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {people.map((person) => (
          <article
            key={person.name}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 text-slate-100 shadow-lg backdrop-blur"
          >
            <h3 className="text-xl font-semibold">{person.name}</h3>
            <dl className="mt-4 space-y-2 text-sm text-slate-200">
              {labels.map((item) => (
                <div key={item.key} className="flex justify-between gap-4">
                  <dt className="text-slate-400">{item.label}</dt>
                  <dd className="text-slate-100">
                    {person[item.key] ?? "Unknown"}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
