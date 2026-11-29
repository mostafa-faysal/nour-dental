import DoctorCard from "./DoctorCard";
import { DOCTORS } from "@/lib/clinicData";

export default function DoctorGrid() {
  return <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{DOCTORS.map((d) => <DoctorCard key={d.name} doctor={d} />)}</div>;
}
