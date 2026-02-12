import { Users, Award, Target } from "lucide-react";

const ICONS = { Users, Award, Target };

export default function AboutValuesGrid({ data }) {
  const getIcon = (key) => ICONS[key] || Users;

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl uppercase font-medium text-[#0B204F]">{data?.heading}</h2>
          {data?.subheading ? (
            <p className="mt-3 text-slate-600 max-w-2xl mx-auto">{data?.subheading}</p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {(data?.items || []).map((item, idx) => {
            const Icon = getIcon(item?.icon);

            return (
              <div
                key={idx}
                className="
                  group bg-white p-8 rounded-xl border border-slate-100
                  shadow-sm transition-all duration-300
                  hover:shadow-xl hover:-translate-y-0.5 hover:border-[#F41E1E]/20
                "
              >
                <div
                  className="
                    w-12 h-12 rounded-full flex items-center justify-center
                    bg-[#0B204F]/10 text-[#0B204F]
                    transition-colors duration-300
                    group-hover:bg-[#F41E1E] group-hover:text-white
                  "
                  aria-hidden="true"
                >
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="mt-5 font-medium text-lg text-[#0B204F]">{item?.title}</h3>
                <p className="mt-3 text-slate-600 text-sm leading-relaxed">{item?.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
