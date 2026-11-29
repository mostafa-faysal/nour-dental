import Link from "next/link";
import FooterColumn from "./FooterColumn";

export default function Footer() {
  return (
    <footer className="grid gap-8 bg-neutral px-[6vw] pb-6 pt-12 text-sm text-neutral-content md:grid-cols-[2fr_1fr_1fr]">
      <FooterColumn title="Nour Dental Clinic">Calm, careful dentistry for the whole family.<br /><Link className="underline" href="/api-docs">API playground</Link></FooterColumn>
      <FooterColumn title="Visit">8 Example Avenue<br />Maadi, Cairo<br />+20 000 000 0000</FooterColumn>
      <FooterColumn title="Hours">Sat to Thu 10:00 to 21:00<br />Friday closed</FooterColumn>
      <div className="col-span-full border-t border-white/15 pt-4 text-xs"><b className="text-white">Concept demo by Devix.</b> Not a real clinic. Appointments go to a demo API only.</div>
    </footer>
  );
}
