import Pill from "@/components/common/Pill";
import Button from "@/components/common/Button";
import HeroArt from "./HeroArt";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-[1300px] items-center gap-[5vw] px-[6vw] pb-[4vw] pt-[6vw] md:grid-cols-[1.1fr_1fr]">
      <div>
        <Pill>Now booking for December</Pill>
        <h1 className="my-3 text-[clamp(2.3rem,5vw,4rem)] font-bold leading-[1.08]">Dentistry that feels <span className="text-primary">unhurried</span>.</h1>
        <p className="mb-6 max-w-[46ch] text-info">Check-ups, whitening, braces and implants in a quiet clinic in Maadi. Clear prices, no surprises, and time to ask every question.</p>
        <div className="flex flex-wrap gap-3"><Button href="/book">Book a visit</Button><Button href="/services" variant="outline">See treatments</Button></div>
      </div>
      <HeroArt />
    </section>
  );
}
