import Image from "next/image";
import { Target, ShieldCheck } from "lucide-react";

const ICONS = { Target, ShieldCheck };

export default function AboutStorySplit({ data }) {
  const leftImg = data?.images?.[0];
  const rightImg = data?.images?.[1];

  const FeatureIcon = ({ iconKey }) => {
    const Icon = ICONS[iconKey] || Target;
    return <Icon className="w-6 h-6" aria-hidden="true" />;
  };

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">

          {/* Image Grid */}
            <div className="relative lg:col-span-7">
            <div className="grid grid-cols-2 gap-10 relative">
              <div className="relative w-full h-72 sm:h-80 lg:h-[480px] rounded-3xl overflow-hidden shadow-lg transform translate-y-6 lg:translate-y-10 ring-1 ring-slate-200/60">
                <Image
                  src={leftImg?.src}
                  alt={leftImg?.alt || ""}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={false}
                />
              </div>

                <div className="relative w-full h-72 sm:h-80 lg:h-[480px] rounded-3xl overflow-hidden shadow-lg ring-1 ring-slate-200/60">

                <Image
                  src={rightImg?.src}
                  alt={rightImg?.alt || ""}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={false}
                />
              </div>

              {/* Decorative blur behind images */}
              <div
                className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] rounded-full blur-3xl opacity-35 bg-[#0B204F]/10"

                aria-hidden="true"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6 lg:col-span-5 lg:pl-2">
            <h2 className="text-3xl md:text-[40px] uppercase font-medium text-[#0B204F] leading-tight">
              {data?.heading}
            </h2>

            {(data?.paragraphs || []).map((p, idx) => (
              <p key={idx} className="text-slate-600 leading-relaxed">
                {p}
              </p>
            ))}

            {/* Feature bullets */}
            <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-7">
              {(data?.features || []).map((f, idx) => (
                <div key={idx} className="flex items-start gap-3 group">
                  <div
                    className="
                      bg-[#F41E1E]/10 border border-[#F41E1E]/20
                      p-2 rounded-lg text-[#F41E1E]
                      transition-colors duration-300
                      group-hover:bg-[#F41E1E] group-hover:text-white
                    "
                    aria-hidden="true"
                  >
                    <FeatureIcon iconKey={f?.icon} />
                  </div>

                  <div>
                    <h3 className="font-medium text-[#0B204F]">{f?.title}</h3>
                    <p className="text-sm text-slate-500">{f?.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Founder block */}
          <div className="pt-8 border-t border-slate-200">
              <div className="mt-6 inline-flex items-center gap-3">
                <span className="h-px w-10 bg-[#F41E1E]/60" aria-hidden="true" />
                <span className="text-[#0B204F]/70 italic font-medium">
                  {data?.founder?.signatureLine}
                </span>
              </div>

              <p className="mt-3 font-medium text-[#0B204F]">{data?.founder?.name}</p>
              <p className="text-sm text-slate-500">{data?.founder?.title}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
