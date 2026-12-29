/* CourtIQ NBA & EuroLeague intelligence, deterministic and read-only. */
(function(root){
'use strict';
const VERSION='courtiq-intelligence-1.0.0', BASE={NBA:48,EuroLeague:40}, DAY=86400000;
const num=v=>v!==null&&v!==undefined&&String(v).trim()!==''&&typeof v!=='boolean'&&Number.isFinite(Number(v))?Number(v):null;
const count=v=>{const n=num(v);return n!==null&&Number.isInteger(n)&&n>=0?n:null};
const ratio=(n,d)=>Number.isFinite(n)&&Number.isFinite(d)&&d>0?n/d:null;
const pct=(n,d)=>{const v=ratio(n,d);return v===null?null:v*100};
const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
const date=v=>{const s=String(v||'');if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return null;const t=Date.parse(s+'T00:00:00Z');return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===s?t:null};
const timestamp=v=>{if(typeof v!=='string')return NaN;const x=v.replace(' ','T');if(!/T.*(?:Z|[+-]\d{2}(?::?\d{2})?)$/.test(x))return NaN;return Date.parse(x.replace(/([+-]\d{2})$/, '$1:00'));};
const norm=v=>String(v??'').normalize('NFC').trim().replace(/\s+/g,' ').toLowerCase();
const season=t=>{const d=new Date(t),y=d.getUTCFullYear()-(d.getUTCMonth()<6?1:0);return y+'/'+String(y+1).slice(-2)};
function league(row){const p=String(row.provider||'').toUpperCase(),c=String(row.competition||'');
 if(/women|wnba|נשים|summer|pre.?season|g.?league|eurocup/i.test(c))return null;
 return p==='NBA'&&/\bnba\b/i.test(c)?'NBA':p==='EUROLEAGUE'&&/euroleague/i.test(c)?'EuroLeague':null;
}
function box(b,score){
 if(!b)return null;
 const x={};for(const k of ['two_pm','two_pa','three_pm','three_pa','ftm','fta','oreb','dreb','tov','ast'])x[k]=count(b[k]);
 if(['two_pm','two_pa','three_pm','three_pa','ftm','fta'].some(k=>x[k]===null)||x.two_pm>x.two_pa||x.three_pm>x.three_pa||x.ftm>x.fta||2*x.two_pm+3*x.three_pm+x.ftm!==score||b.points!=null&&count(b.points)!==score)return null;
 return {...x,points:score,fga:x.two_pa+x.three_pa,fgm:x.two_pm+x.three_pm};
}
function possessions(b,o){
 if(!b||!o||[b.oreb,o.dreb,b.tov].some(v=>v===null)||b.oreb+o.dreb<=0)return null;
 const p=b.fga+.4*b.fta-1.07*b.oreb/(b.oreb+o.dreb)*(b.fga-b.fgm)+b.tov;
 return p>0?p:null;
}
function metrics(b,o,minutes,base){
 if(!b||!o)return null;
 const p=possessions(b,o),q=possessions(o,b),off=pct(b.points,p),def=pct(o.points,q);
 return {poss:p,oppPoss:q,ortg:off,drtg:def,net:off===null||def===null?null:off-def,
 pace:p!==null&&q!==null&&minutes>0?(p+q)/2*base/minutes:null,
 pace40:p!==null&&q!==null&&minutes>0?(p+q)/2*40/minutes:null,
 efg:pct(b.fgm+.5*b.three_pm,b.fga),ts:pct(b.points,2*(b.fga+.44*b.fta)),ast:b.ast===null?null:pct(b.ast,b.fgm),
 tov:b.tov===null?null:pct(b.tov,b.fga+.44*b.fta+b.tov),
 orb:b.oreb===null||o.dreb===null?null:pct(b.oreb,b.oreb+o.dreb),
 drb:b.dreb===null||o.oreb===null?null:pct(b.dreb,b.dreb+o.oreb),
 ftr:ratio(b.fta,b.fga),ppp:ratio(b.points,p),three:pct(b.three_pa,b.fga)};
}
function prepare(rows,revisionTimes={},now=Date.now()){
 const candidates=[],rejected={scope:0,quality:0,identity:0,duplicates:0,conflicts:0};
 for(const r of rows){
  const l=league(r);if(!l){rejected.scope++;continue}
  const d=date(r.game_date),h=String(r.home_team||'').trim(),a=String(r.away_team||'').trim(),hs=count(r.hs),as=count(r.as);
  const source=String(r.source_url||r.payload_source||'');
  const status=[r.status,r.game_status].filter(Boolean).join(' ');
  const sourceOk=/^https?:\/\/[^\s]+$/i.test(source);
  if(d===null||d>now||!h||!a||norm(h)===norm(a)||!r.external_id||!sourceOk){rejected.identity++;continue}
  if(r.verified!==true||r.validation?.home?.status!=='passed'||r.validation?.away?.status!=='passed'||r.is_live===true||/live|scheduled|progress|postpon|cancel|upcoming|unfinished/i.test(status)||hs===null||as===null||hs<=0||as<=0||hs===as||(l==='NBA'&&!/final/i.test(status))){rejected.quality++;continue}
  const b=box(r.raw?.home,hs),o=box(r.raw?.away,as);
  if(!b||!o){rejected.quality++;continue}
  let minutes=num(r.game_minutes);
  if(minutes===null&&Array.isArray(r.quarters)&&r.quarters.length>=4&&r.quarters.every(q=>Array.isArray(q)&&count(q[0])!==null&&count(q[1])!==null)&&sum(r.quarters,q=>+q[0])===hs&&sum(r.quarters,q=>+q[1])===as)minutes=BASE[l]+5*(r.quarters.length-4);
  if(minutes===null||minutes<BASE[l]||(minutes-BASE[l])%5!==0)minutes=null;
  const created=timestamp(r.created_at),imported=r.imported_at?timestamp(r.imported_at):created,rev=revisionTimes[String(r.id)]?timestamp(revisionTimes[String(r.id)]):created;
  const available=[created,imported,rev].every(Number.isFinite)?Math.max(created,imported,rev):null;
  candidates.push({id:String(r.id),external:String(r.external_id),league:l,season:season(d),date:d,day:r.game_date,home:h,away:a,homeKey:norm(h),awayKey:norm(a),hs,as,source,minutes,available,raw:{home:b,away:o},players:r.players||{},metrics:{home:metrics(b,o,minutes,BASE[l]),away:metrics(o,b,minutes,BASE[l])}});
 }
 // Never conceal duplicate conflicts; drop all ambiguous copies.
 const ids=new Map(),matchups=new Map(),bad=new Set();
 for(const g of candidates){for(const [map,k] of [[ids,g.league+'|'+g.external],[matchups,[g.league,g.day,...[g.homeKey,g.awayKey].sort()].join('|')]]){
  const old=map.get(k);if(old){if(old.day!==g.day||old.homeKey!==g.homeKey||old.awayKey!==g.awayKey||old.hs!==g.hs||old.as!==g.as){bad.add(old.id);bad.add(g.id)}else if(old.external!==g.external||old.id!==g.id){bad.add(old.id);bad.add(g.id)}}else map.set(k,g);
 }}
 const games=candidates.filter(g=>!bad.has(g.id));rejected.conflicts=bad.size;
 return {games:games.sort((a,b)=>a.date-b.date||a.id.localeCompare(b.id)),rejected};
}
function before(games,l,s,cutoff,availability=true){return games.filter(g=>g.league===l&&g.season===s&&g.date<cutoff&&(!availability||g.available!==null&&g.available<cutoff))}
function teamRows(games,key){return games.flatMap(g=>g.homeKey===key?[{g,side:'home',pts:g.hs,opp:g.as,opponent:g.awayKey}]:g.awayKey===key?[{g,side:'away',pts:g.as,opp:g.hs,opponent:g.homeKey}]:[])}
const teams=games=>[...new Map(games.flatMap(g=>[[g.homeKey,g.home],[g.awayKey,g.away]])).entries()].sort((a,b)=>a[1].localeCompare(b[1]));
function aggregate(rows){
 const out={games:rows.length,wins:rows.filter(r=>r.pts>r.opp).length,points:rows.length?sum(rows,r=>r.pts)/rows.length:null,allowed:rows.length?sum(rows,r=>r.opp)/rows.length:null};
 const pair=rows.filter(r=>r.g.metrics[r.side]?.poss!==null&&r.g.metrics[r.side]?.oppPoss!==null);
 const timed=pair.filter(r=>r.g.minutes!==null);
 const bs=(r)=>r.g.raw[r.side],os=r=>r.g.raw[r.side==='home'?'away':'home'];
 const p=sum(pair,r=>r.g.metrics[r.side].poss),q=sum(pair,r=>r.g.metrics[r.side].oppPoss);
 out.ortg=pct(sum(pair,r=>r.pts),p);out.drtg=pct(sum(pair,r=>r.opp),q);out.net=out.ortg===null||out.drtg===null?null:out.ortg-out.drtg;out.ppp=ratio(sum(pair,r=>r.pts),p);out.ratingN=pair.length;
 out.pace=ratio(sum(timed,r=>(r.g.metrics[r.side].poss+r.g.metrics[r.side].oppPoss)/2*BASE[r.g.league]),sum(timed,r=>r.g.minutes));
 out.pace40=ratio(sum(timed,r=>(r.g.metrics[r.side].poss+r.g.metrics[r.side].oppPoss)/2*40),sum(timed,r=>r.g.minutes));out.paceN=timed.length;
 const pooled=(valid,n,d,scale=100)=>{const a=rows.filter(valid),v=ratio(sum(a,n),sum(a,d));return v===null?null:v*scale};
 out.efg=pooled(()=>true,r=>bs(r).fgm+.5*bs(r).three_pm,r=>bs(r).fga);
 out.ts=pooled(()=>true,r=>r.pts,r=>2*(bs(r).fga+.44*bs(r).fta));
 out.tov=pooled(r=>bs(r).tov!==null,r=>bs(r).tov,r=>bs(r).fga+.44*bs(r).fta+bs(r).tov);
 out.orb=pooled(r=>bs(r).oreb!==null&&os(r).dreb!==null,r=>bs(r).oreb,r=>bs(r).oreb+os(r).dreb);
 out.drb=pooled(r=>bs(r).dreb!==null&&os(r).oreb!==null,r=>bs(r).dreb,r=>bs(r).dreb+os(r).oreb);
 out.ast=pooled(r=>bs(r).ast!==null,r=>bs(r).ast,r=>bs(r).fgm);
 out.ftr=pooled(()=>true,r=>bs(r).fta,r=>bs(r).fga,1);
 out.three=pooled(()=>true,r=>bs(r).three_pa,r=>bs(r).fga);
 return out;
}
function minutes(v){if(typeof v==='string'&&/^\d+:[0-5]\d$/.test(v)){const [m,s]=v.split(':').map(Number);return m+s/60}return num(v)}
function playerRows(games){
 const map=new Map();
 for(const g of games)for(const side of ['home','away'])for(const p of (Array.isArray(g.players[side])?g.players[side]:[])){
  const m=minutes(p.minutes??p.min);if(p.has_played===false||p.dnp===true||!(m>0)||!p.id||!p.name)continue;
  const key=String(p.id),r=map.get(key)||{id:key,name:String(p.name),team:g[side],position:String(p.position||''),rows:[]};
  const pts=count(p.points),two=count(p.two_pm),three=count(p.three_pm),ft=count(p.ftm),ta=count(p.two_pa),tha=count(p.three_pa),fta=count(p.fta);
  if([pts,two,three,ft,ta,tha,fta].some(v=>v===null)||two>ta||three>tha||ft>fta||pts!==2*two+3*three+ft)continue;
  r.rows.push({g,side,m,pts,fgm:two+three,fga:ta+tha,three,fta,tov:count(p.tov),ast:count(p.ast)});r.team=g[side]; map.set(key,r);
 }
 return [...map.values()].map(r=>{
  const a=r.rows,mins=sum(a,x=>x.m),points=sum(a,x=>x.pts);
  const us=a.filter(x=>{const b=x.g.raw[x.side];return x.g.minutes&&x.m<=x.g.minutes&&x.tov!==null&&b.tov!==null});
  const ast=a.filter(x=>x.g.minutes&&x.m<=x.g.minutes&&x.ast!==null&&x.m/x.g.minutes*x.g.raw[x.side].fgm-x.fgm>0);
  const {rows,...p}=r;
  return {...p,games:a.length,minutes:mins,points,pts40:ratio(40*points,mins),ts:pct(points,2*sum(a,x=>x.fga+.44*x.fta)),efg:pct(sum(a,x=>x.fgm+.5*x.three),sum(a,x=>x.fga)),
   usg:pct(sum(us,x=>x.fga+.44*x.fta+x.tov),sum(us,x=>x.m/x.g.minutes*(x.g.raw[x.side].fga+.44*x.g.raw[x.side].fta+x.g.raw[x.side].tov))),usgN:us.length,
   ast:pct(sum(ast,x=>x.ast),sum(ast,x=>x.m/x.g.minutes*x.g.raw[x.side].fgm-x.fgm)),astN:ast.length};
 });
}
const eloProb=(a,b)=>1/(1+10**((b-a)/400));
function elo(games){
 const ratings=new Map(),sos=new Map(),counts=new Map();
 const value=k=>ratings.get(k)??1500;
 // Batch same-day games: all games on a date share pre-date ratings.
 const dates=[...new Set(games.map(g=>g.date))].sort((a,b)=>a-b);
 const byDate=new Map();for(const g of games){if(!byDate.has(g.date))byDate.set(g.date,[]);byDate.get(g.date).push(g)}
 for(const d of dates){const delta=new Map();for(const g of byDate.get(d)){const h=g.homeKey,a=g.awayKey,p=eloProb(value(h),value(a)),diff=20*(Number(g.hs>g.as)-p);
 for(const [k,o,x] of [[h,a,diff],[a,h,-diff]]){delta.set(k,(delta.get(k)||0)+x);sos.set(k,(sos.get(k)||0)+value(o));counts.set(k,(counts.get(k)||0)+1)}}
 for(const [k,x] of delta)ratings.set(k,value(k)+x);
 }return {ratings,sos:new Map([...sos].map(([k,v])=>[k,v/counts.get(k)])),counts};
}
function history(games,key){return teamRows(games,key).slice(-15)}
function rng(seed){let n=seed>>>0||1;return()=>{n^=n<<13;n^=n>>>17;n^=n<<5;return (n>>>0)/4294967296}}
function outcomes(a,b){const result=[];for(const x of a)for(const y of b)result.push([(x.pts+y.opp)/2,(y.pts+x.opp)/2]);return result}
function distribution(values){const a=values.slice().sort((x,y)=>x-y),q=p=>a[Math.floor((a.length-1)*p)];return {p80:[q(.1),q(.9)],p95:[q(.025),q(.975)],mean:sum(a,x=>x)/a.length}}
function forecast(games,h,a,n=10000,seed=12345){
 if(h===a||!h||!a)return {blocked:'differentTeams'};
 if(![10000,25000,50000,100000].includes(n))return {blocked:'invalidIterations'};
 const x=history(games,h),y=history(games,a);if(Math.min(x.length,y.length)<5)return {blocked:'sample',homeN:x.length,awayN:y.length};
 const possible=outcomes(x,y),rand=rng(seed),margins=[],totals=[],home=[],away=[],hist=new Map();let win=0,first=0;
 for(let i=0;i<n;i++){const [u,v]=possible[Math.floor(rand()*possible.length)],d=u-v,w=d>0?1:d===0?.5:0;win+=w;if(i<n/2)first+=w;home.push(u);away.push(v);margins.push(d);totals.push(u+v);const k=Math.floor(d/5)*5;hist.set(k,(hist.get(k)||0)+1)}
 const p=win/n,stability=Math.abs(first/(n/2)-(win-first)/(n/2)),e=elo(games);
 const exact=sum(possible,([u,v])=>u>v?1:u===v?.5:0)/possible.length,odds=q=>q>0?1/q:null;
 return {version:VERSION,homeN:x.length,awayN:y.length,n,p,awayP:1-p,odds:[odds(p),odds(1-p)],exact,stability,mcError:Math.abs(exact-p),elo:eloProb(e.ratings.get(h)??1500,e.ratings.get(a)??1500),margin:distribution(margins),total:distribution(totals),home:distribution(home),away:distribution(away),hist:[...hist].sort((a,b)=>a[0]-b[0]).map(([bin,v])=>({bin,p:v/n}))};
}
function scores(rows,key){
 if(!rows.length)return {n:0};
 const ps=rows.map(r=>({p:r[key],y:r.y})),n=ps.length;
 const bins=Array.from({length:10},(_,i)=>({bin:i,n:0,sum:0,wins:0}));
 for(const {p,y} of ps){const b=bins[Math.min(9,Math.floor(p*10))];b.n++;b.sum+=p;b.wins+=y}
 return {n,brier:sum(ps,r=>(r.p-r.y)**2)/n,logloss:-sum(ps,r=>r.y*Math.log(Math.max(1e-15,r.p))+(1-r.y)*Math.log(Math.max(1e-15,1-r.p)))/n,accuracy:sum(ps,r=>(r.p>.5?1:r.p<.5?0:.5)===r.y?1:r.p===.5?.5:0)/n,calibration:bins.filter(b=>b.n).map(b=>({n:b.n,p:b.sum/b.n,actual:b.wins/b.n}))};
}
function validate(games,l,s,asOf){
 const scope=before(games,l,s,asOf,false),rows=[];
 for(const g of scope){
  // Current snapshots cannot stand in for older revisions: exclude any version not yet present before target day.
  const past=before(scope,l,s,g.date,true),h=history(past,g.homeKey),a=history(past,g.awayKey);
  if(Math.min(h.length,a.length)<5)continue;
  const possibles=outcomes(h,a),p=sum(possibles,([u,v])=>u>v?1:u===v?.5:0)/possibles.length;
  const el=elo(past),margin=sum(possibles,([u,v])=>u-v)/possibles.length,total=sum(possibles,([u,v])=>u+v)/possibles.length;
  rows.push({day:g.day,y:Number(g.hs>g.as),base:.5,elo:eloProb(el.ratings.get(g.homeKey)??1500,el.ratings.get(g.awayKey)??1500),bootstrap:p,em:margin-(g.hs-g.as),et:total-(g.hs+g.as)});
 }
 const errors=k=>rows.length?{mae:sum(rows,r=>Math.abs(r[k]))/rows.length,rmse:Math.sqrt(sum(rows,r=>r[k]**2)/rows.length)}:null;
 return {n:rows.length,available:scope.length,base:scores(rows,'base'),elo:scores(rows,'elo'),bootstrap:scores(rows,'bootstrap'),margin:errors('em'),total:errors('et'),eligible:rows.length>=100,range:rows.length?[rows[0].day,rows.at(-1).day]:null};
}
const api={VERSION,BASE,date,league,prepare,before,teams,teamRows,aggregate,playerRows,elo,eloProb,forecast,validate,metrics,box,possessions};root.CourtIQIntelligence=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
