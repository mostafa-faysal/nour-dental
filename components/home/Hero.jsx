import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import Photo from "@/components/common/Photo";

export default function Hero() {
  return (
    <Container className="grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
      <div>
        <span className="badge badge-lg mb-4 border-0 bg-base-200 font-bold text-primary">Now booking in Maadi</span>
        <h1 className="mb-4 text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[1.05]">Dentistry that feels calm.</h1>
        <p className="mb-7 max-w-[46ch] text-lg text-info">Six specialist doctors, clear written prices and appointments that start on time. Check-ups, whitening, braces, implants and children's care under one roof.</p>
        <div className="flex flex-wrap gap-3"><Button href="/book" variant="coral">Book a visit</Button><Button href="/treatments" variant="outline">See treatments</Button></div>
        <p className="mt-5 text-sm text-info">★ 4.9 from 1,200 patient reviews</p>
      </div>
      <Photo name="patient3" eager alt="Dentist with a patient" className="aspect-[4/3] w-full rounded-[2rem]" />
    </Container>
  );
}
