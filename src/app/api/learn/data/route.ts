import { NextResponse } from "next/server";
import { kv } from "@vercel/kv";

export async function GET() {
  try {
    const data = await kv.get<string>("learn-data");
    if (!data) {
      return NextResponse.json({ ok: false, message: "No data found" }, { status: 404 });
    }

    const json = JSON.parse(data);
    return NextResponse.json({ ok: true, data: json });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
