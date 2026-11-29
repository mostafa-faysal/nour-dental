export default function Step({ n, title, text }) {
  return (
    <div>
      <div className="mb-3 grid size-10 place-items-center rounded-full bg-secondary font-bold text-secondary-content">{n}</div>
      <h3 className="font-bold">{title}</h3><p className="text-info">{text}</p>
    </div>
  );
}
