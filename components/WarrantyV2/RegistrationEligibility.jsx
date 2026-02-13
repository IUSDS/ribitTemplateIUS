import SectionShell from "./SectionShell";

export default function RegistrationEligibility({ section }) {
  const registration = section?.registration || {};
  const transfer = section?.transfer || {};
  const leftCard = section?.leftCard || {};

  const cardBase =
    "rounded-2xl border border-slate-200 border-l-4 border-l-[#0B204F] bg-white " +
    "shadow-[0_18px_45px_rgba(2,6,23,0.10)] hover:shadow-[0_22px_55px_rgba(2,6,23,0.14)] " +
    "transition-all duration-200 hover:-translate-y-0.5";

  return (
    <SectionShell variant="white">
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

      <div className="space-y-8">
        {/* (b) Full-width Registration & Eligibility card */}
        <div className={`${cardBase} p-6 sm:p-8`}>
          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-0.5">{registration.icon}</div>

            <div className="min-w-0">
              <h3 className="text-xl sm:text-2xl font-medium text-[#0B204F]">
                {registration.title}
              </h3>

              {registration.text ? (
                <p className="mt-3 text-slate-600 text-base sm:text-lg">
                  {registration.text}
                </p>
              ) : null}
            </div>
          </div>

          {Array.isArray(registration.features) && registration.features.length ? (
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {registration.features.map((f, idx) => (
                <div
                  key={`${f.label}-${idx}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-center gap-3
                             transition-colors duration-200 hover:bg-white"
                >
                  <div className="h-9 w-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#F41E1E]">
                    {f.icon}
                  </div>
                  <div className="font-medium text-slate-800">{f.label}</div>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {/* (c) PROTECTED + Warranty Transfer side-by-side */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {/* PROTECTED (keep same bg; add outer border-left + stronger shadow) */}
          <div className={`${cardBase} p-0 overflow-hidden`}>
            <div className="h-full bg-gradient-to-br from-[#0B204F] to-[#1E3A5F] text-white p-8 sm:p-10">
              <div className="h-14 w-14 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center mb-6">
                <span className="text-2xl">{leftCard.icon || "🚤"}</span>
              </div>

              <div className="uppercase font-medium tracking-wide text-2xl">
                {leftCard.title || "PROTECTED"}
              </div>

              {leftCard.subtitle ? (
                <p className="mt-2 text-slate-200">{leftCard.subtitle}</p>
              ) : null}

              <div className="mt-7 grid grid-cols-2 gap-4">
                {(leftCard.stats || []).map((s, idx) => (
                  <div
                    key={`${s.label}-${idx}`}
                    className="rounded-xl bg-white/10 border border-white/15 p-4 transition-colors duration-200 hover:bg-white/15"
                  >
                    <div className="text-3xl font-medium">{s.value}</div>
                    <div className="mt-1 text-sm text-slate-200">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Warranty Transfer (remove snapshot entirely) */}
          <div className={`${cardBase} p-6 sm:p-8 h-full`}>
            <div className="flex items-start gap-3">
              <div className="shrink-0 mt-0.5">{transfer.icon}</div>

              <div className="min-w-0">
                <h3 className="text-xl sm:text-2xl font-medium text-[#0B204F]">
                  {transfer.title}
                </h3>

                {transfer.text ? (
                  <p className="mt-3 text-slate-600 text-base sm:text-lg">
                    {transfer.text}
                  </p>
                ) : null}
              </div>
            </div>

            {transfer.highlight ? (
              <div className="mt-6 rounded-xl border border-slate-200 border-l-4 border-l-[#0B204F] bg-slate-50 p-4 transition-colors duration-200 hover:bg-white">
                <div className="font-medium text-[#0B204F]">{transfer.highlight.title}</div>
                <p className="mt-2 text-slate-700">{transfer.highlight.text}</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
