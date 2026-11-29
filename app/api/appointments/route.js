import { NextResponse } from "next/server";
import { db, makeCode } from "@/lib/store";
import { HOURS, SERVICES } from "@/lib/clinicData";

// GET  /api/appointments?code=ND-XXXXX -> look one up
// POST /api/appointments               -> book a slot (422 invalid, 409 slot already taken)
export async function GET(request) {
  const code = new URL(request.url).searchParams.get("code")?.toUpperCase();
  if (!code) return NextResponse.json({ error: "code is required" }, { status: 400 });
  const found = db.appointments.find((a) => a.code === code);
  return found ? NextResponse.json(found) : NextResponse.json({ error: "Not found" }, { status: 404 });
}

export async function POST(request) {
  let b;
  try { b = await request.json(); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }
  const { name, phone, serviceId, date, time } = b ?? {};
  const errors = [];
  if (!name || String(name).trim().length < 2) errors.push("name is required");
  if (!phone || String(phone).replace(/\D/g, "").length < 7) errors.push("phone looks too short");
  if (!SERVICES.some((s) => s.id === serviceId)) errors.push("unknown serviceId");
  if (!date || Number.isNaN(Date.parse(date))) errors.push("date is invalid");
  else if (new Date(date + "T12:00:00Z").getUTCDay() === 5) errors.push("the clinic is closed on Fridays");
  if (!HOURS.includes(time)) errors.push("time must be one of " + HOURS.join(", "));
  if (errors.length) return NextResponse.json({ error: "Validation failed", details: errors }, { status: 422 });
  if (db.appointments.some((a) => a.date === date && a.time === time)) {
    return NextResponse.json({ error: "That slot was just taken. Please choose another." }, { status: 409 });
  }
  const appt = { code: makeCode(), name: String(name).trim(), phone: String(phone).trim(), serviceId, date, time, createdAt: new Date().toISOString() };
  db.appointments.push(appt);
  return NextResponse.json(appt, { status: 201 });
}
