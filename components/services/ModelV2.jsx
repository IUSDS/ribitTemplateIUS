import ValuePropsV2 from "@/components/services/v2/ValuePropsV2";
import CustomizeEveryDetailV2 from "@/components/services/v2/CustomizeEveryDetailV2";
import StylesRailV2 from "@/components/services/v2/StylesRailV2";
import HowItWorksV2 from "@/components/services/v2/HowItWorksV2";
import CushionV2 from "@/components/services/v2/CushionV2";
import CtaV2 from "@/components/services/v2/CtaV2";

export default function ModelV2({ servicesData }) {
  return (
    <main className="bg-white">
      <ValuePropsV2 data={servicesData} />
      <CustomizeEveryDetailV2 data={servicesData} />

      <StylesRailV2
        title={servicesData.stylesHeading}
        ariaLabel="Stripe styles"
        items={servicesData.boatStyles}
        variant="stripe"
      />

      <StylesRailV2
        title={servicesData.consoleHeading}
        ariaLabel="Console styles"
        items={servicesData.consoleStyles}
        variant="console"
      />

      <HowItWorksV2 data={servicesData} />
      <CushionV2 cushion={servicesData.cushion} />
      <CtaV2 cta={servicesData.cta} />
    </main>
  );
}
