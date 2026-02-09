import { NextResponse } from "next/server";
import { getDayFile, normalizeArray, type VocabItem } from "@/lib/learn";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const day = searchParams.get("day");
    if (!day) return NextResponse.json({ ok: false, message: "Missing day" }, { status: 400 });

    const data = await getDayFile(day);
    if (!data) return NextResponse.json({ ok: false, message: "Not found" }, { status: 404 });

    const items = normalizeArray(data.items);
    const dateISO = data.meta?.dateISO ?? "";

    return NextResponse.json({ ok: true, key: day, dateISO, items });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
