import Link from "next/link";

export default function CtaV2({ cta }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0B204F] to-[#1A3A52] py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/15 blur-2xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
        {/* Heading: size aligned to previous sections + medium weight */}
        <h2 className="text-balance text-2xl font-medium uppercase tracking-tight text-white sm:text-3xl lg:text-5xl">
          {cta?.title}
        </h2>

        {/* Slightly larger body + more breathing room */}
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          {cta?.body}
        </p>

        {/* More spacing before buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <Link
            href="/customizer"
            className="inline-flex w-full max-w-xs items-center justify-center rounded-xl bg-white px-7 py-3.5 text-sm font-medium text-[#0B204F] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-white/60 sm:w-auto"
          >
            {cta?.primaryLabel}
          </Link>

          <Link
            href="/contactUS"
            className="inline-flex w-full max-w-xs items-center justify-center rounded-xl border border-white/70 bg-transparent px-7 py-3.5 text-sm font-medium text-white transition hover:bg-white hover:text-[#0B204F] focus:outline-none focus:ring-2 focus:ring-white/60 sm:w-auto"
          >
            {cta?.secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
