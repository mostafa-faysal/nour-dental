import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import FaqItem from "./FaqItem";
import { FAQ } from "@/lib/clinicData";

export default function Faq() {
  return (
    <Container>
      <SectionTitle title="Common questions" />
      {FAQ.map((f) => <FaqItem key={f.q} {...f} />)}
    </Container>
  );
}
