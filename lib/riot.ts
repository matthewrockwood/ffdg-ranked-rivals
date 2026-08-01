import type { Player, RiotAccount, RiotLeagueEntry } from "./types";
const routing: Record<string,string> = { na1:"americas", br1:"americas", la1:"americas", la2:"americas", euw1:"europe", eun1:"europe", tr1:"europe", ru:"europe", kr:"asia", jp1:"asia", oc1:"sea" };
export class RiotApiError extends Error { constructor(message:string, public status:number){ super(message); } }
async function riotFetch<T>(url:string):Promise<T> {
  const key=process.env.RIOT_API_KEY; if(!key) throw new RiotApiError("RIOT_API_KEY is not configured",401);
  const res=await fetch(url,{headers:{"X-Riot-Token":key},cache:"no-store"});
  if(!res.ok){ const messages:Record<number,string>={401:"Riot API key is invalid or expired",403:"Riot API key is invalid or expired",404:"Riot ID was not found",429:"Riot API rate limit reached"}; throw new RiotApiError(messages[res.status] ?? "Temporary Riot API error",res.status); }
  return res.json() as Promise<T>;
}
export async function fetchSoloRank(player:Player){
  const route=routing[player.region] ?? "americas";
  const account=await riotFetch<RiotAccount>(`https://${route}.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(player.riot_game_name)}/${encodeURIComponent(player.riot_tag_line)}`);
  const entries=await riotFetch<RiotLeagueEntry[]>(`https://${player.region}.api.riotgames.com/lol/league/v4/entries/by-puuid/${account.puuid}`);
  return { account, entry: entries.find(e=>e.queueType==="RANKED_SOLO_5x5") ?? null };
}
