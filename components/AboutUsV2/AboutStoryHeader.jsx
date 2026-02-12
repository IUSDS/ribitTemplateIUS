export default function AboutStoryHeader({ data }) {
  return (
    <section className="relative bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">

        <p className="text-[#F41E1E] font-medium tracking-wider uppercase text-sm mb-3">
          {data?.label}
        </p>

        <h1 className="text-4xl uppercase md:text-5xl font-medium text-[#0B204F] mb-6">
          {data?.heading}
        </h1>

<div
          className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#0B204F]/90"
          aria-hidden="true"
        />
        <p className="max-w-2xl mx-auto text-xl text-slate-600 leading-relaxed">
          {data?.subheading}
        </p>

        
      </div>
    </section>
  );
}