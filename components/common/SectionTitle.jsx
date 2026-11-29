export default function SectionTitle({ title, children, center = false }) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      <h2 className="mb-2 text-[clamp(1.8rem,3.4vw,2.7rem)] font-bold leading-tight">{title}</h2>
      {children && <p className={`max-w-[56ch] text-info ${center ? "mx-auto" : ""}`}>{children}</p>}
    </div>
  );
}
