export default function SectionTitle({ title, children }) {
  return (
    <div className="mb-8">
      <h2 className="mb-2 text-[clamp(1.8rem,3.4vw,2.7rem)] font-bold leading-tight">{title}</h2>
      {children && <p className="max-w-[56ch] text-info">{children}</p>}
    </div>
  );
}
