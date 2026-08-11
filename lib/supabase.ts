import { createClient } from "@supabase/supabase-js";
import { demoPlayers } from "./demo";
import type { Player, PlayerWithHistory, RankSnapshot } from "./types";

export function adminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL; const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
}

async function getAllSnapshots(db: NonNullable<ReturnType<typeof adminClient>>) {
  const pageSize = 1000;
  const snapshots: RankSnapshot[] = [];

  for (let from = 0; ; from += pageSize) {
    const { data, error } = await db
      .from("rank_snapshots")
      .select("*")
      .order("created_at", { ascending: true })
      .range(from, from + pageSize - 1);

    if (error) throw new Error(`Supabase snapshots query failed: ${error.message}`);
    snapshots.push(...((data ?? []) as RankSnapshot[]));
    if (!data || data.length < pageSize) break;
  }

  return snapshots;
}

export async function getChallengeData(): Promise<{ players: PlayerWithHistory[]; demo: boolean }> {
  const db = adminClient(); if (!db) return { players: demoPlayers, demo: true };
  const [{ data: players, error: pe }, snapshots] = await Promise.all([
    db.from("players").select("*").order("created_at"), getAllSnapshots(db)
  ]);
  if (pe || !players?.length) return { players: demoPlayers, demo: true };
  return { players: (players as Player[]).map(p => ({ ...p, snapshots: (snapshots as RankSnapshot[]).filter(s => s.player_id === p.id) })), demo: false };
}
