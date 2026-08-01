import { createClient } from "@supabase/supabase-js";
import { demoPlayers } from "./demo";
import type { Player, PlayerWithHistory, RankSnapshot } from "./types";

export function adminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL; const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
}
export async function getChallengeData(): Promise<{ players: PlayerWithHistory[]; demo: boolean }> {
  const db = adminClient(); if (!db) return { players: demoPlayers, demo: true };
  const [{ data: players, error: pe }, { data: snapshots, error: se }] = await Promise.all([
    db.from("players").select("*").order("created_at"), db.from("rank_snapshots").select("*").order("snapshot_date")
  ]);
  if (pe || se || !players?.length) return { players: demoPlayers, demo: true };
  return { players: (players as Player[]).map(p => ({ ...p, snapshots: (snapshots as RankSnapshot[]).filter(s => s.player_id === p.id) })), demo: false };
}
