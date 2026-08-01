-- Allow every successful refresh to append a timestamped snapshot.
alter table public.rank_snapshots
  drop constraint if exists rank_snapshots_player_id_snapshot_date_key;

create index if not exists rank_snapshots_player_created_idx
  on public.rank_snapshots(player_id, created_at);
