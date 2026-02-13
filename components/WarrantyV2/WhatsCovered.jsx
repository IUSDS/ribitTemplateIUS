import SectionShell from "./SectionShell";

export default function WhatsCovered({ section }) {
  const coverage = section?.coverage || [];
  const notices = section?.notices || [];

  const cardClass =
    "rounded-2xl border border-slate-200 border-l-4 border-l-[#0B204F] bg-white " +
    "p-7 sm:p-9 shadow-[0_18px_45px_rgba(2,6,23,0.10)] " +
    "hover:shadow-[0_22px_55px_rgba(2,6,23,0.14)] transition-all duration-200 hover:-translate-y-0.5";

  const pillBase =
    "inline-flex items-center w-fit px-4 py-2 rounded-full text-sm font-medium border";

  const pillClass = (variant) => {
    // Ribit palette: Navy + Red
    if (variant === "commercial") {
      return `${pillBase} bg-[#F41E1E] text-white border-[#F41E1E]`;
    }
    return `${pillBase} bg-slate-50 text-[#0B204F] border-slate-200`;
  };

  return (
    <SectionShell variant="gray">
      {/* Section header (font-medium only) */}
      <div className="text-center mb-10 sm:mb-12">
        {section?.tag ? (
          <div className="text-xs uppercase tracking-widest text-[#F41E1E] font-medium">
            {section.tag}
          </div>
        ) : null}

        <h2 className="mt-3 uppercase text-3xl sm:text-4xl lg:text-5xl font-medium text-[#0B204F]">
          {section?.title}
        </h2>

        {section?.description ? (
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-3xl mx-auto">
            {section.description}
          </p>
        ) : null}
      </div>

      <div className="max-w-7xl mx-auto">
        {/* No horizontal scrolling — mobile column, desktop 2x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          {coverage.map((c, idx) => (
            <div key={`${c.title}-${idx}`} className={cardClass}>
              {/* icon top — Ribit theme */}
              <div className="h-16 w-16 rounded-2xl bg-[#0B204F] flex items-center justify-center mb-6 shadow-sm">
                <span className="[&>svg]:text-white [&>svg]:w-7 [&>svg]:h-7">
                  {c.icon}
                </span>
              </div>

              <h3 className="text-2xl font-medium text-slate-950">{c.title}</h3>

              {Array.isArray(c.terms) && c.terms.length ? (
                <div className="mt-5 flex flex-row gap-3">
                  {c.terms.map((t, tIdx) => (
                    <span key={`${t.label}-${tIdx}`} className={pillClass(t.variant)}>
                      {t.label}
                    </span>
                  ))}
                </div>
              ) : null}

              {c.text ? (
                <p className="mt-6 text-slate-600 text-base sm:text-lg leading-relaxed">
                  {c.text}
                </p>
              ) : null}
            </div>
          ))}
        </div>

        {/* Warning boxes (keep yellow; keep Ribit left-border accent) */}
        {notices.length ? (
          <div className="mt-10 sm:mt-12 max-w-7xl mx-auto space-y-6">
            {notices.map((n, idx) => (
              <div
                key={`${n.title}-${idx}`}
                className="rounded-2xl border border-amber-200 border-l-4 border-l-amber bg-amber-50
                           shadow-[0_14px_38px_rgba(2,6,23,0.08)] p-6 sm:p-7"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 text-amber-600">{n.icon}</div>
                  <div>
                    <h4 className="font-medium text-[#0B204F]">{n.title}</h4>
                    <p className="mt-2 text-slate-700 leading-relaxed">{n.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </SectionShell>
  );
}
