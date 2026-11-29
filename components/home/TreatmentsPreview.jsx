import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import ServiceCard from "@/components/services/ServiceCard";
import Button from "@/components/common/Button";
import { SERVICES } from "@/lib/clinicData";

export default function TreatmentsPreview() {
  return (
    <Container>
      <SectionTitle title="What we treat">From a first check-up to a full smile makeover, everything under one roof.</SectionTitle>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{SERVICES.slice(0, 3).map((s) => <ServiceCard key={s.id} service={s} />)}</div>
      <div className="mt-6"><Button href="/services" variant="outline">All treatments</Button></div>
    </Container>
  );
}
