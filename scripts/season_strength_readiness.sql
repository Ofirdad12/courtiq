-- Read-only readiness audit; run in a trusted administrative SQL session.
-- No game payloads, player data or tenant identifiers are returned.
-- Counts reflect caller visibility; never expose this admin audit as a public API.
select count(*) as total_games,
       count(*) filter (where game_date is null) as missing_dates,
       count(distinct competition) as competition_labels,
       count(*) filter (where nullif(trim(home_team),'') is null
                          or nullif(trim(away_team),'') is null) as missing_team_names
from public.games;

select competition, count(*) as games,
       count(*) filter (where game_date is null) as missing_dates,
       min(game_date) as first_date, max(game_date) as last_date
from public.games
group by competition
order by games desc, competition;
