'use strict';
const assert=require('node:assert/strict');
const E=require('../intelligence-engine.js');
const ts=d=>d+'T10:00:00Z';
function raw(pts){const two=Math.floor((pts-3*10-10)/2);return {two_pm:two,two_pa:two+15,three_pm:10,three_pa:25,ftm:pts-2*two-30,fta:20,oreb:10,dreb:25,tov:12,ast:20,points:pts}}
function game(id,day,home='Alpha',away='Beta',league='NBA',hs=102,as=98,extra={}){
 return {id,external_id:String(id),provider:league==='NBA'?'NBA':'EUROLEAGUE',competition:league,game_date:day,home_team:home,away_team:away,created_at:ts(day),source_url:'https://example.invalid/game/'+id,hs,as,raw:{home:raw(hs),away:raw(as)},verified:true,validation:{home:{status:'passed'},away:{status:'passed'}},status:'final',game_minutes:league==='NBA'?48:40,...extra};
}
const rows=Array.from({length:22},(_,i)=>game(i+1,'2025-10-'+String(i+1).padStart(2,'0'),i%2?'Beta':'Alpha',i%2?'Alpha':'Beta','NBA',100+i%5,96+i%3));
const foreign=game(25,'2025-10-01','Alpha','Beta','EuroLeague',86,84);
const invalid=game(27,'2025-10-01','Alpha','Gamma','NBA',102,98,{verified:false});
const conflict1=game(28,'2025-10-02','Gamma','Delta'),conflict2=game(29,'2025-10-02','Gamma','Delta','NBA',110,100);
const latest=game(30,'2025-10-23','Alpha','Beta','NBA',100,98);
rows[0].created_at='2025-10-01 10:00:00.123456+00';
const data=E.prepare([...rows,foreign,invalid,conflict1,conflict2,latest],{'30':'2025-10-30T10:00:00Z'},Date.parse('2025-11-01'));
assert.equal(data.games.length,24);assert.equal(data.rejected.quality,1);assert.equal(data.rejected.conflicts,2);
const g=E.before(data.games,'NBA','2025/26',E.date('2025-10-25'));
assert.equal(g.length,22);assert.ok(g.every(g=>g.league==='NBA'&&g.date<E.date('2025-10-25')));
assert.equal(E.before(data.games,'EuroLeague','2025/26',E.date('2025-10-25')).length,1);
assert.equal(E.before(data.games,'NBA','2025/26',E.date('2025-10-01')).length,0);
assert.equal(E.date('2025-02-30'),null);
const m=g[0].metrics.home;assert.ok(m.ortg>0);assert.equal(m.net,m.ortg-m.drtg);assert.ok(Math.abs(m.pace40/m.pace-40/48)<1e-10);
const ot=E.prepare([game(50,'2025-10-01','A','B','NBA',102,98,{game_minutes:53})],{},Date.parse('2025-11-01')).games[0];assert.ok(ot.metrics.home.pace<m.pace*1.1);
assert.equal(E.metrics(E.box({...raw(100),oreb:null},100),E.box(raw(96),96),48,48).ortg,null);
const team=E.aggregate(E.teamRows(g,'alpha'));assert.equal(team.games,22);assert.equal(team.ratingN,22);assert.ok(Math.abs(team.ortg/100-team.ppp)<1e-10);
assert.equal(E.forecast(g.slice(0,4),'alpha','beta').blocked,'sample');
assert.equal(E.forecast(g,'alpha','alpha').blocked,'differentTeams');
assert.equal(E.forecast(g,'alpha','beta',1).blocked,'invalidIterations');
for(const n of [10000,25000,50000,100000]){
 const p=E.forecast(g,'alpha','beta',n);assert.equal(p.n,n);assert.ok(p.p>=0&&p.p<=1);assert.equal(p.p+p.awayP,1);assert.ok(Math.abs(p.exact-p.p)<.025);assert.ok(p.margin.p95[0]<=p.margin.p80[0]&&p.margin.p95[1]>=p.margin.p80[1]);assert.ok(Math.abs(p.hist.reduce((s,v)=>s+v.p,0)-1)<1e-10);assert.deepEqual(p,E.forecast(g,'alpha','beta',n));
}
const val=E.validate(data.games,'NBA','2025/26',E.date('2025-10-25'));assert.ok(val.n>0);assert.equal(val.base.brier,.25);assert.equal(val.base.n,val.bootstrap.n);assert.equal(val.eligible,false);
const early=E.validate(data.games,'NBA','2025/26',E.date('2025-10-05'));assert.equal(early.n,0);
const foreignOnly=E.validate(data.games,'EuroLeague','2025/26',E.date('2025-10-25'));assert.equal(foreignOnly.n,0);
const player=game(70,'2025-10-01','Alpha','Beta','NBA',102,98,{players:{home:[{id:'p1',name:'Test player',minutes:'24:00',points:10,two_pm:2,two_pa:4,three_pm:1,three_pa:3,ftm:3,fta:4,tov:2,ast:3}]}});const pr=E.playerRows(E.prepare([player],{},Date.parse('2025-11-01')).games)[0];assert.equal(pr.points,10);assert.ok(pr.usg>0&&pr.ast>0);
console.log('CourtIQ intelligence: all assertions passed (synthetic isolated fixtures, not model performance).');
