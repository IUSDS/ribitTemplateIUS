import SectionShell from "./SectionShell";
import SectionHeader from "./SectionHeader";

export default function Procedures({ section }) {
  const steps = section?.steps || [];
  return (
    <SectionShell variant="gray">
      <SectionHeader tag={section?.tag} title={section?.title} description={section?.description} />

      <div className="max-w-5xl mx-auto">
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 sm:p-8">
          <h3 className="text-xl sm:text-2xl font-semibold text-[#0B204F]">
            {section?.cardTitle}
          </h3>

          <div className="mt-6 space-y-4">
            {steps.map((s, idx) => (
              <div
                key={`${s.title}-${idx}`}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <div className="font-semibold text-slate-900">{s.title}</div>
                <p className="mt-2 text-slate-700">{s.text}</p>
              </div>
            ))}

            {section?.note ? (
              <div className="rounded-xl border border-[#F41E1E]/20 bg-[#F41E1E]/5 p-5">
                <div className="font-semibold text-[#0B204F]">{section.note.title}</div>
                <p className="mt-2 text-slate-700">{section.note.text}</p>
              </div>
            ) : null}

            {section?.resolution ? (
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="font-semibold text-slate-900">{section.resolution.title}</div>
                <p className="mt-2 text-slate-700">{section.resolution.text}</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
