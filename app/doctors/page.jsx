import Container from "@/components/common/Container";
import PageIntro from "@/components/common/PageIntro";
import DoctorCard from "@/components/doctors/DoctorCard";
import { DOCTORS } from "@/lib/clinicData";

export const metadata = { title: "Our doctors | Nour Dental Clinic (concept demo)" };

export default function DoctorsPage() {
  return (
    <Container>
      <PageIntro pill="The team" title="Three doctors, one approach.">Every doctor here trained abroad and returned to Cairo to practice. Names are fictional.</PageIntro>
      {DOCTORS.map((d) => <DoctorCard key={d.name} {...d} />)}
    </Container>
  );
}
