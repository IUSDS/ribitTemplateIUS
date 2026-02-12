export default function HowItWorksV2({ data }) {
  const steps = data.howItWorks || [];

  return (
    <section className="bg-gradient-to-b from-slate-50 to-white py-16 sm:py-20">
      {/* Max width increased (8xl-ish) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 2xl:max-w-screen-2xl">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#0B204F] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white">
            {data.howItWorksTag}
          </span>

          {/* Heading: medium + uppercase, size matches previous sections */}
          <h2 className="mt-4 text-2xl font-medium uppercase tracking-tight text-[#0B204F] sm:text-3xl lg:text-5xl">
            {data.howItWorksTitle}
          </h2>
        </div>

        {/* More margin above cards so they don't feel attached */}
        <div className="mt-20 grid grid-cols-1 gap-8 sm:mt-24 md:grid-cols-2 xl:grid-cols-3 xl:gap-10">
          {steps.map((step, idx) => (
            <article
              key={`${step.title}-${idx}`}
              className={[
                "relative rounded-2xl border border-black/5 bg-white p-7",
                // Stronger shadows so cards stand out more
                "shadow-lg shadow-slate-900/10",
                "transition duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/15",
              ].join(" ")}
            >
              <div className="absolute -top-5 left-7 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#0B204F] to-[#1A3A52] text-lg font-semibold text-white shadow-md">
                {idx + 1}
              </div>

              {/* Card heading: medium + slightly larger */}
              <h4 className="mt-6 text-xl font-medium text-[#0B204F]">
                {step.title}
              </h4>

              {/* Body: increased by a notch */}
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {step.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
