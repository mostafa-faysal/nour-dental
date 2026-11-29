import Photo from "@/components/common/Photo";
import Button from "@/components/common/Button";
import Pill from "@/components/common/Pill";

export default function TreatmentDetail({ service }) {
  return (
    <div className="grid items-start gap-10 md:grid-cols-2">
      <Photo name={service.img} alt={service.name} className="aspect-[4/3] w-full rounded-[2rem]" />
      <div>
        <Pill>{service.category}</Pill>
        <h1 className="my-3 text-[clamp(2.2rem,4.5vw,3.4rem)] font-bold leading-tight">{service.name}</h1>
        <p className="mb-6 text-lg text-info">{service.long}</p>
        <dl className="mb-8 grid grid-cols-2 gap-4 rounded-2xl bg-base-200 p-6">
          <div><dt className="text-xs font-bold uppercase text-info">Price from</dt><dd className="text-2xl font-bold text-primary">EGP {service.priceFrom.toLocaleString()}</dd></div>
          <div><dt className="text-xs font-bold uppercase text-info">Time</dt><dd className="text-2xl font-bold">{service.duration}</dd></div>
        </dl>
        <Button href="/book" variant="coral">Book this treatment</Button>
      </div>
    </div>
  );
}
