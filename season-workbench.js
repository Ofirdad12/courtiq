/* Stored-game season analysis. Rates pool raw counts; samples never mix demos. */
(function(root){
 'use strict';
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const numeric=v=>['number','string'].includes(typeof v)&&String(v).trim()!==''&&Number.isFinite(Number(v))&&Number(v)>=0?Number(v):null;
 const rate=(a,b)=>b>0?100*a/b:null;
 function dateValue(value){
  const s=String(value||'').trim();let match=s.match(/^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/),y,m,d;
  if(match){[,y,m,d]=match.map(Number);}else{match=s.match(/^(\d{1,2})[/.](\d{1,2})[/.](\d{4})$/);if(match)[,d,m,y]=match.map(Number);else{const words=s.match(/^([A-Za-z]+) (\d{1,2}),? (\d{4})$/),months=['january','february','march','april','may','june','july','august','september','october','november','december'];if(!words)return null;m=months.indexOf(words[1].toLowerCase())+1;d=Number(words[2]);y=Number(words[3]);if(!m)return null;}}
  const t=Date.UTC(y,m-1,d),check=new Date(t);return check.getUTCFullYear()===y&&check.getUTCMonth()===m-1&&check.getUTCDate()===d?t:null;
 }
 function season(g){if(g.season)return String(g.season);const t=dateValue(g.date);if(t==null)return 'Unknown season';const d=new Date(t),y=d.getUTCFullYear()-(d.getUTCMonth()<6?1:0);return y+'–'+String(y+1).slice(-2);}
 function sourceKey(g){try{const u=new URL(g.sourceUrl||g.source_url);u.hash='';for(const key of [...u.searchParams.keys()])if(key.startsWith('utm_'))u.searchParams.delete(key);u.searchParams.sort();return u.href.replace(/\/$/,'');}catch(_){return String(g._dbId||g.id||'');}}
 const norm=name=>String(name??'').normalize('NFC').replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,'').trim().replace(/\s+/g,' ').toLowerCase();
 const missing=v=>v==null||typeof v==='string'&&!v.trim()||Array.isArray(v)&&!v.length;
 function supplement(a,b){
  const out={...a};
  for(const [k,v] of Object.entries(b||{}))if(missing(out[k])&&!missing(v)&&!['__proto__','constructor','prototype'].includes(k))out[k]=v;
  return out;
 }
 function combine(a,b){
  const g=supplement(a,b);
  if(dateValue(a.date)==null&&dateValue(b.date)!=null)g.date=b.date;
  for(const field of ['raw','players']){
   if(!b[field])continue;
   g[field]=supplement(a[field],b[field]);
   for(const side of ['home','away']){
    const left=a[field]?.[side],right=b[field]?.[side];
    if(!left||!right)continue;
    if(field==='raw'){
     const merged=supplement(left,right);
     // Never combine two inconsistent box scores field by field.
     g.raw[side]=['points','two_pm','two_pa','three_pm','three_pa','ftm','fta','oreb','dreb','tov'].some(k=>!missing(left[k])&&!missing(right[k])&&Number(left[k])!==Number(right[k]))?left:merged;
    }
    else if(Array.isArray(left)&&Array.isArray(right)){
     // Keep one roster intact to avoid counting a translated name twice.
     const score=list=>list.reduce((n,p)=>n+Object.values(p||{}).filter(v=>!missing(v)).length,0);
     g.players[side]=score(right)>score(left)?right:left;
    }
   }
  }
  return g;
 }
 function prepare(entries,demo=false,links=new Map()){
  const names=new Map(),unique=new Map(),byResult=new Map(),variants=new Map();
  let excluded=0,duplicates=0,conflicts=0;
  function canonical(value){
   const id=norm(value),key=links.get(id)||id;
   if(!names.has(key))names.set(key,String(value).trim().replace(/\s+/g,' '));
   if(!variants.has(key))variants.set(key,new Set());
   variants.get(key).add(String(value));
   return names.get(key);
  }
  const records=entries.filter(([key,g])=>g?.home&&g.away&&(demo||key.startsWith('db_')&&g._dbId));
  excluded=entries.length-records.length;
  for(const [,g] of records)for(const value of [g.home,g.away])if(!links.has(norm(value)))canonical(value);
  for(const [key,original] of records){
   const g={...original,home:canonical(original.home),away:canonical(original.away)};
   if(g.home===g.away){conflicts++;continue;}
   const date=dateValue(g.date),hs=numeric(g.hs),as=numeric(g.as);
   const id=JSON.stringify([sourceKey(g)||key,g.home,g.away]);
   const result=date!=null&&hs!=null&&as!=null&&hs+as>0?JSON.stringify([date,g.home,g.away,hs,as]):null;
   const existing=unique.get(id)||(result&&byResult.get(result));
   if(existing){
    const old=existing.g;
    if((date!=null&&existing.date!=null&&date!==existing.date)||old.home!==g.home||old.away!==g.away||[ 'hs','as' ].some(k=>numeric(old[k])!=null&&numeric(g[k])!=null&&numeric(old[k])!==numeric(g[k]))){
     conflicts++;continue;
    }
    duplicates++;
    existing.g=combine(old,g);
    existing.date=dateValue(existing.g.date);
    existing.season=season(existing.g);
    unique.set(id,existing);
    if(result)byResult.set(result,existing);
   }else{
    const item={key,g,date,season:season(g)};
    unique.set(id,item);
    if(result)byResult.set(result,item);
   }
  }
  return {entries:[...new Set(unique.values())],excluded,duplicates,conflicts,demo,variants};
 }
 function select(data,filter={}){return data.entries.filter(e=>{const g=e.g,side=norm(g.home)===norm(filter.team)?'home':norm(g.away)===norm(filter.team)?'away':null;if(!side)return false;const opponent=g[side==='home'?'away':'home'];return (!filter.competition||g.comp===filter.competition)&&(!filter.season||e.season===filter.season)&&(!filter.venue||side===filter.venue)&&(!filter.opponent||opponent===filter.opponent)&&(!filter.from||(e.date!=null&&e.date>=dateValue(filter.from)))&&(!filter.to||(e.date!=null&&e.date<=dateValue(filter.to)));}).map(e=>({...e,side:norm(e.g.home)===norm(filter.team)?'home':'away'})).sort((a,b)=>a.date==null?(b.date==null?a.key.localeCompare(b.key):1):b.date==null?-1:a.date-b.date||a.key.localeCompare(b.key));}
 // Use the same possession estimates as the single-game view, without modifying games.
 function advanced(g,side,points,allowed){
  if(points==null||allowed==null)return null;
  const other=side==='home'?'away':'home';
  function box(s,score){
   let shots;
   try{shots=root.CourtIQDecisionLab.baseline(g,s).shots;}catch{return null;}
   const raw=g.raw?.[s],result={points:score,fgm:shots.two.made+shots.three.made,
    fga:shots.two.attempts+shots.three.attempts,fta:shots.ft.attempts};
   if(raw?.points!=null&&numeric(raw.points)!==score)return null;
   for(const [key,label] of [['oreb','Offensive Rebounds'],['dreb','Defensive Rebounds'],['tov','Turnovers']]){
    const matches=Array.isArray(g.stats)?g.stats.filter(r=>r?.[0]===label):[];
    const value=numeric(raw?raw[key]:matches.length===1?matches[0][s==='home'?1:2]:null);
    if(!Number.isInteger(value))return null;
    result[key]=value;
   }
   return result;
  }
  const team=box(side,points),opp=box(other,allowed);
  if(!team||!opp)return null;
  const base=Number(g.regulationMinutes)===48||/^nba$/i.test(g.provider||g._provider)?48:40;
  const periods=Array.isArray(g.quarters)?g.quarters.length:0;
  const model=root.CourtIQTeamPossessions?.calculate(team,opp,periods,base);
  return model?{...model,base,team,opp,hasTime:periods>=4}:null;
 }
 const teamLabels={wins:'Win %',poss:'Poss / game',oppPoss:'OppPoss / game',ortg:'ORtg',drtg:'DRtg',net:'Net Rating',pace:'Pace',orb:'ORB%',turnovers:'TOV / 100 Poss',oppEfg:'Opponent eFG%'};
 function teamMetrics(rows){
  const results=rows.filter(r=>r.margin!=null&&r.margin!==0);
  const valid=rows.filter(r=>r.advanced),timed=valid.filter(r=>r.advanced.hasTime);
  const sum=(list,f)=>list.reduce((total,r)=>total+f(r.advanced),0);
  const total=f=>sum(valid,f),p=total(a=>a.teamEstimate),q=total(a=>a.opponentEstimate);
  const off=rate(total(a=>a.team.points),p),def=rate(total(a=>a.opp.points),q);
  const metric=(value,n=valid.length)=>({value,n});
  const sameBase=new Set(timed.map(r=>r.advanced.base)).size===1;
  const oppShots=rows.filter(r=>r.oppShots);
  const oppSum=f=>oppShots.reduce((t,r)=>t+f(r.oppShots),0);
  return {
   wins:metric(rate(results.filter(r=>r.margin>0).length,results.length),results.length),
   poss:metric(valid.length?p/valid.length:null),oppPoss:metric(valid.length?q/valid.length:null),
   ortg:metric(off),drtg:metric(def),net:metric(off==null||def==null?null:off-def),
   pace:metric(sameBase?sum(timed,a=>a.gamePossessions)*timed[0].advanced.base/sum(timed,a=>a.gameMinutes):null,timed.length),
   orb:metric(rate(total(a=>a.team.oreb),total(a=>a.team.oreb+a.opp.dreb))),
   turnovers:metric(rate(total(a=>a.team.tov),p)),
   oppEfg:metric(rate(oppSum(s=>s.two.made+1.5*s.three.made),oppSum(s=>s.two.attempts+s.three.attempts)),oppShots.length)
  };
 }
 function minutesPlayed(value){
  const time=String(value??'').trim().match(/^(\d+):([0-5]\d)$/);
  return time?Number(time[1])+Number(time[2])/60:numeric(value);
 }
 function appearances(g,side){
  const rows=root.CourtIQPlayerScan?.analyze(g,side,0)?.rows||[];
  return rows.flatMap(p=>{
   const raw=g.players[side][p.index];
   if(raw.dnp===true||raw.played===false||/^(DNP|DND|inactive|did not play)/i.test(String(raw.status||raw.minutes||'').trim()))return [];
   const minutes=minutesPlayed(raw.minutes);
   const active=['points','two_pa','three_pa','fta','oreb','dreb','rebounds','reb','ast','tov','stl','blk','pf'].some(k=>numeric(raw[k])>0);
   if(!(minutes>0||active||raw.played===true))return [];
   return [{...raw,...p,minutes:minutes>0?minutes:null}];
  });
 }
 function statValue(r,key){
  if(key==='rebounds'&&missing(r?.rebounds)){
   const o=numeric(r?.oreb),d=numeric(r?.dreb);
   return numeric(r?.reb)??(o!=null&&d!=null?o+d:null);
  }
  return numeric(r?.[key]);
 }
 function rollup(list,key){
  let sum=0,n=0;
  for(const row of list){
   const value=statValue(row,key);
   if(value!=null){sum+=value;n++;}
  }
  return {sum,n,mean:n?sum/n:null};
 }
 function displayStat(list,key,average=true){
  const {sum,n,mean}=rollup(list,key);
  if(!n)return '—';
  const value=average?mean.toFixed(1):key==='minutes'?sum.toFixed(1):sum;
  return value+(n<list.length?' ('+n+'/'+list.length+')':'');
 }
 function shotLine(list,type){
  const made=rollup(list,type+'M'),attempts=rollup(list,type+'A');
  const pct=attempts.sum>0?(100*made.sum/attempts.sum).toFixed(1)+'%':'—';
  return [displayStat(list,type+'M'),displayStat(list,type+'A'),pct];
 }
 function consolidated(rows){
  const groups=new Map(),roster=new Map();
  for(const r of rows){
   const key=JSON.stringify([r.season,r.g.comp||'—']);
   if(!groups.has(key))groups.set(key,[]);
   groups.get(key).push(r);
   for(const p of appearances(r.g,r.side)){
    if(!roster.has(p.name))roster.set(p.name,[]);
    roster.get(p.name).push({...p,fgM:p.two_pm+p.three_pm,fgA:p.two_pa+p.three_pa,twoM:p.two_pm,twoA:p.two_pa,threeM:p.three_pm,threeA:p.three_pa,ftM:p.ftm,ftA:p.fta});
   }
  }
  const table=(headers,body)=>'<div class="playerScroll cqAverages" dir="ltr" tabindex="0"><table class="stats seasonGames"><thead><tr>'+headers.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+body.map(row=>'<tr>'+row.map(v=>'<td><bdi>'+esc(v)+'</bdi></td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  const splits=[...groups].map(([key,group])=>{
   const m=aggregate(group).metrics;
   return [...JSON.parse(key),group.length,...['points','allowed','margin','ortg','drtg','net','pace'].map(k=>format(m[k].value,k))];
  });
  const fields=['oreb','dreb','rebounds','ast','tov','stl','blk','pf'];
  const titles=['ORB','DRB','REB','AST','TOV','STL','BLK','PF'];
  const teams=[false,true].map(opponent=>{
   const list=rows.map(r=>{
    const side=opponent?(r.side==='home'?'away':'home'):r.side;
    const raw={...r.g.raw?.[side],points:opponent?r.allowed:r.points};
    const shots=opponent?r.oppShots:r.shots;
    const labels=['Offensive Rebounds','Defensive Rebounds','Rebounds','Assists','Turnovers','Steals','Blocks','Fouls'];
    fields.forEach((k,i)=>{
     if(missing(raw[k])&&Array.isArray(r.g.stats))raw[k]=r.g.stats.find(line=>line?.[0]===labels[i])?.[side==='home'?1:2];
    });
    for(const k of ['two','three','ft']){
     raw[k+'M']=shots?.[k].made;raw[k+'A']=shots?.[k].attempts;
    }
    if(shots){raw.fgM=raw.twoM+raw.threeM;raw.fgA=raw.twoA+raw.threeA;}
    return raw;
   });
   return [opponent?'יריבות':'קבוצה',list];
  });
  const basics=['points','rebounds','ast','tov','stl','blk','oreb','dreb','pf'];
  const short=['PTS','REB','AST','TOV','STL','BLK','ORB','DRB','PF'];
  const box=teams.map(([name,list])=>[name,list.length,...basics.map(k=>displayStat(list,k))]);
  const shooting=teams.map(([name,list])=>[name,...['fg','two','three','ft'].flatMap(k=>shotLine(list,k))]);
  const totals=teams.map(([name,list])=>[name,...['points','twoM','twoA','threeM','threeA','ftM','ftA',...fields].map(k=>displayStat(list,k,false))]);
  const ordered=[...roster].sort((a,b)=>rollup(b[1],'points').mean-rollup(a[1],'points').mean||a[0].localeCompare(b[0]));
  const players=ordered.map(([name,list])=>[name,list.length,...['minutes',...basics].map(k=>displayStat(list,k)),
   ...['fg','two','three','ft'].map(k=>shotLine(list,k)[2])]);
  const playerTotals=ordered.map(([name,list])=>[name,list.length,...['minutes',...basics].map(k=>displayStat(list,k,false))]);
  const fold=(label,body)=>'<details class="analysisAdvanced" style="margin:10px 0"><summary style="cursor:pointer;padding:8px 0">'+label+'</summary>'+body+'</details>';
  return '<h4>ממוצעים למשחק · קבוצה מול יריבות</h4>'+
   table(['צד','GP',...short],box)+
   '<h4>קליעה למשחק</h4>'+table(['צד','FGM','FGA','FG%','2PM','2PA','2P%','3PM','3PA','3P%','FTM','FTA','FT%'],shooting)+
   '<p class="metricNote">אחוזי הקליעה מחושבים מסך הקליעות והניסיונות. בסוגריים מוצג מספר המשחקים עם נתון זמין מתוך כלל המשחקים. מקף מציין שאין נתון לחישוב.</p>'+
   (players.length?'<h4>ממוצעים להופעה · סגל הקבוצה ('+players.length+')</h4>'+
    table(['שם','GP','MIN',...short,'FG%','2P%','3P%','FT%'],players)+
    '<p class="metricNote">הסגל ממוין לפי נקודות להופעה. נספרות שורות קליעה תקינות עם דקות, פעילות או סימון השתתפות. אם נרשמה פעילות ללא דקות חיוביות, ההופעה נספרת וממוצע הדקות מחושב בלעדיה.</p>':'')+
   fold('סכומים מצטברים · קבוצה וסגל',table(['צד','PTS','2PM','2PA','3PM','3PA','FTM','FTA',...titles],totals)+
    (playerTotals.length?table(['שם','GP','MIN',...short],playerTotals):''))+
   fold('ממוצעים לפי עונה ומפעל',table(['עונה','מפעל','GP','PPG','Opp PPG','+/−','ORtg','DRtg','Net','Pace'],splits));
 }
 function teamPanel(rows,c,size){
  const record=list=>list.filter(r=>r.margin>0).length+'–'+list.filter(r=>r.margin<0).length;
  const groups=new Map();
  for(const row of rows){
   const month=row.date==null?'ללא תאריך':new Date(row.date).toISOString().slice(0,7);
   if(!groups.has(month))groups.set(month,[]);
   groups.get(month).push(row);
  }
  const keys=['points','allowed','margin','ortg','drtg','net','pace','efg','oppEfg'];
  const cards=[['ניצחונות–הפסדים',record(rows)],['נקודות למשחק',format(c.all.metrics.points.value)],['ספיגה למשחק',format(c.all.metrics.allowed.value)],['הפרש למשחק',format(c.all.metrics.margin.value)],['Net Rating',format(c.all.metrics.net.value)],['משחקים עם יעילות',c.all.metrics.net.n+' / '+rows.length]];
  const delta=c.delta;
  const change=v=>(v>0?'+':'')+v.toFixed(1);
  return `<section dir="rtl" style="margin:16px 0">
   <style>
    .seasonWorkbench .cqAverages{overflow-x:auto;max-width:100%;margin:8px 0 16px}
    .seasonWorkbench .cqAverages table.stats{width:100%;min-width:max-content;font-variant-numeric:tabular-nums}
    .seasonWorkbench .cqAverages :is(td,th){padding:10px 12px;white-space:nowrap;text-align:center}
    .seasonWorkbench .cqAverages tr>:first-child{position:sticky;left:0;background:#11243b;color:#f2f8ff;z-index:1;text-align:start;font-weight:700;max-width:36vw;white-space:normal}
    .seasonWorkbench .cqAverages tbody tr:nth-child(even){background:rgba(128,158,210,.08)}
    .seasonWorkbench .cqAverages tbody tr:hover{background:rgba(102,228,205,.12)}
   </style>
   <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:10px">${cards.map(([k,v])=>`<div style="background:#11243b;color:#d2e1f2;border:1px solid #31506b;padding:13px;border-radius:12px">${k}<strong dir="ltr" style="display:block;font-size:24px;color:#66e4cd;text-align:right">${v}</strong></div>`).join('')}</div>
   ${delta.net==null?'':`<p>ב־${size} המשחקים האחרונים לעומת ${size} הקודמים, השינוי ב־Net Rating הוא <bdi dir="ltr">${change(delta.net)}</bdi> ל־100 פוזשנים. השינוי בהתקפה <bdi dir="ltr">${change(delta.ortg)}</bdi> ובספיגה <bdi dir="ltr">${change(delta.drtg)}</bdi>. ירידה בספיגה משקפת שיפור בהגנה.</p>`}
   ${consolidated(rows)}<details class="analysisAdvanced" style="margin:10px 0"><summary style="cursor:pointer;padding:8px 0">מגמה חודשית</summary><div class="playerScroll" dir="ltr"><table class="stats seasonGames"><thead><tr><th>חודש</th><th>GP</th><th>W–L</th>${keys.map(k=>'<th>'+labels[k]+'</th>').join('')}<th>GP · ORtg</th></tr></thead><tbody>
   ${[...groups].map(([month,list])=>{const m=aggregate(list).metrics;return `<tr><th>${month}</th><td>${list.length}</td><td>${record(list)}</td>${keys.map(k=>'<td>'+format(m[k].value,k)+'</td>').join('')}<td>${m.net.n}</td></tr>`;}).join('')}
   </tbody></table></div>
   </details><details class="analysisAdvanced"><summary>איך מחושבים המדדים?</summary><p class="metricNote">המאזן כולל רק תוצאות מוכרעות שנשמרו. היעילות מחושבת לפי סך הנקודות ל־100 פוזשנים משוערים של כל צד בנפרד. הקצב משותף לשתי הקבוצות ומותאם להארכות. הוא מוצג רק כשיש נתוני רבעים ובסיס זמן אחיד של 40 או 48 דקות. מקף מציין שאין מספיק נתונים.</p>
  </details></section>`;
 }
 function teamRows(entries){return entries.map(e=>{const {g,side}=e,points=numeric(side==='home'?g.hs:g.as),allowed=numeric(side==='home'?g.as:g.hs);let shots=null;try{shots=root.CourtIQDecisionLab?.baseline(g,side)?.shots||null;}catch(_){}let oppShots=null;try{oppShots=root.CourtIQDecisionLab.baseline(g,side==='home'?'away':'home').shots;}catch{}
  return {...e,points,allowed,oppShots,advanced:advanced(g,side,points,allowed),margin:points!=null&&allowed!=null?points-allowed:null,shots,minutes:null};});}
 function playerRows(entries,name){const rows=[];for(const e of entries){const p=appearances(e.g,e.side).find(p=>p.name===name);if(!p)continue;rows.push({...e,points:p.points,minutes:p.minutes,shots:{two:{made:p.two_pm,attempts:p.two_pa},three:{made:p.three_pm,attempts:p.three_pa},ft:{made:p.ftm,attempts:p.fta}}});}return rows;}
 function aggregate(rows){
  const avg=key=>{const values=rows.map(r=>r[key]).filter(v=>v!=null);return {value:values.length?values.reduce((a,b)=>a+b,0)/values.length:null,n:values.length};};
  const shooting=rows.filter(r=>r.shots),totals={two:{made:0,attempts:0},three:{made:0,attempts:0},ft:{made:0,attempts:0}};
  for(const r of shooting)for(const key of ['two','three','ft'])for(const field of ['made','attempts'])totals[key][field]+=r.shots[key][field];
  const fga=totals.two.attempts+totals.three.attempts,points=2*totals.two.made+3*totals.three.made+totals.ft.made,metric=value=>({value,n:shooting.length});
  return {games:rows.length,totals,fga,metrics:{...teamMetrics(rows),points:avg('points'),allowed:avg('allowed'),margin:avg('margin'),minutes:avg('minutes'),efg:metric(rate(totals.two.made+1.5*totals.three.made,fga)),ts:metric(rate(points,2*(fga+.44*totals.ft.attempts))),two:metric(rate(totals.two.made,totals.two.attempts)),three:metric(rate(totals.three.made,totals.three.attempts)),ft:metric(rate(totals.ft.made,totals.ft.attempts)),threeShare:metric(rate(totals.three.attempts,fga))}};
 }
 function compare(rows,window=5){
  if(![3,4,5,10].includes(window))throw new Error('Unsupported comparison window.');
  const dated=rows.filter(r=>r.date!=null),recent=dated.slice(-window),previous=dated.slice(-2*window,-window),ready=recent.length===window&&previous.length===window;
  const a=aggregate(recent),b=aggregate(previous),delta={};for(const key of Object.keys(a.metrics))delta[key]=ready&&a.metrics[key].n===window&&b.metrics[key].n===window&&a.metrics[key].value!=null&&b.metrics[key].value!=null?a.metrics[key].value-b.metrics[key].value:null;
  return {all:aggregate(rows),recent:a,previous:b,ready,delta,dated:dated.length,unknownDates:rows.length-dated.length};
 }
 const labels={...teamLabels,points:'Points / game',allowed:'Allowed / game',margin:'Margin / game',minutes:'Minutes / appearance',efg:'eFG%',ts:'TS%',two:'2P%',three:'3P%',ft:'FT%',threeShare:'3PA / FGA'};
 const format=(v,key)=>v==null?'—':v.toFixed(1)+(['wins','orb','oppEfg','efg','ts','two','three','ft','threeShare'].includes(key)?'%':'');
 function trendHtml(rows,key='points'){
  const dated=rows.filter(r=>r.date!=null),values=dated.map(r=>aggregate([r]).metrics[key].value),known=values.filter(v=>v!=null);if(!known.length)return '<p class="metricNote">No dated records with valid '+labels[key]+' inputs for a trend chart.</p>';
  const min=Math.min(0,...known),max=Math.max(1,...known),x=i=>50+660*i/Math.max(1,dated.length-1),y=v=>180-140*(v-min)/(max-min);
  return '<div class="seasonTrend"><svg viewBox="0 0 760 230" role="img" aria-label="'+esc(labels[key])+' by dated game; gaps mean missing inputs"><line x1="50" x2="710" y1="180" y2="180"/><line x1="50" x2="710" y1="40" y2="40"/><text x="40" y="184" text-anchor="end">'+min.toFixed(1)+'</text><text x="40" y="44" text-anchor="end">'+max.toFixed(1)+'</text>'+values.map((v,i)=>v==null?'':(i>0&&values[i-1]!=null?'<line class="seasonTrendLine" x1="'+x(i-1)+'" y1="'+y(values[i-1])+'" x2="'+x(i)+'" y2="'+y(v)+'"/>':'')+'<circle cx="'+x(i)+'" cy="'+y(v)+'" r="5"><title>'+esc(dated[i].g.date)+' · '+esc(dated[i].g[dated[i].side==='home'?'away':'home'])+' · '+format(v,key)+'</title></circle>').join('')+'<text x="50" y="212">'+esc(dated[0].g.date)+'</text><text x="710" y="212" text-anchor="end">'+esc(dated.at(-1).g.date)+'</text></svg><p class="metricNote">Chronological records are spaced equally, not by elapsed days. Missing inputs break the line; unknown dates are excluded. This shows individual games, not statistical significance.</p></div>';
 }
 function open(entries,{mode='team',demos=[],onGame}={}){
  const modal=root.document.createElement('div');modal.className='modal';modal.innerHTML='<div class="modalCard seasonWorkbench"><button type="button" class="modalX" aria-label="Close season analysis">×</button><small class="eyebrow">COURTIQ · SEASON ANALYSIS</small><h2>Season intelligence · ניתוח לאורך העונה</h2><a href="./predictions.html" target="_blank" rel="noopener" style="display:inline-block;background:#65ebc4;color:#081322;padding:9px 15px;border-radius:10px;font-weight:700;margin-bottom:12px">CourtIQ Predictions · תחזית משחק ↗</a><div class="seasonScope"></div><div class="seasonTabs"><button type="button" data-season-mode="team">Team trends · כל נתוני הקבוצה</button><button type="button" data-season-mode="player">Player profile · אישי</button></div><div class="seasonFilters"></div><div class="teamLinks"></div><div class="seasonResults" aria-live="polite"></div></div>';root.document.body.appendChild(modal);
  let storageKey=null,links=new Map();
  try{
   const club=root.CourtIQMultiClub?.activeClubId();
   if(club){storageKey='cq.team.names.v1.'+club;links=new Map(JSON.parse(root.localStorage.getItem(storageKey)||'[]'));}
  }catch{storageKey=null;}
  let workspaceId='', workspaces=[], workspaceStorage=null, workspaceError='';
  try{const club=root.CourtIQMultiClub?.activeClubId();if(club){workspaceStorage='cq.team.workspaces.v1.'+club;const saved=JSON.parse(root.localStorage.getItem(workspaceStorage)||'[]');if(Array.isArray(saved))workspaces=saved;}}catch{workspaceStorage=null;}
  function persist(next){try{if(!workspaceStorage)throw Error('No club storage');root.localStorage.setItem(workspaceStorage,JSON.stringify(next));workspaces=next;workspaceError='';return true;}catch{workspaceError='לא ניתן לשמור בדפדפן. יש לבחור מועדון פעיל ולבדוק הרשאות אחסון.';return false;}}
  let preview=false,filter={team:'',competition:'',season:'',venue:'',opponent:'',from:'',to:''},player='',trend='points',window=mode==='player'?4:5;
  const draw=()=>{
   const workspace=!preview&&workspaces.find(w=>w.id===workspaceId);
   const available=prepare(entries,false,links);
   const recordId=e=>JSON.stringify([sourceKey(e.g)||e.key,norm(e.g.home),norm(e.g.away)]);
   const eligible=available.entries.filter(({g})=>!g.isLive&&!/^(live|scheduled|in.progress|postponed|cancelled|halftime)$/i.test(g.status||g.gameStatus||'')&&(numeric(g.hs)>0||numeric(g.as)>0));
   const pool=workspace?eligible.filter(e=>workspace.games.includes(recordId(e))&&[e.g.home,e.g.away].some(n=>norm(n)===norm(workspace.team))):null;
   const data=workspace?{...available,entries:pool}:prepare(preview?demos:entries,preview,preview?new Map():links),teams=[...new Set(data.entries.flatMap(e=>[e.g.home,e.g.away]))].sort();if(!teams.includes(filter.team))filter.team=teams[0]||'';
   if(workspace)filter.team=workspace.team;
   const scope=modal.querySelector('.seasonScope');scope.innerHTML='<p class="seasonSource '+(preview?'preview':'')+'">'+(preview?'DEMONSTRATION PREVIEW · not official season history':'SAVED OFFICIAL GAMES ONLY')+' · '+data.entries.length+' unique games · '+data.duplicates+' duplicates consolidated · '+data.conflicts+' conflicts excluded</p>'+(demos.length?'<button type="button" class="importBtn seasonPreview">'+(preview?'RETURN TO OFFICIAL HISTORY':'OPEN DEMONSTRATION PREVIEW')+'</button>':'');scope.querySelector('.seasonPreview')?.addEventListener('click',()=>{preview=!preview;filter={team:'',competition:'',season:'',venue:'',opponent:'',from:'',to:''};player='';draw();});
   const panel=root.document.createElement('section');panel.dir='rtl';panel.style.margin='12px 0';
   if(!preview){
    const allTeams=[...new Set(eligible.flatMap(e=>[e.g.home,e.g.away]))].sort();
    const candidates=workspace?eligible.filter(e=>[e.g.home,e.g.away].some(n=>norm(n)===norm(workspace.team))&&!workspace.games.includes(recordId(e))):[];
    panel.innerHTML='<h3>ניהול קבוצות · Team Workspace</h3><p>ייבא משחק דרך מנגנון הייבוא הקיים, שמור אותו ואז הוסף אותו כאן. הרשימות נשמרות בדפדפן לפי מועדון.</p><select aria-label="בחירת תיק קבוצה" class="cqWorkspace"><option value="">כל המשחקים השמורים</option>'+workspaces.map(w=>'<option value="'+esc(w.id)+'"'+(w.id===workspaceId?' selected':'')+'>'+esc(w.name)+' · '+esc(w.year)+'</option>').join('')+'</select> <button type="button" class="importBtn cqNewWorkspace">פתיחת קבוצה</button><div class="cqCreate" hidden><label>שם תיק<input class="cqName"></label><label>שם קבוצה במקור<input class="cqTeam" list="cqWorkspaceTeams"><datalist id="cqWorkspaceTeams">'+allTeams.map(t=>'<option value="'+esc(t)+'"></option>').join('')+'</datalist></label><label>עונה<input class="cqYear" placeholder="2026–27"></label><button type="button" class="importBtn cqSaveWorkspace">שמירה</button></div>'+(workspace?'<p>'+pool.length+' משחקים זמינים מתוך '+workspace.games.length+' שנבחרו</p><select class="cqCandidate" aria-label="משחק להוספה"><option value="">בחירת משחק שמור</option>'+candidates.map((e,i)=>'<option value="'+i+'">'+esc(e.g.date)+' · '+esc(e.g.home)+' '+esc(e.g.hs)+'–'+esc(e.g.as)+' '+esc(e.g.away)+'</option>').join('')+'</select> <button type="button" class="importBtn cqAddGame">הוספת משחק</button><details><summary>ניהול משחקים בתיק</summary>'+workspace.games.map((id,i)=>{const e=pool.find(x=>recordId(x)===id);return '<p>'+esc(e?e.g.date+' · '+e.g.home+' – '+e.g.away:'משחק שאינו זמין כרגע')+' <button type="button" class="importBtn" data-cq-remove="'+i+'">הסרה מהתיק</button></p>';}).join('')+'</details>':'')+'<p role="status">'+esc(workspaceError)+'</p>';
    scope.appendChild(panel);
    panel.querySelector('.cqWorkspace').onchange=e=>{workspaceId=e.target.value;filter={team:'',competition:'',season:'',venue:'',opponent:'',from:'',to:''};draw();};
    panel.querySelector('.cqNewWorkspace').onclick=()=>{panel.querySelector('.cqCreate').hidden=false;};
    panel.querySelector('.cqSaveWorkspace').onclick=()=>{const name=panel.querySelector('.cqName').value.trim(),team=panel.querySelector('.cqTeam').value.trim(),year=panel.querySelector('.cqYear').value.trim();if(!name||!team||!year){panel.querySelector('[role=status]').textContent='יש למלא שם תיק, שם קבוצה ועונה.';return;}const w={id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2),name,team,year,games:[]};if(persist([...workspaces,w]))workspaceId=w.id;draw();};
    if(workspace){const update=games=>{persist(workspaces.map(w=>w.id===workspace.id?{...w,games}:w));draw();};panel.querySelector('.cqAddGame').onclick=()=>{const value=panel.querySelector('.cqCandidate').value;if(value!==''&&candidates[Number(value)])update([...new Set([...workspace.games,recordId(candidates[Number(value)])])]);};panel.querySelectorAll('[data-cq-remove]').forEach(b=>b.onclick=()=>update(workspace.games.filter((_,i)=>i!==Number(b.dataset.cqRemove))));}
   }
   const options=(values,current)=>'<option value="">All</option>'+values.map(v=>'<option value="'+esc(v)+'"'+(v===current?' selected':'')+'>'+esc(v)+'</option>').join('');
   if(workspace&&!teams.includes(workspace.team))teams.push(workspace.team);
   const teamEntries=data.entries.filter(e=>[e.g.home,e.g.away].includes(filter.team)),competitions=[...new Set(teamEntries.map(e=>e.g.comp||'').filter(Boolean))].sort(),seasons=[...new Set(teamEntries.map(e=>e.season))].sort(),opponents=[...new Set(teamEntries.map(e=>e.g.home===filter.team?e.g.away:e.g.home))].sort();
   for(const [key,values] of [['competition',competitions],['season',seasons],['opponent',opponents]])if(filter[key]&&!values.includes(filter[key]))filter[key]='';
   const controls=modal.querySelector('.teamLinks');
   controls.innerHTML='';
   if(mode==='team'&&filter.team&&!workspace){
    const id=norm(filter.team),variants=[...(data.variants.get(id)||[])];
    const reset=()=>{filter={team:filter.team,season:'',competition:'',venue:'',opponent:'',from:'',to:''};draw();};
    const linked=[...links].filter(([,target])=>target===id);
    const choices=teams.filter(t=>t!==filter.team&&!opponents.includes(t)&&![...links.values()].includes(norm(t)));
    controls.innerHTML='<div dir="rtl"><button class="importBtn allTeamData" type="button">כל נתוני הקבוצה</button><details class="analysisAdvanced"><summary>שמות הקבוצה · '+variants.length+'</summary><p>'+variants.map(esc).join(' · ')+'</p>'+
     (!preview?'<p>קישור שמות של אותה קבוצה בלבד. יש לבדוק מגדר וקבוצת גיל לפני קישור. '+(storageKey?'הקישור נשמר בדפדפן עבור המועדון.':'הקישור תקף לחלון הנוכחי.')+'</p><select aria-label="שם נוסף לקבוצה" class="teamAlias"><option value="">בחירת שם נוסף</option>'+choices.map(t=>'<option>'+esc(t)+'</option>').join('')+'</select> <button type="button" class="importBtn addAlias">קישור שם</button> '+linked.map(([key])=>'<button class="importBtn" type="button" data-unlink="'+esc(key)+'">ניתוק '+esc(key)+'</button>').join(''):'')+'</details></div>';
    controls.querySelector('.allTeamData').onclick=reset;
    function save(){
     try{if(storageKey)root.localStorage.setItem(storageKey,JSON.stringify([...links]));}catch{storageKey=null;}
     reset();
    }
    if(!preview){
     controls.querySelector('.addAlias').onclick=()=>{
      const name=controls.querySelector('.teamAlias').value;
      if(choices.includes(name)){links.set(norm(name),id);save();}
     };
     controls.querySelectorAll('[data-unlink]').forEach(btn=>btn.onclick=()=>{links.delete(btn.dataset.unlink);save();});
    }
   }
   const selected=select(data,filter).filter(({g})=>!g.isLive&&!/^(live|scheduled|in.progress|postponed|cancelled|halftime)$/i.test(g.status||g.gameStatus||'')&&(numeric(g.hs)>0||numeric(g.as)>0)),names=[...new Set(selected.flatMap(e=>appearances(e.g,e.side).map(p=>p.name)))].sort();if(!names.includes(player))player=names[0]||'';
   modal.querySelector('.seasonFilters').innerHTML='<label>Team<select data-filter="team"'+(workspace?' disabled':'')+'>'+teams.map(t=>'<option'+(t===filter.team?' selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label><label>Competition<select data-filter="competition">'+options(competitions,filter.competition)+'</select></label><label>Season<select data-filter="season">'+options(seasons,filter.season)+'</select></label><label>Venue<select data-filter="venue"><option value="">All</option><option value="home"'+(filter.venue==='home'?' selected':'')+'>Home</option><option value="away"'+(filter.venue==='away'?' selected':'')+'>Away</option></select></label><label>Opponent<select data-filter="opponent">'+options(opponents,filter.opponent)+'</select></label><label>Comparison window<select class="seasonWindow">'+[3,4,5,10].map(n=>'<option value="'+n+'"'+(window===n?' selected':'')+'>Last '+n+' vs previous '+n+'</option>').join('')+'</select></label>'+(mode==='player'?'<label>Player<select class="seasonPlayer">'+names.map(n=>'<option'+(n===player?' selected':'')+'>'+esc(n)+'</option>').join('')+'</select></label>':'')+'<label>From date<input type="date" class="seasonFrom" value="'+esc(filter.from)+'"></label><label>To date<input type="date" class="seasonTo" value="'+esc(filter.to)+'"></label><div class="seasonDateApply"><button type="button" class="importBtn seasonApplyDates">APPLY DATE RANGE</button><p class="seasonDateStatus" role="status"></p></div>';
   modal.querySelectorAll('[data-filter]').forEach(field=>field.onchange=()=>{if(field.dataset.filter==='team'){filter={team:'',season:'',competition:'',venue:'',opponent:'',from:'',to:''};}
   
   filter[field.dataset.filter]=field.value;draw();});modal.querySelector('.seasonWindow').onchange=e=>{window=Number(e.target.value);draw();};const playerField=modal.querySelector('.seasonPlayer');if(playerField)playerField.onchange=e=>{player=e.target.value;draw();};modal.querySelector('.seasonApplyDates').onclick=()=>{const from=modal.querySelector('.seasonFrom').value,to=modal.querySelector('.seasonTo').value,status=modal.querySelector('.seasonDateStatus');if((from&&dateValue(from)==null)||(to&&dateValue(to)==null)){status.textContent='Choose valid dates.';return;}if(from&&to&&dateValue(from)>dateValue(to)){status.textContent='From date must precede the end date.';return;}filter.from=from;filter.to=to;draw();};
   modal.querySelectorAll('[data-season-mode]').forEach(b=>{b.setAttribute('aria-pressed',String(mode===b.dataset.seasonMode));b.onclick=()=>{mode=b.dataset.seasonMode;trend='points';window=mode==='player'?4:5;draw();};});
   const rows=mode==='player'?playerRows(selected,player):teamRows(selected),c=compare(rows,window),keys=mode==='player'?['points','minutes','efg','ts','two','three','ft','threeShare']:['points','allowed','margin',...Object.keys(teamLabels),'efg','ts','two','three','ft','threeShare'];
   modal.querySelector('.seasonResults').innerHTML='<div class="seasonHeading"><h3><bdi>'+esc(mode==='player'?player||'No player rows':filter.team||'No saved teams')+'</bdi></h3><span>'+rows.length+' '+(mode==='player'?'recorded appearances':'filtered games')+' · '+c.dated+' with known dates</span></div>'+(mode==='team'&&rows.length?teamPanel(rows,c,window):'')+'<h4 dir="rtl">השוואה בין תקופות</h4><p class="seasonSample">'+(c.ready?'Two complete '+window+'-record windows available. Each metric also requires complete inputs in both windows.':'Need '+(2*window)+' dated records for a full comparison; available '+c.dated+'. No partial-window change is presented.')+' '+(c.unknownDates?c.unknownDates+' records with unknown dates excluded from recent/previous windows.':'')+'</p><div class="playerScroll"><table class="stats seasonMetrics"><thead><tr><th>Metric</th><th>All filtered</th><th>Last '+window+'</th><th>Previous '+window+'</th><th>Change</th><th>Valid inputs all / last / previous</th></tr></thead><tbody>'+keys.map(key=>'<tr><th>'+labels[key]+'</th><td>'+format(c.all.metrics[key].value,key)+'</td><td>'+format(c.recent.metrics[key].value,key)+'</td><td>'+format(c.previous.metrics[key].value,key)+'</td><td>'+(c.delta[key]==null?'—':(c.delta[key]>0?'+':'')+c.delta[key].toFixed(1)+(['wins','orb','oppEfg','efg','ts','two','three','ft','threeShare'].includes(key)?' pp':''))+'</td><td>'+c.all.metrics[key].n+'/'+rows.length+' · '+c.recent.metrics[key].n+'/'+c.recent.games+' · '+c.previous.metrics[key].n+'/'+c.previous.games+'</td></tr>').join('')+'</tbody></table></div><details class="analysisAdvanced"><summary>Raw totals & calculation method</summary><p>All filtered shooting totals: 2P '+c.all.totals.two.made+'/'+c.all.totals.two.attempts+' · 3P '+c.all.totals.three.made+'/'+c.all.totals.three.attempts+' · FT '+c.all.totals.ft.made+'/'+c.all.totals.ft.attempts+'.</p><p>Rates pool raw makes and attempts, rather than averaging game percentages. eFG = 100 × (2PM + 1.5 × 3PM) / FGA; TS = 100 × PTS / [2 × (FGA + 0.44 × FTA)]. Missing inputs and zero denominators stay —. Team shooting records must reconcile with the score; player shooting records must reconcile with player points.</p><p>Season labels use the source season when supplied; otherwise July–June date grouping. Player identity here is team + recorded name; spelling changes are not silently merged. Only appearances with minutes, participation or recorded activity are included. Context filters change the sample and do not establish causation.</p></details><h4>משחקים שנכללו בחישוב</h4>'+(rows.length?'<div class="playerScroll"><table class="stats seasonGames"><thead><tr><th>Date</th><th>Opponent</th><th>Venue</th><th>PTS</th><th>FGA</th><th>Source record</th></tr></thead><tbody>'+[...rows].reverse().map(r=>'<tr><td>'+esc(r.g.date||'Unknown')+'</td><td><bdi>'+esc(r.g[r.side==='home'?'away':'home'])+'</bdi></td><td>'+r.side+'</td><td>'+(r.points??'—')+'</td><td>'+(r.shots?r.shots.two.attempts+r.shots.three.attempts:'—')+'</td><td><button type="button" class="importBtn seasonOpenGame" data-key="'+esc(r.key)+'">OPEN GAME</button></td></tr>').join('')+'</tbody></table></div>':'<div class="productEmpty"><b>No records match this scope</b><span>Import official games or broaden the filters. Demo previews are explicitly separate.</span></div>')+'<p class="metricNote">Only the games stored in this workspace are covered. Schedule completeness and statistical significance are not inferred.</p>';
   const chart=root.document.createElement('section');chart.className='seasonTrendPanel';chart.innerHTML='<div class="sectionhead"><h4>Game-by-game profile · מגמה לאורך משחקים</h4><label>Metric<select class="seasonTrendMetric">'+(mode==='team'?keys:['points','efg','ts']).map(key=>'<option value="'+key+'"'+(key===trend?' selected':'')+'>'+labels[key]+'</option>').join('')+'</select></label></div><div class="seasonTrendOutput">'+trendHtml(rows,trend)+'</div>';const output=modal.querySelector('.seasonResults');if(mode==='team')output.querySelector('h4[dir="rtl"]').before(chart);else output.appendChild(chart);chart.querySelector('select').onchange=e=>{trend=e.target.value;chart.querySelector('.seasonTrendOutput').innerHTML=trendHtml(rows,trend);};
   if(mode==='team'&&!preview&&rows.length){
    const exportBtn=root.document.createElement('button');exportBtn.type='button';exportBtn.className='importBtn';exportBtn.textContent='EXPORT TEAM PDF';
    output.prepend(exportBtn);
    exportBtn.onclick=()=>{
     const w=root.open('','_blank');if(!w){root.alert('Allow pop-ups to export the PDF.');return;}
     const table=(heads,body)=>'<table><thead><tr>'+heads.map(v=>'<th>'+esc(v)+'</th>').join('')+'</tr></thead><tbody>'+body.map(r=>'<tr>'+r.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
     const roster=new Map();
     for(const r of rows)for(const p of appearances(r.g,r.side)){if(!roster.has(p.name))roster.set(p.name,[]);roster.get(p.name).push(p);}
     const fields=['minutes','points','rebounds','ast','tov','stl','blk','oreb','dreb','pf'];
     const headers=['MIN','PTS','REB','AST','TOV','STL','BLK','ORB','DRB','PF'];
     const players=[...roster].sort((a,b)=>(rollup(b[1],'points').mean??-1)-(rollup(a[1],'points').mean??-1));
     const playerTable=average=>table(['Player','GP',...headers],players.map(([name,list])=>[name,list.length,...fields.map(k=>displayStat(list,k,average))]));
     const basic=[false,true].map(opp=>{const list=rows.map(r=>{const side=opp?(r.side==='home'?'away':'home'):r.side;const raw={...r.g.raw?.[side],points:opp?r.allowed:r.points};const labels={rebounds:'Rebounds',ast:'Assists',tov:'Turnovers',stl:'Steals',blk:'Blocks',oreb:'Offensive Rebounds',dreb:'Defensive Rebounds',pf:'Fouls'};for(const [k,label] of Object.entries(labels))if(missing(raw[k]))raw[k]=r.g.stats?.find?.(v=>v[0]===label)?.[side==='home'?1:2];return raw;});return [opp?'Opponents':'Team',...fields.slice(1).map(k=>displayStat(list,k))];});
     const title='CourtIQ | Team Season Report';
     const scopeText=[workspace?.name,filter.team,workspace?.year,filter.season,filter.competition,filter.venue,filter.opponent,filter.from,filter.to].filter(Boolean).join(' · ');
     const body='<header><strong>COURTIQ</strong><span>BASKETBALL INTELLIGENCE</span></header><h1>Team Season Report</h1><p>'+esc(scopeText)+'</p><h2>'+rows.length+' selected games · '+rows.filter(r=>r.margin>0).length+' W / '+rows.filter(r=>r.margin<0).length+' L</h2><h2>Team vs opponents · per game</h2>'+table(['Side',...headers.slice(1)],basic)+'<h2>Advanced metrics & period comparison</h2>'+table(['Metric','All','Last '+window,'Previous '+window,'Change','Valid games'],keys.map(k=>[labels[k],format(c.all.metrics[k].value,k),format(c.recent.metrics[k].value,k),format(c.previous.metrics[k].value,k),c.delta[k]==null?'—':c.delta[k].toFixed(1),c.all.metrics[k].n+'/'+rows.length]))+'<p>Changes require complete dated comparison windows. Missing values are not treated as zero.</p><h2>Player averages per appearance</h2>'+playerTable(true)+'<h2>Player cumulative totals</h2>'+playerTable(false)+'<h2>Game log</h2>'+table(['Date','Opponent','Venue','PTS','Allowed','Margin','ORtg','DRtg','Pace'],rows.map(r=>{const m=aggregate([r]).metrics;return [r.g.date,r.g[r.side==='home'?'away':'home'],r.side,r.points??'—',r.allowed??'—',r.margin??'—',...['ortg','drtg','pace'].map(k=>format(m[k].value,k))];}))+'<h2>Trends · Points</h2>'+trendHtml(rows,'points')+'<h2>Trends · Net Rating</h2>'+trendHtml(rows,'net')+'<p>Source: selected saved official games. Rates use pooled inputs. Parentheses show available observations. No missing games are estimated.</p>';
     w.document.write('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>'+title+'</title><style>@page{size:A4 landscape;margin:12mm}body{font:11px Arial,sans-serif;color:#17283b}header{border-bottom:3px solid #087f75;padding:12px 0;display:flex;justify-content:space-between}header strong{font-size:24px}h1{font-size:25px}h2{font-size:15px;color:#087f75;break-after:avoid}table{width:100%;border-collapse:collapse;margin:8px 0 16px}thead{display:table-header-group}th,td{padding:5px;border-bottom:1px solid #d5dce4;text-align:left}th{background:#e9f1f4}tr{break-inside:avoid}svg{width:100%;max-height:180px}svg line{stroke:#64748b}svg .seasonTrendLine{stroke:#087f75;stroke-width:2}svg circle{fill:#087f75}svg text{font-size:11px}p{line-height:1.4}</style></head><body>'+body+'</body></html>');w.document.close();w.focus();w.setTimeout(()=>w.print(),300);
    };
   }
   if(mode==='player'&&!preview&&rows.length){
    const b=root.document.createElement('button');b.type='button';b.className='importBtn';b.textContent='EXPORT PLAYER PDF';output.prepend(b);
    b.onclick=()=>{
     const w=root.open('','_blank');if(!w){root.alert('Allow pop-ups to export PDF.');return;}
     const table=(heads,body)=>'<table><thead><tr>'+heads.map(v=>'<th>'+esc(v)+'</th>').join('')+'</tr></thead><tbody>'+body.map(r=>'<tr>'+r.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
     const fields=['minutes','points','rebounds','ast','tov','stl','blk','oreb','dreb','pf','two_pm','two_pa','three_pm','three_pa','ftm','fta'],heads=['MIN','PTS','REB','AST','TOV','STL','BLK','ORB','DRB','PF','2PM','2PA','3PM','3PA','FTM','FTA'];
     const records=rows.map(r=>({r,p:appearances(r.g,r.side).find(p=>p.name===player)})).filter(x=>x.p),list=records.map(x=>x.p);
     const scope=[filter.team,filter.season,filter.competition,filter.venue,filter.opponent,filter.from,filter.to].filter(Boolean).join(' · ');
     const body='<h1>COURTIQ · Player Season Report</h1><h2>'+esc(player)+'</h2><p>'+esc(scope)+' · '+rows.length+' appearances</p><h2>Box score averages and totals</h2>'+table(['Scope',...heads],[['Average',...fields.map(k=>displayStat(list,k))],['Total',...fields.map(k=>displayStat(list,k,false))]])+'<h2>Efficiency and period comparison</h2>'+table(['Metric','All','Last '+window,'Previous '+window,'Change','Valid games'],keys.map(k=>[labels[k],format(c.all.metrics[k].value,k),format(c.recent.metrics[k].value,k),format(c.previous.metrics[k].value,k),c.delta[k]==null?'—':c.delta[k].toFixed(1),c.all.metrics[k].n+'/'+rows.length]))+'<h2>Game log</h2>'+table(['Date','Opponent',...heads],records.map(({r,p})=>[r.g.date,r.g[r.side==='home'?'away':'home'],...fields.map(k=>displayStat([p],k,false))]))+['points','minutes','efg','ts'].map(k=>'<h2>Trend · '+esc(labels[k])+'</h2>'+trendHtml(rows,k)).join('')+'<p>Selected saved official games only. Rates use pooled inputs. Missing values are not zero. DNP excluded.</p>';
     w.document.write('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>CourtIQ Player Report</title><style>@page{size:A4 landscape;margin:12mm}body{font:10px Arial,sans-serif;color:#17283b}h1{border-bottom:3px solid #087f75;padding-bottom:10px}h2{color:#087f75;break-after:avoid}table{width:100%;border-collapse:collapse;margin-bottom:16px}thead{display:table-header-group}th,td{padding:4px;border-bottom:1px solid #d5dce4;text-align:left}th{background:#e9f1f4}tr{break-inside:avoid}svg{width:100%;max-height:180px}svg line{stroke:#64748b}svg .seasonTrendLine{stroke:#087f75;stroke-width:2}svg circle{fill:#087f75}svg text{font-size:11px}</style></head><body>'+body+'</body></html>');w.document.close();w.focus();w.setTimeout(()=>w.print(),300);
    };
   }
   modal.querySelectorAll('.seasonOpenGame').forEach(b=>b.onclick=()=>{onGame?.(b.dataset.key);modal.remove();});
  };
  modal.querySelector('.modalX').onclick=()=>modal.remove();modal.onclick=e=>{if(e.target===modal)modal.remove();};draw();return {modal,draw};
 }
 const api={dateValue,season,prepare,select,teamRows,playerRows,aggregate,compare,trendHtml,open};root.CourtIQSeasonWorkbench=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
