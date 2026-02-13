import SectionShell from "./SectionShell";
import SectionHeader from "./SectionHeader";
import Accordion from "./Accordion";

export default function Exclusions({ section }) {
  return (
    <SectionShell variant="white">
      <SectionHeader tag={section?.tag} title={section?.title} description={section?.description} />

      <div className="max-w-7xl mx-auto">
        <Accordion items={section?.exclusions || []} />
      </div>
    </SectionShell>
  );
}
