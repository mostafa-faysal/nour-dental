import Section from "@/components/common/Section";
import PageIntro from "@/components/common/PageIntro";
import FaqList from "@/components/faq/FaqList";

export const metadata = { title: "FAQ | Nour Dental Clinic" };

export default function FaqPage() {
  return (<Section className="max-w-3xl"><PageIntro pill="FAQ" title="Questions we hear a lot" /><FaqList /></Section>);
}
