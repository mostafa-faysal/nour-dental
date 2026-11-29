import { SERVICES } from "@/lib/clinicData";
import Button from "@/components/common/Button";

export default function BookingConfirmation({ appt, onReset }) {
  const svc = SERVICES.find((s) => s.id === appt.serviceId)?.name;
  return (
    <div className="card gap-2 bg-base-200 p-7">
      <h3 className="text-2xl font-bold text-primary">You are booked in.</h3>
      <p>{appt.name}, {svc}, {appt.date} at {appt.time}.</p>
      <p>Your code: <b>{appt.code}</b> (see it at <code className="text-sm">/api/appointments?code={appt.code}</code>)</p>
      <p className="text-xs text-info">Concept demo: stored in server memory only. Nobody is expecting you.</p>
      <div><Button variant="outline" onClick={onReset}>Book another</Button></div>
    </div>
  );
}
