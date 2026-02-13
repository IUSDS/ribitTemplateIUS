import RegistrationEligibility from "./RegistrationEligibility";
import WhatsCovered from "./WhatsCovered";
import Exclusions from "./Exclusions";
import Procedures from "./Procedures";
import ServiceAndForm from "./ServiceAndForm";
import LimitationOfLiability from "./LimitationOfLiability";

export default function WarrantyV2({ data }) {
  return (
    <main>

      <RegistrationEligibility section={data?.section1} />

      <WhatsCovered section={data?.section2} />

      <Exclusions section={data?.section3} />

      <Procedures section={data?.section4} />

      <ServiceAndForm section={data?.service} />

      {/* Legacy data has limitations under section5; V2 treats it as Limitation of Liability */}
      <LimitationOfLiability section={data?.section5} />
    </main>
  );
}
