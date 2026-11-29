const ROWS = [["Saturday to Thursday", "10:00 to 21:00"], ["Friday", "Closed"], ["Emergencies", "Call any time, we reply fast"]];

export default function HoursList() {
  return (
    <dl className="grid gap-1">
      {ROWS.map(([d, h]) => <div key={d} className="flex justify-between border-b border-base-300 py-2"><dt className="text-info">{d}</dt><dd className="font-bold">{h}</dd></div>)}
    </dl>
  );
}
