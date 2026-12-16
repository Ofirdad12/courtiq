"""Offline, experimental season baseline. Never writes to Supabase."""
import argparse
import json
import math
from collections import defaultdict
from datetime import date
from itertools import groupby


def normalize(rows, reviews):
    """Reviews keyed by database id. Source evidence required for every canonical record.

    Input must already be restricted to one authorized club. No fuzzy identity merges.
    """
    accepted, rejected, seen = [], [], set()
    scopes = {r.get('club_id') for r in rows}
    if len(scopes) > 1:
        raise ValueError('Export one authorized club at a time')
    for row in rows:
        try:
            r = reviews[str(row['id'])]
            if r.get('verified') is not True or not r.get('source_url'):
                raise ValueError('source review required')
            required = ('competition_id', 'season', 'home_id', 'away_id', 'game_date', 'canonical_game_id')
            if any(not isinstance(r.get(k), str) or not r[k].strip() for k in required):
                raise ValueError('missing reviewed identity/date')
            d = date.fromisoformat(r['game_date']).isoformat()
            if r['home_id'] == r['away_id']:
                raise ValueError('same team on both sides')
            if r.get('status') != 'final':
                raise ValueError('final status not verified')
            hs, aws = r.get('home_score'), r.get('away_score')
            if any(type(v) is not int or v < 0 for v in (hs, aws)) or hs == aws:
                raise ValueError('invalid final scores')
            key = (r['competition_id'], r['season'], r['canonical_game_id'])
            if key in seen:
                raise ValueError('duplicate canonical game')
            seen.add(key)
            accepted.append({**{k:r[k] for k in required}, 'game_date':d,
                             'home_score':hs, 'away_score':aws,
                             'source_url':r['source_url'], 'original_id':row['id']})
        except (KeyError, ValueError, TypeError) as exc:
            rejected.append({'id':row.get('id'), 'reason':str(exc)})
    return accepted, rejected


def fair_odds(p):
    if isinstance(p, bool) or not isinstance(p, (float, int)) or not math.isfinite(p) or not 0 < p < 1:
        raise ValueError('probability must be finite and between zero and one')
    return {'home':1/p, 'away':1/(1-p)}


def backtest(games):
    """Fixed experimental rating baseline, K=20, scale=400, no home advantage.

    Predict each date before updating ANY results from that date. Separate leagues/seasons.
    These parameters are defaults, not fitted or calibrated probabilities.
    """
    ratings, counts = defaultdict(lambda:1500.0), defaultdict(int)
    predictions = []
    for day, batch in groupby(sorted(games, key=lambda g:g['game_date']), key=lambda g:g['game_date']):
        updates = defaultdict(float)
        for g in batch:
            scope = (g['competition_id'], g['season'])
            h, a = (*scope, g['home_id']), (*scope, g['away_id'])
            delta = max(-3000, min(3000, ratings[a]-ratings[h]))
            p = 1/(1+10**(delta/400))
            y = int(g['home_score'] > g['away_score'])
            predictions.append({'game_id':g['canonical_game_id'], 'date':day,
                'competition_id':scope[0], 'season':scope[1], 'home_probability':p,
                'fair_decimal_odds':fair_odds(p), 'observed_home_win':y,
                'prior_home_games':counts[h], 'prior_away_games':counts[a],
                'status':'experimental_uncalibrated'})
            updates[h] += 20*(y-p)
            updates[a] -= 20*(y-p)
        for team, change in updates.items():
            ratings[team] += change
        # Count only after all predictions for this day have been recorded.
        for g in games:
            if g['game_date'] == day:
                for side in ('home_id','away_id'):
                    counts[(g['competition_id'],g['season'],g[side])] += 1
    n = len(predictions)
    return {'predictions':predictions, 'evaluation':{
        'games':n,
        'brier':sum((x['home_probability']-x['observed_home_win'])**2 for x in predictions)/n if n else None,
        'constant_half_brier':0.25 if n else None,
        'calibrated':False,
        'commercial_margin_included':False}}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('games_json')
    parser.add_argument('reviews_json')
    args = parser.parse_args()
    with open(args.games_json, encoding='utf-8') as f:
        rows = json.load(f)
    with open(args.reviews_json, encoding='utf-8') as f:
        reviews = json.load(f)
    games, rejected = normalize(rows, reviews)
    print(json.dumps({'accepted_games':len(games), 'rejected':rejected,
                      **backtest(games)}, ensure_ascii=False, indent=2))
