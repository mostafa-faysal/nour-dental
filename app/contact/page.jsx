import Section from "@/components/common/Section";
import PageIntro from "@/components/common/PageIntro";
import MapBlock from "@/components/contact/MapBlock";
import HoursList from "@/components/contact/HoursList";
import Button from "@/components/common/Button";

export const metadata = { title: "Contact | Nour Dental Clinic" };

export default function ContactPage() {
  return (
    <Section>
      <PageIntro pill="Contact" title="Find the clinic" />
      <div className="grid items-center gap-10 md:grid-cols-2">
        <MapBlock />
        <div>
          <p className="mb-1 font-bold">8 Example Avenue, Maadi, Cairo</p>
          <p className="mb-6 text-info">Two minutes from the metro · +20 000 000 0000</p>
          <HoursList />
          <div className="mt-6"><Button href="/book" variant="coral">Book a visit</Button></div>
        </div>
      </div>
    </Section>
  );
}
