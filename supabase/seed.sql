-- Replace these examples with your friends. Riot IDs are game_name#tag_line.
insert into public.players (display_name, riot_game_name, riot_tag_line, region) values
  ('Nova', 'NovaCarry', 'NA1', 'na1'),
  ('Mace', 'MacroMace', 'NA1', 'na1'),
  ('Jinxed', 'JinxedAgain', 'NA1', 'na1')
on conflict (riot_game_name, riot_tag_line, region) do nothing;
