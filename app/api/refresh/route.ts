import { NextRequest, NextResponse } from "next/server";
import { updateAllRanks } from "@/lib/update-ranks";

export async function GET(request: NextRequest) {
  const hostname = request.nextUrl.hostname;
  const isLocal = hostname === "localhost" || hostname === "127.0.0.1";
  const hasValidSecret =
    !process.env.CRON_SECRET ||
    request.headers.get("authorization") === `Bearer ${process.env.CRON_SECRET}`;

  if (!isLocal && !hasValidSecret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    return NextResponse.json({ ok: true, results: await updateAllRanks() });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown update error";
    console.error("Manual rank update failed:", error);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export const dynamic = "force-dynamic";
