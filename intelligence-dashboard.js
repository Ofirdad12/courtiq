(function(){
'use strict';
const E=window.CourtIQIntelligence,$=id=>document.getElementById(id);
let lang='he',league='EuroLeague',tab='overview',data={games:[],rejected:{}},loaded=false,serial=0,report=null,rawCount=0;
const t=(he,en)=>lang==='he'?he:en;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=(v,d=1)=>Number.isFinite(v)?v.toFixed(d):'—',pct=v=>Number.isFinite(v)?fmt(v,1)+'%':'—',pc=v=>Number.isFinite(v)?pct(v*100):'—';
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Jerusalem'}).format(new Date());
const keys=['games','wins','ortg','drtg','net','pace','pace40','efg','ts','tov','orb','drb','ftr','ppp','ast','three'];
const labels=['GP','W','ORtg','DRtg','Net','Pace','Pace / 40','eFG%','TS%','TOV%','ORB%','DRB%','FTr','PPP','AST/FG%','3PA%'];
const nav=()=>[['overview',t('סקירה','Overview')],['prediction',t('תחזיות משחק','Game Predictions')],['teams',t('קבוצות','Team Analytics')],['players',t('שחקנים','Player Analytics')],['rankings',t('דירוג עוצמה','Power Rankings')],['scouting',t('סקאוטינג','Scouting Center')],['validation',t('בדיקת מודלים','Model Validation')],['data',t('מרכז נתונים','Data Center')]];
const panel=(title,html)=>'<section class="panel"><h2>'+esc(title)+'</h2>'+html+'</section>';
const notice=s=>'<p class="alert">'+esc(s)+'</p>';
const kpi=(label,v)=>'<div class="kpi"><span>'+esc(label)+'</span><strong dir="ltr">'+esc(v)+'</strong></div>';
const grid=a=>'<div class="grid">'+a.join('')+'</div>';
const table=(head,rows,caption='')=>'<div class="scroll"><table><caption>'+esc(caption)+'</caption><thead><tr>'+head.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
function options(id,values,selected){const el=$(id);el.replaceChildren(...values.map(([k,v])=>new Option(v,k)));if(values.some(([k])=>k===selected))el.value=selected}
function scope(strict=false){const cutoff=E.date($('cutoff').value);return cutoff===null?[]:E.before(data.games,league,$('season').value,cutoff,strict)}
function allLeague(){return data.games.filter(g=>g.league===league)}
function refreshControls(){
 const old=$('season').value;const seasons=[...new Set(allLeague().map(g=>g.season))].sort().reverse();options('season',seasons.map(x=>[x,x]),old);
 $('nba').setAttribute('aria-pressed',league==='NBA');$('el').setAttribute('aria-pressed',league==='EuroLeague');
 $('nav').innerHTML=nav().map(([k,v])=>'<button data-tab="'+k+'" aria-current="'+(tab===k?'page':'false')+'">'+esc(v)+'</button>').join('');
 $('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;refreshControls();render()});
}
function translate(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='he'?'rtl':'ltr';$('lang').textContent=t('English','עברית');$('back').textContent=t('חזרה למערכת','Back to CourtIQ');$('heading').textContent=t('מרכז האנליטיקה והתחזיות','Analytics & Prediction Center');$('sub').textContent=t('נתונים מאומתים בלבד · NBA ו־EuroLeague','Verified data only · NBA and EuroLeague');$('seasonlabel').textContent=t('עונה','Season');$('cutofflabel').textContent=t('תאריך חיתוך','Cutoff date');$('reload').textContent=t('רענון','Refresh');$('reportNote').textContent=t('ייצוא מקומי ל־CSV, Excel או PDF דרך הדפסה.','Local CSV and Excel downloads; use Print → Save as PDF.');$('foot').textContent=t('CourtIQ · ללא שמירת תוצאות או סימולציות במסד הנתונים. אין נתונים מומצאים.','CourtIQ · No result or simulation storage in the database. No fabricated data.')+' · '+E.VERSION;
}
function teamTable(rows){return rows.map(([name,a])=>[name,...keys.map(k=>fmt(a[k],['games','wins'].includes(k)?0:k==='ftr'||k==='ppp'?3:1)),a.ratingN+'/'+a.games,a.paceN+'/'+a.games])}
const teamHead=()=>[t('קבוצה','Team'),...labels,t('מדגם דירוג','Rating sample'),t('מדגם קצב','Pace sample')];
function setReport(head,rows,games,note=''){report={head,rows,games,note};$('reportTools').hidden=false}
function controls(teams,extra=''){return '<div class="controls"><label>'+t('קבוצה','Team')+'<select id="team"></select></label>'+extra+'</div>'}
function teamSelect(games,callback,extra=''){
 $('view').innerHTML=panel(t('סינון','Filter'),controls(E.teams(games),extra))+'<div id="detail"></div>';
 options('team',E.teams(games));$('team').onchange=callback;callback();
}
function limited(){return notice(t('מדגם המועדון אינו כלל הליגה: ממוצעים ודירוגים מתייחסים רק למשחקים המאומתים הנגישים לחשבון.','The club sample is not league-wide coverage; averages and rankings refer only to verified games accessible to this account.'))}
function render(){
 report=null;$('reportTools').hidden=true;const g=scope(),strict=scope(true),all=allLeague(),view=$('view');
 if(!loaded){view.innerHTML=panel(t('נתונים','Data'),notice(t('חיבור נתונים טרם הושלם. התחבר ל־CourtIQ או רענן.','Data not loaded. Sign in to CourtIQ or refresh.')));return}
 $('status').textContent=t('משחקים מאומתים במסגרת: ','Verified records in league: ')+all.length+' · '+t('במדגם הנבחר: ','Selected sample: ')+g.length;
 const title=nav().find(x=>x[0]===tab)[1];
 if(tab==='data'){
  const rr=Object.entries(data.rejected).map(([k,v])=>[k,v]);const counts=[['NBA',data.games.filter(x=>x.league==='NBA').length],['EuroLeague',data.games.filter(x=>x.league==='EuroLeague').length],['Source rows',rawCount],...rr,['Selected data',g.length],['Cutoff-safe current versions',strict.length]];
  view.innerHTML=panel(title,grid([kpi(t('שורות מקור','Source rows'),rawCount),kpi(t('משחקים תקינים','Accepted games'),data.games.length),kpi(t('כתיבה ל־DB','New DB writes'),0)])+table([t('בדיקה','Check'),t('כמות','Count')],counts)+notice(t('החיבור קורא רק שדות דרושים מהמסד הקיים. גרסאות שלא הוכח שהיו קיימות לפני תאריך החיתוך אינן נכנסות לחיזוי.','Reads only required fields from the existing database. Versions not shown to exist before cutoff are excluded from prediction.')))+panel(t('מקורות המדגם','Sample sources'),table(['Date','Game','Source'],g.map(x=>[x.day,x.home+' – '+x.away,x.source])));
  setReport(['Check','Count'],counts,g,'Data audit');return;
 }
 if(!g.length){view.innerHTML=panel(title,notice(t('אין משחקים מאומתים בתאריך ובעונה שנבחרו. אין חיזוי או דירוג ללא נתונים.','No verified games before the chosen date in this season. No predictions or rankings without data.')));return}
 if(tab==='overview'){
  const tr=E.teams(g).map(([k,v])=>[v,E.aggregate(E.teamRows(g,k))]);const roll=E.aggregate(E.teams(g).flatMap(([k])=>E.teamRows(g,k)));
  view.innerHTML=panel(title,grid([kpi(t('משחקים','Games'),g.length),kpi(t('קבוצות במדגם','Sample teams'),tr.length),kpi('ORtg',fmt(roll.ortg)),kpi('Pace / 40',fmt(roll.pace40))])+limited()+table(teamHead(),teamTable(tr),t('נתוני עונה · מדגם נוכחי','Season data · current sample')));
  setReport(teamHead(),teamTable(tr),g,'Sample only');return;
 }
 if(tab==='teams'){
  const ts=E.teams(g);teamSelect(g,()=>{const key=$('team').value,rows=E.teamRows(g,key),a=E.aggregate(rows),h=E.aggregate(rows.filter(x=>x.side==='home')),v=E.aggregate(rows.filter(x=>x.side==='away')),recent=E.aggregate(rows.slice(-5)),avg=E.aggregate(ts.flatMap(([k])=>E.teamRows(g,k)));
   const tr=teamTable([[t('סה״כ','Overall'),a],[t('בית','Home'),h],[t('חוץ','Away'),v],[t('5 אחרונים','Last 5'),recent],[t('ממוצע מדגם','Sample mean'),avg]]);
   $('detail').innerHTML=panel(title,grid([kpi('ORtg',fmt(a.ortg)),kpi('DRtg',fmt(a.drtg)),kpi('Net Rating',fmt(a.net)),kpi('Pace / 40',fmt(a.pace40))])+limited()+table(teamHead(),tr)+table(['Date','Opponent','PTS','Opp PTS','ORtg','DRtg','eFG%'],rows.map(r=>[r.g.day,r.g[r.side==='home'?'away':'home'],r.pts,r.opp,fmt(r.g.metrics[r.side].ortg),fmt(r.g.metrics[r.side].drtg),fmt(r.g.metrics[r.side].efg)]),t('מגמה לפי משחק','Game-by-game trend'))+notice(t('מפת זריקות, הרכבים, Play Types ו־Clutch דורשים נתוני אירועים מלאים ומאומתים; אינם מחושבים כאן.','Shot maps, lineups, play types and clutch require complete verified event data; not calculated here.')));
   setReport(teamHead(),tr,rows.map(r=>r.g),'Team aggregates; paired denominators');});return;
 }
 if(tab==='players'){
  const all=E.playerRows(g);view.innerHTML=panel(title,'<div class="controls"><label>'+t('חיפוש שחקן','Search player')+'<input id="playerfilter"></label><label>'+t('דקות מינימום','Minimum minutes')+'<input type="number" id="minminutes" min="0" value="0"></label><label>'+t('עמדה','Position')+'<select id="position"></select></label></div><div id="detail"></div>');
  options('position',[['',t('כולן','All')],...[...new Set(all.map(x=>x.position).filter(Boolean))].sort().map(x=>[x,x])]);
  const draw=()=>{const filter=$('playerfilter').value.toLowerCase(),m=Math.max(0,Number($('minminutes').value)||0),pos=$('position').value,rows=all.filter(p=>p.name.toLowerCase().includes(filter)&&p.minutes>=m&&(!pos||p.position===pos)).sort((a,b)=>b.minutes-a.minutes);
   const hr=['Player','Team','Position','GP','MIN','PTS','PTS/40','TS%','eFG%','USG%','USG n','AST%','AST n'];const rr=rows.map(p=>[p.name,p.team,p.position||'—',p.games,fmt(p.minutes),p.points,fmt(p.pts40),pct(p.ts),pct(p.efg),pct(p.usg),p.usgN,pct(p.ast),p.astN]);
   $('detail').innerHTML=limited()+table(hr,rr,t('מדדי שימוש ואסיסטים הם אומדני Box Score, עם גודל מדגם.','Usage and assist rates are box-score estimates with sample coverage.'))+notice(t('PER, On/Off ותרשימי זריקות חסומים עד לנתונים המתאימים.','PER, On/Off and shot charts are blocked pending the necessary inputs.'));
   setReport(hr,rr,g,'Player box-score estimates; no on/off inference');};['playerfilter','minminutes','position'].forEach(id=>$(id).oninput=draw);draw();return;
 }
 if(tab==='rankings'){
  const el=E.elo(g),rr=E.teams(g).map(([k,v])=>({name:v,rating:el.ratings.get(k),sos:el.sos.get(k),gp:el.counts.get(k),net:E.aggregate(E.teamRows(g,k)).net})).sort((a,b)=>b.rating-a.rating).map((x,i)=>[i+1,x.name,x.gp,fmt(x.rating,0),fmt(x.sos,0),fmt(x.net)]);
  const hr=['#',t('קבוצה','Team'),'GP','Elo','Opponent pre-game Elo','Net Rating'];view.innerHTML=panel(title,limited()+table(hr,rr)+notice(t('Elo בסיסי ודירוג חוזק יריבות מהמדגם בלבד; התחלה 1500, K=20, ללא יתרון בית מתוקנן.','Baseline Elo and opponent strength from sample only; initial 1500, K=20, no calibrated home advantage.')));
  setReport(hr,rr,g,'Current snapshot descriptive Elo; not a validated forecast');return;
 }
 if(tab==='scouting'){
  teamSelect(g,()=>{const key=$('team').value,rows=E.teamRows(g,key),a=E.aggregate(rows),avg=E.aggregate(E.teams(g).flatMap(([k])=>E.teamRows(g,k))),comp=[['eFG%',a.efg,avg.efg],['TOV%',a.tov,avg.tov],['ORB%',a.orb,avg.orb],['FTr',a.ftr,avg.ftr],['ORtg',a.ortg,avg.ortg],['DRtg',a.drtg,avg.drtg]];
   const rr=comp.map(([k,v,b])=>[k,fmt(v,k==='FTr'?3:1),fmt(b,k==='FTr'?3:1),fmt(Number.isFinite(v)&&Number.isFinite(b)?v-b:null,k==='FTr'?3:1)]);
   $('detail').innerHTML=panel(title,notice(t('דוח ראיות סטטיסטי בלבד: פערים אינם הוכחה לסיבה טקטית. AI גנרטיבי לא מחובר; אין המלצות מומצאות.','Evidence-only statistical report: gaps do not establish tactical causality. Generative AI is not connected; no fabricated recommendations.'))+table(['Metric','Team','Sample mean','Δ'],rr)+limited()+table(['Date','Opponent','Margin'],rows.slice(-5).map(x=>[x.g.day,x.g[x.side==='home'?'away':'home'],x.pts-x.opp])));
   setReport(['Metric','Team','Sample mean','Δ'],rr,rows.map(r=>r.g),'Deterministic evidence, no AI-generated tactical claims');});return;
 }
 if(tab==='prediction'){
  view.innerHTML=panel(title,'<div class="controls"><label>'+t('מארחת','Home')+'<select id="home"></select></label><label>'+t('אורחת','Away')+'<select id="away"></select></label><label>'+t('סימולציות','Simulations')+'<select id="iterations"><option>10000</option><option>25000</option><option>50000</option><option>100000</option></select></label><button id="run">'+t('חשב','Calculate')+'</button></div><div id="detail"></div>');
  const ts=E.teams(g);options('home',ts);options('away',ts,ts[1]?.[0]);
  const draw=()=>{report=null;$('reportTools').hidden=true;const h=$('home').value,a=$('away').value,p=E.forecast(strict,h,a,Number($('iterations').value));if(p.blocked){$('detail').innerHTML=notice(p.blocked==='sample'?t('אין מספיק גרסאות היסטוריות זמינות לפני החיתוך. נדרשים 5 לכל קבוצה; נמצאו ','Insufficient pre-cutoff history. Need 5 per team; found ')+p.homeN+' / '+p.awayN:t('יש לבחור שתי קבוצות שונות.','Select two different teams.'));return}
   const name=k=>ts.find(x=>x[0]===k)?.[1]||k,range=x=>x.map(v=>fmt(v)).join(' – '),pr=[['Home win',pc(p.p)],['Away win',pc(p.awayP)],['Fair odds home',fmt(p.odds[0],2)],['Fair odds away',fmt(p.odds[1],2)],['Home points',fmt(p.home.mean)],['Away points',fmt(p.away.mean)],['Margin',fmt(p.margin.mean)],['Total',fmt(p.total.mean)],['Margin 80%',range(p.margin.p80)],['Margin 95%',range(p.margin.p95)],['Total 80%',range(p.total.p80)],['Total 95%',range(p.total.p95)],['Elo baseline',pc(p.elo)],['MC split difference',pc(p.stability)],['MC vs exact',pc(p.mcError)],['Sample',p.homeN+' / '+p.awayN],['Simulations',p.n]];
   $('detail').innerHTML=grid([kpi(name(h),pc(p.p)),kpi(name(a),pc(p.awayP)),kpi(t('תוצאה צפויה','Expected score'),fmt(p.home.mean)+' : '+fmt(p.away.mean)),kpi(t('סך נקודות','Total points'),fmt(p.total.mean))])+'<div class="bar"><i style="width:'+p.p*100+'%"></i></div>'+table(['Metric','Value'],pr)+ '<h3>'+t('התפלגות הפרש נקודות','Margin distribution')+'</h3><div class="hist">'+p.hist.map(x=>'<div title="'+esc(pc(x.p))+'"><i style="height:'+Math.max(1,x.p*440)+'px"></i>'+x.bin+'</div>').join('')+'</div>'+notice(t('מודל ניסיוני — טווחי סימולציה, לא כיסוי חיזוי מכויל. רמת אי־ודאות גבוהה. תיקו מדומה מתחלק 50/50; ללא תיקון לביתיות, פציעות, מנוחה או נסיעות; יחסים תאורטיים בלבד.','Experimental model — simulation intervals, not calibrated coverage. High model uncertainty. Simulated ties split 50/50; no adjustment for home advantage, injuries, rest or travel. Theoretical odds only.'))+(p.stability>.025||p.mcError>.015?notice(t('אי־יציבות סימולציה: הגדל מספר דגימות.','Simulation instability: increase iterations.')):'');
   setReport(['Metric','Value'],pr,strict,'Experimental bootstrap, not calibrated; latest 15/team; sources also include Elo history');};
  $('run').onclick=draw;draw();return;
 }
 if(tab==='validation'){
  const v=E.validate(data.games,league,$('season').value,E.date($('cutoff').value)),models=[['50%',v.base],['Elo',v.elo],['Bootstrap',v.bootstrap]],rr=models.map(([k,m])=>[k,m.n,fmt(m.brier,4),fmt(m.logloss,4),pc(m.accuracy)]);
  const cal=models.flatMap(([k,m])=>(m.calibration||[]).map(b=>[k,b.n,pc(b.p),pc(b.actual)]));
  view.innerHTML=panel(title,grid([kpi(t('משחקים שנבדקו','Evaluated games'),v.n),kpi(t('משחקים במדגם','Games in sample'),v.available),kpi(t('סף מחקר ראשוני','Research threshold'),'100')])+notice(v.eligible?t('מדגם ראשוני בלבד; טרם נבדק כיול/מבחן עצמאי של מודל מתקדם.','Preliminary sample only; advanced-model calibration/untouched holdout not established.'):t('אין מספיק משחקים לבחירת מודל או לאימון ML. אין להציג את הערכים כביצועים מייצגים.','Insufficient games for model selection or ML training. These scores are not representative.'))+table(['Model','N','Brier','Log Loss','Accuracy'],rr)+table(['Target','MAE','RMSE'],[['Margin',fmt(v.margin?.mae),fmt(v.margin?.rmse)],['Total',fmt(v.total?.mae),fmt(v.total?.rmse)]])+table(['Model','N','Predicted','Observed'],cal,t('כיול לפי עשיריות הסתברות','Calibration by probability decile'))+notice(t('Walk-forward: כל גרסת נתונים חייבת להקדים את יום המשחק. תוצאות באותו יום לא נכנסות כמאפיינים. גרסאות שנערכו מאוחר אינן משוחזרות.','Walk-forward: each data version must predate target day. Same-day outcomes cannot enter features. Later-edited snapshots are not reconstructed.')));
  view.insertAdjacentHTML('beforeend',panel(t('מודלים מתקדמים','Advanced models'),notice(t('Logistic Regression, Bayesian Modeling, Gradient Boosting, XGBoost ו־Ensemble: לא אומנו ולא מופעלים. נדרשים נתוני אימון וכיול ומבחן חיצוני נפרד לכל ליגה.','Logistic regression, Bayesian modeling, gradient boosting, XGBoost and ensembles: not trained or enabled. Separate training, calibration and untouched tests are required for each league.'))));setReport(['Model','N','Brier','Log Loss','Accuracy'],rr,g,'Walk-forward current-version conservative cutoff; no untouched test certification');return;
 }
}
function quote(v){let s=String(v??'');if(/^[=+@\-\t\r]/.test(s)&&!/^[-+]?\d+(\.\d+)?$/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
function exportRows(){return [['CourtIQ',E.VERSION],['Created',new Date().toISOString()],['League',league],['Season',$('season').value],['Cutoff',$('cutoff').value],['Unique source games',new Set(report.games.map(x=>x.id)).size],['Limitations',report.note],['Source','Authorized existing CourtIQ club records'],[],report.head,...report.rows,[],['Game date','Game','Source URL'],...report.games.map(g=>[g.day,g.home+' – '+g.away,g.source])]}
function download(kind='csv'){
 if(!report)return;const rows=exportRows();const blob=kind==='xlsx'?new Blob([CourtIQIntelExport.workbook(rows)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}):new Blob(['\ufeff'+rows.map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='CourtIQ-'+league+'-'+tab+'.'+kind;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
async function load(){
 const n=++serial;loaded=false;report=null;$('reportTools').hidden=true;$('club').textContent='';data={games:[],rejected:{}};render();$('status').textContent=t('טוען נתונים…','Loading…');
 if(!window.CourtIQData?.isSignedIn()){ $('status').textContent=t('יש להתחבר ל־CourtIQ ולחזור למסך זה.','Sign in to CourtIQ and return here.');return}
 try{const {club,rows,revisionTimes}=await CourtIQData.intelligenceWorkspace();if(n!==serial)return;data=E.prepare(rows,revisionTimes);rawCount=rows.length;loaded=true;$('club').textContent=club.name;refreshControls();render()}catch(e){if(n===serial)$('status').textContent=t('טעינה נכשלה. בדוק הרשאות וחיבור ולאחר מכן רענן.','Load failed. Check access and connection, then refresh.')}
}
$('cutoff').value=today();$('lang').onclick=()=>{lang=lang==='he'?'en':'he';translate();refreshControls();render()};$('el').onclick=()=>{league='EuroLeague';refreshControls();render()};$('nba').onclick=()=>{league='NBA';refreshControls();render()};$('season').onchange=render;$('cutoff').onchange=render;$('reload').onclick=load;$('csv').onclick=()=>download('csv');$('xlsx').onclick=()=>download('xlsx');$('print').onclick=()=>{if(!report)return;const p=document.createElement('section');p.className='panel';p.innerHTML='<h2>Report provenance</h2>'+table(['Field','Value'],[['Version',E.VERSION],['Generated',new Date().toISOString()],['League',league],['Cutoff',$('cutoff').value],['Unique source games',new Set(report.games.map(x=>x.id)).size],['Limitations',report.note]])+table(['Date','Game','Source'],report.games.map(g=>[g.day,g.home+' – '+g.away,g.source]));$('view').append(p);window.print();p.remove()};
window.addEventListener('storage',e=>{if(!e.key||e.key==='courtiq_active_club_id'||e.key==='courtiq_supabase_session')location.reload()});
translate();refreshControls();load();
})();
