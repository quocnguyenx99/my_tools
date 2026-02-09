import { NextResponse } from "next/server";
import { deleteDayFile } from "@/lib/learn";

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const day = searchParams.get("day");
    if (!day) return NextResponse.json({ ok: false }, { status: 400 });

    await deleteDayFile(day);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false }, { status: 404 });
  }
}