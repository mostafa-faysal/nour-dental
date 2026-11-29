import { NextResponse } from "next/server";
import { db } from "@/lib/store";
import { HOURS } from "@/lib/clinicData";

// GET /api/slots?date=YYYY-MM-DD -> open hourly slots (the clinic is closed on Fridays)
export async function GET(request) {
  const date = new URL(request.url).searchParams.get("date");
  if (!date || Number.isNaN(Date.parse(date))) return NextResponse.json({ error: "date=YYYY-MM-DD is required" }, { status: 400 });
  const closed = new Date(date + "T12:00:00Z").getUTCDay() === 5;
  if (closed) return NextResponse.json({ date, closed: true, slots: [] });
  const taken = db.appointments.filter((a) => a.date === date).map((a) => a.time);
  return NextResponse.json({ date, closed: false, slots: HOURS.map((time) => ({ time, available: !taken.includes(time) })) });
}
