import Section from "@/components/common/Section";
import SectionTitle from "@/components/common/SectionTitle";
import PageIntro from "@/components/common/PageIntro";
import Packages from "@/components/pricing/Packages";
import PriceTable from "@/components/pricing/PriceTable";
import Insurers from "@/components/pricing/Insurers";

export const metadata = { title: "Pricing and insurance | Nour Dental Clinic" };

export default function PricingPage() {
  return (
    <>
      <Section><PageIntro pill="Pricing" title="Clear prices, in writing">You get a written quote before any treatment. No surprises.</PageIntro><Packages /></Section>
      <Section tone="tint"><SectionTitle title="Treatment prices" /><PriceTable /></Section>
      <Section><SectionTitle title="Insurance partners">We bill these insurers directly. Instalment plans are available for treatments over EGP 5,000.</SectionTitle><Insurers /></Section>
    </>
  );
}
