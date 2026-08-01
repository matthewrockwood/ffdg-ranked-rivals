import { rankScore } from "./rank";
import type { PlayerWithHistory, Tier, Division } from "./types";
const ids = ["nova","mace","jinxed","orbit","vex"];
const meta = [
  ["Nova","NovaCarry","NA1","DIAMOND","II",64,48,32],
  ["Mace","MacroMace","NA1","DIAMOND","III",22,41,35],
  ["Jinxed","JinxedAgain","NA1","EMERALD","I",78,54,49],
  ["Orbit","OrbitalGap","NA1","EMERALD","II",12,38,36],
  ["Vex","VexedIRL","NA1","PLATINUM","I",84,29,28],
] as const;
const starts: [Tier, Division, number][] = [["EMERALD","III",22],["EMERALD","I",70],["PLATINUM","II",46],["EMERALD","III",35],["PLATINUM","II",61]];
const days = ["2026-07-24","2026-07-25","2026-07-26","2026-07-27","2026-07-28","2026-07-29","2026-07-30","2026-07-31"];
export const demoPlayers: PlayerWithHistory[] = meta.map((m, i) => {
  const [name, game, tag, tier, div, lp, wins, losses] = m;
  const startScore = rankScore(...starts[i]);
  const endScore = rankScore(tier, div, lp);
  const snapshots = days.map((date, d) => {
    const score = Math.round(startScore + (endScore - startScore) * d / (days.length - 1) + (d % 3 - 1) * 12);
    const isLast = d === days.length - 1;
    return { id:`${ids[i]}-${date}`, player_id:ids[i], snapshot_date:date, tier:isLast?tier:starts[i][0], division:isLast?div:starts[i][1], league_points:isLast?lp:Math.max(0,Math.min(99,starts[i][2]+d*9)), wins:wins-days.length+1+d, losses, rank_score:isLast?endScore:score, created_at:`${date}T09:00:00Z` };
  });
  return { id:ids[i], display_name:name, riot_game_name:game, riot_tag_line:tag, region:"na1", puuid:null, created_at:"2026-07-24T09:00:00Z", snapshots };
});
