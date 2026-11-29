export default function InfoBlock({ title, children }) {
  return <div className="mb-5"><h3 className="font-bold">{title}</h3><p className="text-info">{children}</p></div>;
}
