import { STATS } from "@/lib/clinicData";

export default function StatsStrip() {
  return (
    <div className="flex flex-wrap justify-around gap-5 bg-primary px-[6vw] py-7 text-center text-primary-content">
      {STATS.map(([n, l]) => <div key={l}><b className="block text-3xl">{n}</b>{l}</div>)}
    </div>
  );
}
