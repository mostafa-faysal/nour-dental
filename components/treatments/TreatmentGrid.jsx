"use client";
import { useServices } from "@/hooks/useServices";
import { useBookingStore } from "@/stores/useBookingStore";
import TreatmentCard from "./TreatmentCard";
import CategoryTabs from "./CategoryTabs";

export default function TreatmentGrid() {
  const { data, isLoading, isError } = useServices();
  const category = useBookingStore((s) => s.category);
  const list = (data?.services ?? []).filter((s) => category === "All" || s.category === category);
  return (
    <>
      <CategoryTabs />
      {isLoading && <p className="text-info">Loading treatments...</p>}
      {isError && <p className="text-error">Treatments could not load. Please refresh.</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((s) => <TreatmentCard key={s.id} service={s} />)}</div>
    </>
  );
}
