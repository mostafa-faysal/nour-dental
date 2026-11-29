export default function FooterColumn({ title, children }) {
  return <div><h4 className="mb-2 font-bold text-white">{title}</h4>{children}</div>;
}
