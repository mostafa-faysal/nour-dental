import Section from "@/components/common/Section";
import SectionTitle from "@/components/common/SectionTitle";
import ReviewGrid from "@/components/reviews/ReviewGrid";

export default function ReviewsBand() {
  return (<Section><SectionTitle title="Patients say it best" /><ReviewGrid limit={3} /></Section>);
}
