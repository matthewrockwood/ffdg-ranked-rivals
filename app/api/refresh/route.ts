import { NextResponse } from "next/server";
import { updateAllRanks } from "@/lib/update-ranks";
import { adminClient } from "@/lib/supabase";

const COOLDOWN_MS = 30 * 1000;

export async function GET() {
  try {
    const db = adminClient();
    if (!db) throw new Error("Supabase server credentials are not configured");

    const { data, error } = await db
      .from("rank_snapshots")
      .select("created_at")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) throw new Error(`Refresh cooldown check failed: ${error.message}`);

    if (data?.created_at) {
      const elapsed = Date.now() - new Date(data.created_at).getTime();
      if (elapsed < COOLDOWN_MS) {
        const seconds = Math.max(1, Math.ceil((COOLDOWN_MS - elapsed) / 1000));
        return NextResponse.json(
          { error: `Rankings were just refreshed. Try again in ${seconds} second${seconds === 1 ? "" : "s"}.` },
          { status: 429 }
        );
      }
    }

    return NextResponse.json({ ok: true, results: await updateAllRanks() });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown update error";
    console.error("Manual rank update failed:", error);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export const dynamic = "force-dynamic";
