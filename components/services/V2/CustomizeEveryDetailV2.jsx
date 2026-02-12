export default function CustomizeEveryDetailV2({ data }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#061224] to-[#0B204F] py-20 sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.12) 1.3px, transparent 0)",
          backgroundSize: "34px 34px",
        }}
      />

      {/* Wider container (8xl-like) */}
      <div className="relative mx-auto max-w-8xl px-4 sm:px-6 2xl:max-w-screen-2xl">
        {/* Keep header centered, let grid breathe across width */}
        <div className="mx-auto flex min-h-[460px] max-w-6xl flex-col justify-center">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center rounded-full bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white ring-1 ring-white/20">
              {data.customizeTag}
            </span>

            {/* Medium + uppercase */}
            <h2 className="mt-4 text-3xl font-medium uppercase tracking-tight text-white sm:text-4xl lg:text-5xl">
              {data.customizeTitle}
            </h2>

            {data.customizeSubtitle ? (
              <p className="mt-3 text-base text-white/80 sm:text-lg">
                {data.customizeSubtitle}
              </p>
            ) : null}
          </div>

          {/* Wider + more generous gaps */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 2xl:gap-10">
            {data.customizationOptions?.map((item, idx) => (
              <div
                key={`${item.option}-${idx}`}
                className={[
                  // Vertical centering (icon + text)
                  "flex min-h-[80px] items-center gap-4",
                  "rounded-2xl border border-white/15 bg-white/5 backdrop-blur",
                  "px-6 py-6 transition",
                  "hover:border-white/30 hover:bg-white/10",
                ].join(" ")}
              >
                <span className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F41E1E] ring-1 ring-white/15">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 6l6 6-6 6" />
                  </svg>
                </span>

                {/* Increased detail text size */}
                <p className="text-base font-medium leading-snug text-white/90">
                  {item.option}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
