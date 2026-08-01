import type { Division, Tier } from "./types";

export const TIERS: Tier[] = ["IRON","BRONZE","SILVER","GOLD","PLATINUM","EMERALD","DIAMOND","MASTER","GRANDMASTER","CHALLENGER"];
const divisions: Exclude<Division, null>[] = ["IV","III","II","I"];
export function rankScore(tier: Tier, division: Division, lp: number) {
  const tierIndex = TIERS.indexOf(tier);
  if (tierIndex < 7) return tierIndex * 400 + divisions.indexOf(division ?? "IV") * 100 + lp;
  return 2800 + (tierIndex - 7) * 500 + lp;
}
export function formatRank(tier: Tier, division: Division, lp?: number) {
  return `${tier[0]}${tier.slice(1).toLowerCase()}${division ? ` ${division}` : ""}${lp === undefined ? "" : ` · ${lp} LP`}`;
}
