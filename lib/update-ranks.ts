import { rankScore } from "./rank"; import { fetchSoloRank } from "./riot"; import { adminClient } from "./supabase"; import type { Player } from "./types";

function easternDateKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const value = Object.fromEntries(parts.map(part => [part.type, part.value]));
  return `${value.year}-${value.month}-${value.day}`;
}

export async function updateAllRanks(){
  const db=adminClient(); if(!db) throw new Error("Supabase server credentials are not configured");
  const snapshotAt=new Date().toISOString();
  const {data,error}=await db.from("players").select("*");
  if(error) throw new Error(`Supabase players query failed: ${error.message}`);
  const results=[];
  for(const player of (data as Player[])){
    try{ const {account,entry}=await fetchSoloRank(player); if(!entry){ results.push({player:player.display_name,status:"unranked"}); continue; }
      await db.from("players").update({puuid:account.puuid}).eq("id",player.id);
      const snapshot={player_id:player.id,snapshot_date:easternDateKey(),tier:entry.tier,division:entry.rank,league_points:entry.leaguePoints,wins:entry.wins,losses:entry.losses,rank_score:rankScore(entry.tier,entry.rank,entry.leaguePoints),created_at:snapshotAt};
      const {error:insertError}=await db.from("rank_snapshots").insert(snapshot);
      if(insertError) throw new Error(`Snapshot save failed: ${insertError.message}`);
      results.push({player:player.display_name,status:"updated"});
    }catch(error){ results.push({player:player.display_name,status:"failed",error:error instanceof Error?error.message:"Unknown error"}); }
  } return results;
}
