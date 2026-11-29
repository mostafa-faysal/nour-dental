import Section from "@/components/common/Section";
import PageIntro from "@/components/common/PageIntro";
import BookingForm from "@/components/book/BookingForm";
import ClinicInfo from "@/components/book/ClinicInfo";

export const metadata = { title: "Book a visit | Nour Dental Clinic" };

export default function BookPage() {
  return (
    <Section>
      <PageIntro pill="Book a visit" title="Let's find you a time." />
      <div className="grid items-start gap-[5vw] md:grid-cols-2"><BookingForm /><ClinicInfo /></div>
    </Section>
  );
}
