import Section from "@/components/common/Section";
import Photo from "@/components/common/Photo";
import Button from "@/components/common/Button";

export default function ClinicSplit() {
  return (
    <Section className="grid items-center gap-10 md:grid-cols-2">
      <Photo name="clinic1" alt="Treatment room" className="aspect-[4/3] w-full rounded-[2rem]" />
      <div>
        <h2 className="mb-4 text-[clamp(1.8rem,3.4vw,2.7rem)] font-bold leading-tight">A clinic built to be quiet</h2>
        <p className="mb-4 text-info">Private treatment rooms, digital X-ray, a microscope for root canals and a scanner that replaces messy moulds. Everything is sterilised on site and logged for every patient.</p>
        <ul className="mb-6 grid gap-2 text-info"><li>✓ Same-day emergency slots</li><li>✓ Written price before treatment</li><li>✓ Interest-free instalments over EGP 5,000</li></ul>
        <Button href="/team" variant="outline">Meet the team</Button>
      </div>
    </Section>
  );
}
