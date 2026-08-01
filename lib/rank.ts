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

export function formatRankScore(value: number) {
  const score = Math.max(0, Math.round(value));
  if (score < 2800) {
    const tierIndex = Math.min(6, Math.floor(score / 400));
    const withinTier = score - tierIndex * 400;
    const division = divisions[Math.min(3, Math.floor(withinTier / 100))];
    const lp = withinTier % 100;
    return `${formatRank(TIERS[tierIndex], division)} · ${lp} LP`;
  }
  const tierIndex = Math.min(9, 7 + Math.floor((score - 2800) / 500));
  const lp = (score - 2800) % 500;
  return `${formatRank(TIERS[tierIndex], null)} · ${lp} LP`;
}
