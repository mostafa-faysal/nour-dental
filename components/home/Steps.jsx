import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import Step from "./Step";
import { STEPS } from "@/lib/clinicData";

export default function Steps() {
  return (
    <Container>
      <SectionTitle title="How a visit works">Simple, and the same every time.</SectionTitle>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{STEPS.map((s, i) => <Step key={s.title} n={i + 1} {...s} />)}</div>
    </Container>
  );
}
