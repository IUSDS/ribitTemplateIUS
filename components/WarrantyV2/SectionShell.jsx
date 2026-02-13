export default function SectionShell({ children, className = "", variant = "white" }) {
  const bg =
    variant === "gray" ? "bg-slate-50" : variant === "navy" ? "bg-[#0B204F]" : "bg-white";

  return (
    <section className={`${bg} py-12 sm:py-16 lg:py-20 ${className}`}>
      <div className="max-w-8xl mx-auto w-full px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
