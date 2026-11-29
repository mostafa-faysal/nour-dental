import Section from "@/components/common/Section";
import PageIntro from "@/components/common/PageIntro";
import TreatmentGrid from "@/components/treatments/TreatmentGrid";

export const metadata = { title: "Treatments | Nour Dental Clinic" };

export default function TreatmentsPage() {
  return (<Section><PageIntro pill="Treatments" title="Everything your smile needs">Twelve treatments, each with a clear price and time.</PageIntro><TreatmentGrid /></Section>);
}
