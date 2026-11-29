import Container from "@/components/common/Container";
import PageIntro from "@/components/common/PageIntro";
import ApiTester from "@/components/common/ApiTester";

export const metadata = { title: "API | Nour Dental Clinic (concept demo)" };

export default function ApiDocsPage() {
  return (
    <Container>
      <PageIntro pill="Developers" title="The API behind this site.">Real Next.js route handlers. Press Try it to call them live.</PageIntro>
      <div className="grid gap-4">
        <ApiTester path="/api/services" />
        <ApiTester path="/api/slots?date=2030-01-05" />
        <ApiTester path="/api/slots?date=2030-01-04" />
        <ApiTester method="POST" path="/api/appointments" body={{ name: "Sample Patient", phone: "0100000000", serviceId: "checkup", date: "2030-01-05", time: "12:00" }} />
      </div>
    </Container>
  );
}
