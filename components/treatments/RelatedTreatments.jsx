import SectionTitle from "@/components/common/SectionTitle";
import TreatmentCard from "./TreatmentCard";
import { SERVICES } from "@/lib/clinicData";

export default function RelatedTreatments({ current }) {
  const list = SERVICES.filter((s) => s.category === current.category && s.id !== current.id).concat(SERVICES.filter((s) => s.category !== current.category)).slice(0, 3);
  return (<><SectionTitle title="You may also need" /><div className="grid gap-6 md:grid-cols-3">{list.map((s) => <TreatmentCard key={s.id} service={s} />)}</div></>);
}
