import Container from "@/components/common/Container";
import PageIntro from "@/components/common/PageIntro";
import ServiceGrid from "@/components/services/ServiceGrid";
import Faq from "@/components/services/Faq";

export const metadata = { title: "Treatments | Nour Dental Clinic (concept demo)" };

export default function ServicesPage() {
  return (
    <>
      <Container>
        <PageIntro pill="Treatments & prices" title="Everything we offer.">Prices are starting points. You get an exact written quote after your exam.</PageIntro>
        <ServiceGrid />
      </Container>
      <Faq />
    </>
  );
}
