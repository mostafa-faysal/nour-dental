import ReviewCard from "./ReviewCard";
import { REVIEWS } from "@/lib/clinicData";

export default function ReviewGrid({ limit = REVIEWS.length }) {
  return <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{REVIEWS.slice(0, limit).map((r) => <ReviewCard key={r.name} review={r} />)}</div>;
}
