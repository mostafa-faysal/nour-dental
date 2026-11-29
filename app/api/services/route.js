import { NextResponse } from "next/server";
import { SERVICES } from "@/lib/clinicData";

// GET /api/services -> list of treatments with starting prices
export async function GET() {
  return NextResponse.json({ currency: "EGP", services: SERVICES });
}
