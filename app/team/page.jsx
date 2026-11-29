import Section from "@/components/common/Section";
import PageIntro from "@/components/common/PageIntro";
import DoctorGrid from "@/components/team/DoctorGrid";

export const metadata = { title: "Our team | Nour Dental Clinic" };

export default function TeamPage() {
  return (<Section><PageIntro pill="Our team" title="Six doctors, one calm clinic">Every patient has a named doctor who knows their history.</PageIntro><DoctorGrid /></Section>);
}
