import FaqItem from "./FaqItem";
import { FAQ } from "@/lib/clinicData";

export default function FaqList() {
  return <div className="overflow-hidden rounded-2xl border border-base-300">{FAQ.map((f) => <FaqItem key={f.q} {...f} />)}</div>;
}
