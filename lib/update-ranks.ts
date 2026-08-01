import { rankScore } from "./rank"; import { fetchSoloRank } from "./riot"; import { adminClient } from "./supabase"; import type { Player } from "./types";
export async function updateAllRanks(){
  const db=adminClient(); if(!db) throw new Error("Supabase server credentials are not configured");
  const {data,error}=await db.from("players").select("*");
  if(error) throw new Error(`Supabase players query failed: ${error.message}`);
  const results=[];
  for(const player of (data as Player[])){
    try{ const {account,entry}=await fetchSoloRank(player); if(!entry){ results.push({player:player.display_name,status:"unranked"}); continue; }
      await db.from("players").update({puuid:account.puuid}).eq("id",player.id);
      const snapshot={player_id:player.id,snapshot_date:new Date().toISOString().slice(0,10),tier:entry.tier,division:entry.rank,league_points:entry.leaguePoints,wins:entry.wins,losses:entry.losses,rank_score:rankScore(entry.tier,entry.rank,entry.leaguePoints)};
      const {error:upsertError}=await db.from("rank_snapshots").upsert(snapshot,{onConflict:"player_id,snapshot_date"});
      if(upsertError) throw new Error(`Snapshot save failed: ${upsertError.message}`);
      results.push({player:player.display_name,status:"updated"});
    }catch(error){ results.push({player:player.display_name,status:"failed",error:error instanceof Error?error.message:"Unknown error"}); }
  } return results;
}
