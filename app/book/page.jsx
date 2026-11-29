import Container from "@/components/common/Container";
import PageIntro from "@/components/common/PageIntro";
import BookingForm from "@/components/book/BookingForm";
import ClinicInfo from "@/components/book/ClinicInfo";

export const metadata = { title: "Contact | Nour Dental Clinic (concept demo)" };

export default function BookPage() {
  return (
    <Container>
      <PageIntro pill="Book & contact" title="Let's find you a time." />
      <div className="grid items-start gap-[5vw] md:grid-cols-2"><BookingForm /><ClinicInfo /></div>
    </Container>
  );
}
