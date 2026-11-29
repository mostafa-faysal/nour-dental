import Section from "@/components/common/Section";
import Step from "./Step";
import { STEPS } from "@/lib/clinicData";

export default function Steps() {
  return (
    <Section tone="dark">
      <h2 className="mb-10 text-[clamp(1.8rem,3.4vw,2.7rem)] font-bold text-white">What your first visit looks like</h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{STEPS.map((s, i) => <Step key={s.title} n={i + 1} {...s} />)}</div>
    </Section>
  );
}
