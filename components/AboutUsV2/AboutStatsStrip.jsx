export default function AboutStatsStrip({ data }) {
  return (
    <section className="bg-[#0B204F] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 text-center divide-y md:divide-y-0 md:divide-x divide-slate-700">
          {(data?.items || []).map((s, idx) => (
            <div key={idx} className="p-6">
              <div className="text-4xl font-extramedium text-[#F41E1E] mb-2">{s?.value}</div>
              <div className="text-slate-300 text-sm font-semimedium uppercase tracking-wide">
                {s?.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
