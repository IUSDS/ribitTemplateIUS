import SectionShell from "./SectionShell";
import WarrantyForm from "@/components/warranty/WarrantyForm";
import { FiDownload } from "react-icons/fi";

export default function ServiceAndForm({ section }) {
  const pdfHref = section?.pdfHref || "/Warranty.pdf";
  const pdfLabel = section?.pdfLabel || "Download PDF";

  return (
    <SectionShell variant="white">
      <div className="max-w-6xl mx-auto">
        {/* Banner */}
        <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
          <div className="bg-gradient-to-r from-[#0A1628] via-[#0B204F] to-[#1E3A5F] px-6 sm:px-10 py-10">
            <div className="max-w-3xl">
              <div className="text-xs uppercase tracking-widest text-[#F41E1E] font-medium">
                {section?.tag}
              </div>

              <h3 className="mt-3 uppercase text-2xl sm:text-3xl font-medium text-white">
                {section?.title}
              </h3>

              {section?.description ? (
                <p className="mt-3 text-slate-200 text-base sm:text-lg">
                  {section.description}
                </p>
              ) : null}

              {/* Contact CTAs + Download PDF */}
              <div className="mt-7 flex flex-wrap gap-3">
                {(section?.contacts || []).map((c, idx) => (
                  <a
                    key={`${c.label}-${idx}`}
                    href={c.href}
                    target={c.target || undefined}
                    rel={c.target === "_blank" ? "noreferrer" : undefined}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 border border-white/15 text-white hover:bg-white/15 transition-colors"
                  >
                    <span className="text-lg text-[#F41E1E]">{c.icon}</span>
                    <span className="font-medium">{c.label}</span>
                  </a>
                ))}

                {/* Download PDF (added) */}
                <a
                  href={pdfHref}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 border border-white/15 text-white hover:bg-white/15 transition-colors"
                >
                  <span className="text-lg text-[#F41E1E]">
                    <FiDownload />
                  </span>
                  <span className="font-medium">{pdfLabel}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Form wrapper */}
          <div className="bg-white px-4 sm:px-8 lg:px-10 py-10">
            {/* MUST KEEP LINE */}
            {section?.questionsLine ? (
              <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-700">
                {section.questionsLine}
              </div>
            ) : null}

            {/* CRITICAL: do not change form */}
            <WarrantyForm />
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
