export default function Field({ label, children }) {
  return <label className="grid gap-1.5 text-sm font-bold">{label}{children}</label>;
}
