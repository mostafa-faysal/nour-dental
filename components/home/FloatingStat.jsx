export default function FloatingStat({ value, label, className = "" }) {
  return (
    <div className={`absolute rounded-2xl bg-white px-4 py-3 text-[.85rem] shadow-xl ${className}`}>
      <b className="block text-xl text-primary">{value}</b>{label}
    </div>
  );
}
