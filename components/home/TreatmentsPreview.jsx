import Section from "@/components/common/Section";
import SectionTitle from "@/components/common/SectionTitle";
import Button from "@/components/common/Button";
import TreatmentCard from "@/components/treatments/TreatmentCard";
import { SERVICES } from "@/lib/clinicData";

export default function TreatmentsPreview() {
  return (
    <Section>
      <SectionTitle title="Treatments for every smile">From a simple check-up to a full smile makeover.</SectionTitle>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{SERVICES.slice(0, 6).map((s) => <TreatmentCard key={s.id} service={s} />)}</div>
      <div className="mt-10 text-center"><Button href="/treatments" variant="outline">All 12 treatments</Button></div>
    </Section>
  );
}
