import Section from "@/components/common/Section";
import SectionTitle from "@/components/common/SectionTitle";
import DoctorCard from "@/components/team/DoctorCard";
import { DOCTORS } from "@/lib/clinicData";

export default function FeaturedTeam() {
  return (
    <Section tone="tint">
      <SectionTitle title="Meet your doctors" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{DOCTORS.slice(0, 3).map((d) => <DoctorCard key={d.name} doctor={d} />)}</div>
    </Section>
  );
}
