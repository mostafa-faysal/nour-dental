import Section from "@/components/common/Section";
import { STATS } from "@/lib/clinicData";

export default function StatsStrip() {
  return (
    <Section tone="tint" className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
      {STATS.map(([n, l]) => (
        <div key={l}><div className="text-4xl font-bold text-primary">{n}</div><div className="text-info">{l}</div></div>
      ))}
    </Section>
  );
}
