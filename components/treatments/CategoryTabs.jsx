"use client";
import { useBookingStore } from "@/stores/useBookingStore";
import { CATEGORIES } from "@/lib/clinicData";

export default function CategoryTabs() {
  const { category, setCategory } = useBookingStore();
  return (
    <div className="mb-8 flex flex-wrap gap-2">
      {CATEGORIES.map((c) => (
        <button key={c} onClick={() => setCategory(c)} className={`btn btn-sm rounded-full ${category === c ? "btn-primary" : "btn-ghost border-base-300"}`}>{c}</button>
      ))}
    </div>
  );
}
