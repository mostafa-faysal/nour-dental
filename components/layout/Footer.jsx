import Link from "next/link";
import FooterColumn from "./FooterColumn";

export default function Footer() {
  return (
    <footer className="grid gap-8 bg-neutral px-[6vw] pb-6 pt-14 text-sm text-neutral-content md:grid-cols-4">
      <FooterColumn title="Nour Dental Clinic">Calm, careful dentistry for the whole family, in the heart of Maadi.</FooterColumn>
      <FooterColumn title="Visit">8 Example Avenue<br />Maadi, Cairo<br />+20 000 000 0000</FooterColumn>
      <FooterColumn title="Hours">Sat to Thu 10:00 to 21:00<br />Friday closed</FooterColumn>
      <FooterColumn title="Explore">
        <Link className="block hover:text-white" href="/treatments">Treatments</Link>
        <Link className="block hover:text-white" href="/team">Our team</Link>
        <Link className="block hover:text-white" href="/pricing">Pricing and insurance</Link>
        <Link className="block hover:text-white" href="/book">Book a visit</Link>
      </FooterColumn>
      <div className="col-span-full border-t border-white/15 pt-4 text-xs"><b className="text-white">Concept demo by Devix.</b> Nour Dental is a fictional clinic. Appointments are not real. Photos from Pexels.</div>
    </footer>
  );
}
