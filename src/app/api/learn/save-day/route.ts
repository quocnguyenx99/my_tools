import { NextResponse } from "next/server";
import { getNextDayNumber, saveDayFile, normalizeArray, type DayFile, type VocabItem } from "@/lib/learn";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const itemsRaw: unknown = body?.items ?? [];
    const items: VocabItem[] = normalizeArray(itemsRaw);
    if (!items.length) return NextResponse.json({ ok: false, message: "No items" }, { status: 400 });

    const next = await getNextDayNumber();
    const key = `day-${next}`;
    const dateISO = new Date().toISOString().slice(0, 10);

    const data: DayFile = { meta: { dateISO }, items };
    await saveDayFile(key, data);

    return NextResponse.json({ ok: true, key, dateISO, count: items.length });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}