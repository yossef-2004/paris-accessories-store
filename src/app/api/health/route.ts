import { NextResponse } from "next/server";
import { db } from "@/db";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ ok: true, db: !!db });
}
