export default function FaqItem({ q, a }) {
  return (
    <div className="collapse collapse-plus border-b border-base-300 bg-white">
      <input type="checkbox" aria-label={q} />
      <div className="collapse-title text-lg font-bold">{q}</div>
      <div className="collapse-content text-info"><p>{a}</p></div>
    </div>
  );
}
