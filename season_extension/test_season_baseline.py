import unittest
from season_baseline import normalize, backtest, fair_odds


def review(day='2026-01-01', game='g1'):
    return dict(verified=True, source_url='https://example.org/official-game',
                competition_id='test-men', season='2025/26', home_id='a', away_id='b',
                game_date=day, canonical_game_id=game, status='final',home_score=80,away_score=70)

class Tests(unittest.TestCase):
    def test_missing_review_and_invalid_date(self):
        self.assertEqual(len(normalize([{'id':1}], {})[1]),1)
        self.assertEqual(len(normalize([{'id':1}], {'1':review('2026-02-30')})[1]),1)
    def test_duplicates(self):
        ok,bad=normalize([{'id':1},{'id':2}], {'1':review(),'2':review()})
        self.assertEqual((len(ok),len(bad)),(1,1))
    def test_tenant_isolation(self):
        with self.assertRaises(ValueError): normalize([{'club_id':1},{'club_id':2}],{})
    def test_odds(self):
        self.assertEqual(fair_odds(.5),{'home':2,'away':2})
        for p in (0,1,float('nan'),True):
            with self.assertRaises(ValueError): fair_odds(p)
    def test_no_same_day_leakage_and_season_isolation(self):
        games=[review(game='1'),review(game='2'),review('2026-01-02','3')]
        result=backtest(games)['predictions']
        self.assertEqual([r['home_probability'] for r in result[:2]],[.5,.5])
        self.assertGreater(result[2]['home_probability'],.5)
        games[2]['season']='2026/27'
        self.assertEqual(backtest(games)['predictions'][2]['home_probability'],.5)
    def test_future_result_does_not_change_earlier_prediction(self):
        games=[review(game='1'),review('2026-01-02','2')]
        before=backtest(games)['predictions'][0]
        games[1]['home_score']=60
        self.assertEqual(backtest(games)['predictions'][0],before)

if __name__=='__main__': unittest.main()
