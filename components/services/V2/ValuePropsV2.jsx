function ValueIcon({ iconKey }) {
  const common = "stroke-current";
  switch (iconKey) {
    case "design":
      return (
        <svg viewBox="0 0 24 24" className={`h-6 w-6 ${common}`} fill="none" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h6" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 3l7 7" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 20l6-1 11-11a2 2 0 0 0 0-3l-2-2a2 2 0 0 0-3 0L5 14l-1 6z" />
        </svg>
      );
    case "savings":
      return (
        <svg viewBox="0 0 24 24" className={`h-6 w-6 ${common}`} fill="none" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 7.5c0-2-2.2-3.5-5-3.5s-5 1.3-5 3.2c0 4.8 10 2.5 10 7.3 0 2-2.2 3.5-5 3.5s-5-1.3-5-3.2" />
        </svg>
      );
    case "warranty":
      return (
        <svg viewBox="0 0 24 24" className={`h-6 w-6 ${common}`} fill="none" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l7 4v6c0 5-3 9-7 10C8 21 5 17 5 12V6l7-4z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-5" />
        </svg>
      );
    case "speed":
      return (
        <svg viewBox="0 0 24 24" className={`h-6 w-6 ${common}`} fill="none" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20 13a8 8 0 1 1-16 0" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 13l5-5" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 13h2" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 13h2" />
        </svg>
      );
    case "cad":
      return (
        <svg viewBox="0 0 24 24" className={`h-6 w-6 ${common}`} fill="none" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 4h16v16H4z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17l4-6 3 4 3-5" />
        </svg>
      );
    case "quality":
    default:
      return (
        <svg viewBox="0 0 24 24" className={`h-6 w-6 ${common}`} fill="none" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-7z" />
        </svg>
      );
  }
}

export default function ValuePropsV2({ data }) {
  const valueProps = data.valueProps || [];

  return (
    <section className="bg-white py-16 sm:py-20">
      {/* Increased max width so cards spread across the screen more */}
      <div className="mx-auto max-w-8xl px-4 sm:px-6 2xl:max-w-[1400px]">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#F41E1E] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white">
            {data.valuePropsTag}
          </span>

          {/* Font weight stays medium; size reduced ~1 step across breakpoints */}
          <h2 className="mt-4 text-2xl font-medium uppercase tracking-tight text-[#0B204F] sm:text-3xl lg:text-5xl">
            {data.valuePropsTitle}
          </h2>

          {data.valuePropsSubtitle ? (
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              {data.valuePropsSubtitle}
            </p>
          ) : null}
        </div>

        {/* Increased spacing between cards + earlier 3-col layout on large screens */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-10 2xl:gap-12">
          {valueProps.map((vp, idx) => (
            <article
              key={`${vp.title}-${idx}`}
              className={[
                "group relative overflow-hidden rounded-2xl",
                "bg-gradient-to-br from-white to-slate-50",
                "border border-black/5 shadow-sm",
                "transition duration-300 ease-out hover:-translate-y-1 hover:shadow-lg",
                "min-h-[260px]",
              ].join(" ")}
            >
              <div className="absolute right-0 top-0 h-36 w-36 -translate-y-1/2 translate-x-1/2 rounded-full bg-[#0B204F]/5" />

              <div className="p-7">
                <div className="flex items-center gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B204F] to-[#1A3A52] text-white shadow-sm">
                    <ValueIcon iconKey={vp.iconKey} />
                  </div>

                  <h3 className="text-lg font-semibold text-[#0B204F]">
                    {vp.title}
                  </h3>
                </div>

                <p
                  className={[
                    "mt-4 text-sm leading-relaxed text-slate-600",
                    "overflow-hidden text-ellipsis",
                    "[display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:5]",
                  ].join(" ")}
                >
                  {vp.body}
                </p>

                <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-black/10 to-transparent" />

                <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#F41E1E]">
                  <span className="opacity-90">{data.valuePropsCtaHint}</span>
                  <span aria-hidden="true" className="transition group-hover:translate-x-0.5">
                    →
                  </span>
                </div>
              </div>

              <div className="absolute left-0 top-0 h-full w-1 bg-[#0B204F]" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
