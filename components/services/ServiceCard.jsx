import Icon from "@/components/common/Icon";

export default function ServiceCard({ service }) {
  return (
    <div className="card bg-white p-7 shadow-[0_2px_0_#e6dfd2]">
      <Icon name={service.icon} />
      <h3 className="mb-1.5 font-bold">{service.name}</h3>
      <p className="text-[.95rem] text-info">{service.text}</p>
      <div className="mt-3.5 font-bold text-secondary">from EGP {service.priceFrom.toLocaleString()}</div>
    </div>
  );
}
