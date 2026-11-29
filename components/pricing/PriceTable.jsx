import { SERVICES } from "@/lib/clinicData";

export default function PriceTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-base-300 bg-white">
      <table className="table">
        <thead><tr><th>Treatment</th><th>Type</th><th>Time</th><th className="text-right">From (EGP)</th></tr></thead>
        <tbody>{SERVICES.map((s) => (
          <tr key={s.id}><td className="font-bold">{s.name}</td><td className="text-info">{s.category}</td><td className="text-info">{s.duration}</td><td className="text-right font-bold text-primary">{s.priceFrom.toLocaleString()}</td></tr>
        ))}</tbody>
      </table>
    </div>
  );
}
