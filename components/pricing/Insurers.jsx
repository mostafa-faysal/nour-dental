import { INSURERS } from "@/lib/clinicData";

export default function Insurers() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {INSURERS.map((n) => <div key={n} className="rounded-2xl border border-base-300 bg-white p-5 text-center font-bold text-info">{n}</div>)}
    </div>
  );
}
