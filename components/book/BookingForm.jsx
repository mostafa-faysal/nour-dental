"use client";
import Field from "@/components/common/Field";
import TextInput from "@/components/common/TextInput";
import SelectInput from "@/components/common/SelectInput";
import Button from "@/components/common/Button";
import ErrorAlert from "@/components/common/ErrorAlert";
import { SERVICES } from "@/lib/clinicData";
import { useBookingStore } from "@/stores/useBookingStore";
import { useBookAppointment } from "@/hooks/useBookAppointment";
import SlotPicker from "./SlotPicker";
import BookingConfirmation from "./BookingConfirmation";

export default function BookingForm() {
  const { date, time, confirmed, setDate, reset } = useBookingStore();
  const m = useBookAppointment();

  function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    m.mutate({ name: f.get("name"), phone: f.get("phone"), serviceId: f.get("serviceId"), date, time });
  }

  if (confirmed) return <BookingConfirmation appt={confirmed} onReset={() => { reset(); m.reset(); }} />;
  const err = m.error?.response?.data ?? (m.isError ? { error: "Network error" } : null);
  return (
    <form onSubmit={onSubmit} className="card grid gap-3.5 bg-white p-7">
      <Field label="Full name"><TextInput name="name" required /></Field>
      <Field label="Phone (WhatsApp)"><TextInput name="phone" required inputMode="tel" /></Field>
      <Field label="Treatment"><SelectInput name="serviceId">{SERVICES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</SelectInput></Field>
      <Field label="Date"><TextInput type="date" value={date} required onChange={(e) => setDate(e.target.value)} /></Field>
      <SlotPicker />
      {err && <ErrorAlert error={err.error} details={err.details} />}
      <Button type="submit" disabled={!time || m.isPending}>{m.isPending ? "Booking..." : "Request appointment"}</Button>
    </form>
  );
}
