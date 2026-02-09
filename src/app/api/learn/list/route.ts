import { NextResponse } from "next/server";
import { listDayFiles, getDayFile, parseDayNumber, type VocabItem } from "@/lib/learn";

export async function GET() {
  try {
    const keys = await listDayFiles();
    const days: { key: string; dateISO: string; items: VocabItem[] }[] = [];

    for (const key of keys) {
      const data = await getDayFile(key);
      if (!data) continue;

      const dayNum = parseDayNumber(key);
      const displayKey = `day-${dayNum ?? "?"}`;

      days.push({
        key: displayKey,
        dateISO: data.meta?.dateISO ?? "",
        items: Array.isArray(data.items) ? data.items : []
      });
    }

    days.sort((a, b) => {
      const na = parseInt(a.key.replace("day-", ""), 10) || 0;
      const nb = parseInt(b.key.replace("day-", ""), 10) || 0;
      return na - nb;
    });

    return NextResponse.json({ days });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ days: [] }, { status: 500 });
  }
}