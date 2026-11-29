export default function FaqItem({ q, a }) {
  return (
    <div className="collapse collapse-arrow mb-2.5 rounded-2xl bg-white">
      <input type="radio" name="faq" aria-label={q} />
      <div className="collapse-title font-bold">{q}</div>
      <div className="collapse-content text-info"><p>{a}</p></div>
    </div>
  );
}
