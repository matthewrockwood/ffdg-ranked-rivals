export type Tier = "IRON" | "BRONZE" | "SILVER" | "GOLD" | "PLATINUM" | "EMERALD" | "DIAMOND" | "MASTER" | "GRANDMASTER" | "CHALLENGER";
export type Division = "IV" | "III" | "II" | "I" | null;
export interface Player { id: string; display_name: string; riot_game_name: string; riot_tag_line: string; region: string; puuid: string | null; created_at: string; }
export interface RankSnapshot { id: string; player_id: string; snapshot_date: string; tier: Tier; division: Division; league_points: number; wins: number; losses: number; rank_score: number; created_at: string; }
export interface PlayerWithHistory extends Player { snapshots: RankSnapshot[]; }
export interface RiotAccount { puuid: string; gameName: string; tagLine: string; }
export interface RiotLeagueEntry { queueType: string; tier: Tier; rank: Exclude<Division, null>; leaguePoints: number; wins: number; losses: number; }
