create extension if not exists pgcrypto;
create table if not exists public.players (
  id uuid primary key default gen_random_uuid(), display_name text not null, riot_game_name text not null,
  riot_tag_line text not null, region text not null, puuid text unique, created_at timestamptz not null default now(),
  unique (riot_game_name, riot_tag_line, region)
);
create table if not exists public.rank_snapshots (
  id uuid primary key default gen_random_uuid(), player_id uuid not null references public.players(id) on delete cascade,
  snapshot_date date not null, tier text not null, division text, league_points integer not null,
  wins integer not null, losses integer not null, rank_score integer not null, created_at timestamptz not null default now()
);
create index if not exists rank_snapshots_player_date_idx on public.rank_snapshots(player_id, snapshot_date);
create index if not exists rank_snapshots_player_created_idx on public.rank_snapshots(player_id, created_at);
alter table public.players enable row level security;
alter table public.rank_snapshots enable row level security;
create policy "Public can read players" on public.players for select using (true);
create policy "Public can read snapshots" on public.rank_snapshots for select using (true);
