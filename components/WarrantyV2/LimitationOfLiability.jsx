import SectionShell from "./SectionShell";
import SectionHeader from "./SectionHeader";
import Accordion from "./Accordion";

export default function LimitationOfLiability({ section }) {
  return (
    <SectionShell variant="white">
      <SectionHeader tag={section?.tag} title={section?.title} description={section?.description} />

      <div className="max-w-7xl mx-auto">
        {section?.subTitle ? (
          <div className="mb-6 text-left">
            <h3 className="text-xl sm:text-2xl font-semibold text-[#0B204F]">
              {section.subTitle}
            </h3>
          </div>
        ) : null}

        <Accordion items={section?.limitations || []} />
      </div>
    </SectionShell>
  );
}
