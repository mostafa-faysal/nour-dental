export default function ReviewCard({ review }) {
  return (
    <figure className="card border border-base-300 bg-white p-7">
      <div className="mb-2 text-secondary">★★★★★</div>
      <blockquote className="mb-4 flex-1">“{review.text}”</blockquote>
      <figcaption className="text-sm font-bold">{review.name} <span className="font-normal text-info">· {review.service}</span></figcaption>
    </figure>
  );
}
