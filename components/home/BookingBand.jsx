import Section from "@/components/common/Section";
import Button from "@/components/common/Button";

export default function BookingBand() {
  return (
    <Section className="text-center">
      <h2 className="mb-3 text-[clamp(1.8rem,3.4vw,2.7rem)] font-bold">Ready when you are</h2>
      <p className="mx-auto mb-6 max-w-[48ch] text-info">Pick a time that suits you. We confirm by WhatsApp and send a reminder the day before.</p>
      <Button href="/book" variant="coral">Book a visit</Button>
    </Section>
  );
}
