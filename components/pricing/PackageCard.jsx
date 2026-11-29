import Button from "@/components/common/Button";

export default function PackageCard({ pack }) {
  return (
    <div className={`card border p-7 ${pack.featured ? "border-primary bg-base-200" : "border-base-300 bg-white"}`}>
      {pack.featured && <span className="badge badge-primary mb-2">Most popular</span>}
      <h3 className="text-xl font-bold">{pack.name}</h3>
      <p className="my-2 text-4xl font-bold text-primary">EGP {pack.price.toLocaleString()}</p>
      <ul className="mb-6 grid gap-1 text-info">{pack.items.map((i) => <li key={i}>✓ {i}</li>)}</ul>
      <Button href="/book" variant={pack.featured ? "coral" : "outline"}>Book this package</Button>
    </div>
  );
}
