import Link from "next/link";
import Photo from "@/components/common/Photo";

export default function TreatmentCard({ service }) {
  return (
    <Link href={`/treatments/${service.id}`} className="card overflow-hidden border border-base-300 bg-white transition-shadow hover:shadow-lg">
      <Photo name={service.img} alt={service.name} className="aspect-[3/2] w-full" />
      <div className="p-6">
        <span className="text-xs font-bold uppercase tracking-wide text-primary">{service.category}</span>
        <h3 className="mb-1 text-xl font-bold">{service.name}</h3>
        <p className="mb-3 text-info">{service.text}</p>
        <p className="text-sm font-bold">From EGP {service.priceFrom.toLocaleString()}</p>
      </div>
    </Link>
  );
}
