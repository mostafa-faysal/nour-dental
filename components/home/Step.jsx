export default function Step({ n, title, text }) {
  return (
    <div>
      <span className="mb-3 grid size-10 place-items-center rounded-full bg-primary font-bold text-white">{n}</span>
      <h3 className="mb-1 text-lg font-bold">{title}</h3>
      <p className="text-neutral-content">{text}</p>
    </div>
  );
}
