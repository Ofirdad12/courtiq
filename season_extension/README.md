# Season normalization and experimental odds

Offline prototype; no database writes, no credentials, no production integration.

Run tests: `python -m unittest discover -s season_extension -p 'test_*.py'`

Run on an authorized single-club export:
`python season_extension/season_baseline.py games.json reviews.json`

`games.json` is an array of existing games with `id` and `club_id`.
`reviews.json` is an object keyed by database game id. Each reviewed record requires:

- `verified`: true only after reviewing the official source
- `source_url`: evidence URL
- `canonical_game_id`: stable official fixture identity, shared across duplicate imports
- `competition_id`: canonical competition including division/gender
- `season`: explicit official season
- `home_id`, `away_id`: canonical team identities
- `game_date`: verified ISO date YYYY-MM-DD
- `status`: final, verified from source (a nonzero score does not establish final status)
- `home_score`, `away_score`: integer final scores including overtime

The review file is a trust boundary: this tool checks structure, not the truth of the review.
Keep exports, review files and generated reports private; do not commit customer data.
Rejected rows are returned with reasons. Source records remain unchanged. Missing dates
are never replaced by import timestamps. Duplicate canonical games are excluded after
the first; conflicting duplicates require manual review before the dataset is trusted.

The baseline processes completed games by date and emits pre-update probabilities and
fair decimal odds for each historic fixture. Same-day results are applied only after
all same-day predictions. Each competition-season starts fresh at rating 1500.
Updates use K=20 and a 400-point logistic scale. These are untrained defaults with no
home advantage, injuries, roster, travel or rest adjustment. The initial 50/50 estimate
is a cold-start prior, not evidence that teams are equal. No commercial margin is added.
No live bookmaker odds or championship/outright odds are produced.

Brier score is reported alongside a constant 50/50 baseline (0.25). It is only a first
chronological diagnostic, not proof of calibration. Before production, gather complete
verified historical seasons, test on unseen later seasons, assess calibration by league,
choose parameters on training data only and set minimum evidence requirements.

Current integration limitation: this module consumes reviewed JSON; automatic source
re-import, Supabase writeback, scheduled forecasts and a user interface are not included.
The source inspection found placeholder dates in the UI payload of missing-date rows;
those rows need official-source retrieval/review before entering this baseline.
