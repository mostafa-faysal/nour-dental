"use client";
import { useBookingStore } from "@/stores/useBookingStore";
import { useSlots } from "@/hooks/useSlots";
import SlotButton from "./SlotButton";

export default function SlotPicker() {
  const { date, time, setTime } = useBookingStore();
  const { data, isLoading } = useSlots(date);
  if (!date) return <p className="text-sm text-info">Pick a date to see open times.</p>;
  if (isLoading) return <span className="loading loading-dots text-primary" />;
  if (data?.closed) return <p className="text-sm text-info">The clinic is closed on Fridays. Please pick another day.</p>;
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(84px,1fr))] gap-2">
      {data?.slots.map((s) => <SlotButton key={s.time} {...s} selected={time === s.time} onPick={setTime} />)}
    </div>
  );
}
