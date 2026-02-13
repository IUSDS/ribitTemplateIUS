export default function SectionHeader({ tag, title, description }) {
  return (
    <div className="text-center mb-10 sm:mb-12">
      {tag ? (
        <div className="text-xs text-center uppercase tracking-widest text-[#F41E1E] font-medium">
          {tag}
        </div>
      ) : null}

      <h2 className="mt-3 uppercase text-center text-3xl sm:text-4xl lg:text-5xl font-medium text-[#0B204F]">
        {title}
      </h2>

      {description ? (
        <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-3xl mx-auto">
          {description}
        </p>
      ) : null}
    </div>
  );
}
