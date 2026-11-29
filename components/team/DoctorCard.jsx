import Photo from "@/components/common/Photo";

export default function DoctorCard({ doctor }) {
  return (
    <article className="card overflow-hidden border border-base-300 bg-white">
      <Photo name={doctor.img} alt={doctor.name} className="aspect-[4/5] w-full object-top" />
      <div className="p-6">
        <span className="text-xs font-bold uppercase tracking-wide text-primary">{doctor.role}</span>
        <h3 className="mb-2 text-xl font-bold">{doctor.name}</h3>
        <p className="text-info">{doctor.bio}</p>
      </div>
    </article>
  );
}
