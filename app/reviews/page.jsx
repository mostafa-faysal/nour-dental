import Section from "@/components/common/Section";
import PageIntro from "@/components/common/PageIntro";
import ReviewGrid from "@/components/reviews/ReviewGrid";

export const metadata = { title: "Reviews | Nour Dental Clinic" };

export default function ReviewsPage() {
  return (<Section><PageIntro pill="Reviews" title="What patients say">Rated 4.9 from 1,200 reviews.</PageIntro><ReviewGrid /></Section>);
}
