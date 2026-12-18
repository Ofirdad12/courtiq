const games={
g1:{
id:"001",comp:"Athena Winner Cup",date:"September 17, 2026",home:"Hapoel Lev Jerusalem",away:"Maccabi Karmiel",hs:90,as:66,
sourceUrl:"https://ibasketball.co.il/match/x99002-1/",sourceLabel:"IBBA OFFICIAL BOX SCORE · DATA CONFIRMED",
raw:{home:{points:90,two_pm:26,two_pa:44,three_pm:9,three_pa:26,ftm:11,fta:13,oreb:7,dreb:23,tov:10,ast:30},away:{points:66,two_pm:14,two_pa:32,three_pm:11,three_pa:26,ftm:5,fta:9,oreb:11,dreb:27,tov:29,ast:20}},
quarters:[[24,11],[27,17],[31,11],[8,27]],
metrics:[],
findings:[["Turnover Dominance","29 opponent turnovers<br>20 steals<br>41 points off turnovers","+19 turnover differential"],["Interior Efficiency","59.1% on 2PT (26/44)<br>46 paint points","Controlled the game inside"],["Ball Movement","30 assists<br>10 turnovers<br>3.00 AST/TO","Excellent possession control"],["Bench Impact","51–18 bench scoring<br>65.1% TS (bench)","Superior depth and efficiency"],["Transition Game","24 fast-break points<br>41 points off turnovers","Defense created offense"]],
stats:[],
factors:[],
leaders:[["Joy Osigwe","20","69.8%"],["Hadar Mor Yosef","14","87.5%"],["Emili Giat","12","56.4%"]],
awayLeaders:[["Shoval Kamisa","22","76.8%"],["Shiran Gozlan","13","46.8%"],["Annette Snow","8","44.4%"]],
videos:["Review Karmiel's 29 turnovers","Analyze transition possessions","Examine 2PT efficiency (59.1%)","Classify Karmiel turnover types","Separate meaningful lineups from late-game effects"],
ask:"Jerusalem's strongest confirmed advantage was possession control: 29 Karmiel turnovers, 20 steals and 41 points off turnovers. Tactical causation still requires video verification."
},
g2:{
id:"002",comp:"Social Super Cup",date:"New game",home:"Maccabi Tel Aviv",away:"Hapoel Tel Aviv",hs:101,as:83,
quarters:[[28,26],[26,16],[25,14],[22,27]],
metrics:[["Offensive Rating","131.24","107.85"],["eFG%","55.6%","59.0%"],["TOV%","8.9%","22.4%"],["ORB%","28.9%","26.5%"],["AST/TO","2.86","1.06"]],
findings:[["Possession Control","7 turnovers vs 17<br>25 points off turnovers","Protected +10 possessions"],["Free-Throw Pressure","21/24 FT (87.5%)<br>+10 FT makes","Created a scoring edge at the line"],["Decisive Q2–Q3","Maccabi won Q2–Q3 51–30<br>+23 entering Q4","Game control built before Q4"],["Bench Production","45 bench points<br>66.4% TS","Elite shot conversion"],["Late-clock PnR","23 points in supplied scoring clips<br>18 at ≤12 seconds","Tactical scoring sample"]],
stats:[["Points",101,83],["FG","35/72","30/61"],["2P","25/45","18/31"],["3P","10/27","12/30"],["FT","21/24","11/15"],["Assists",20,18],["Turnovers",7,17],["Offensive Rebounds",11,9],["Points off TO",25,15],["Second Chance",8,16]],
factors:[["eFG%",55.6,59.0],["TOV%",8.9,22.4],["ORB%",28.9,26.5],["FTr",33.3,24.6]],
leaders:[["Roman Sorkin","16","PTS"],["Jaylen Hoard","8","REB"],["Yam Madar","7","AST"]],
awayLeaders:[["Vasilije Micic","17","PTS"],["Dan Oturu","8","REB"],["Vasilije Micic","10","AST"]],
videos:["Review the 7–17 turnover gap","Audit Hapoel's 16 second-chance points","Review all PnR outcomes, not scoring clips only","Study late-clock PnR decisions","Verify coverage frequency with full-game video"],
ask:"Maccabi separated through possession control rather than superior raw shooting: only 7 turnovers versus Hapoel's 17, 25 points off turnovers, and a 10-point free-throw scoring advantage.",
pnr:true
}};
const officialDemoRows={
  home:[
    ["אמילי גיאת",1,"26:03",12,"3-5","0-3","6-6",1,0,4,1,7,0,33],["פייתון וויליאמס",1,"21:21",10,"5-7","0-1","0-0",4,0,0,1,1,0,17],
    ["ירדן דנן",1,"21:02",6,"3-5","0-4","0-0",4,0,1,2,5,0,31],["נוגה הרן",1,"20:20",8,"4-7","0-0","0-0",3,3,3,1,5,1,32],
    ["דומוניק דייויס",1,"18:31",3,"1-1","0-0","1-2",3,2,2,3,2,0,9],["ג'וי אוסיגוואי",0,"22:77",20,"6-10","2-3","2-3",3,1,4,1,2,0,20],
    ["הדר מור יוסף",0,"19:80",14,"1-1","4-7","0-0",2,0,4,1,3,1,29],["אלה במנולקר",0,"18:34",8,"3-4","0-3","2-2",0,1,0,0,2,0,-10],
    ["מירנא אל סאיח",0,"15:02",6,"0-2","2-3","0-0",0,0,1,0,2,0,-3],["ליזה ברקני",0,"09:54",3,"0-1","1-2","0-0",1,0,1,0,1,0,-20],
    ["נטע מישר",0,"07:70",0,"0-1","0-0","0-0",0,0,0,0,0,0,-18],["תמר גרינבוים",0,"00:00",0,"0-0","0-0","0-0",0,0,0,0,0,0,0]
  ],
  away:[
    ["שובל כמיסה",1,"29:45",22,"3-7","5-6","1-3",2,3,3,3,3,0,-31],["נינה בוגיצביץ",1,"29:26",6,"2-2","0-1","2-2",3,0,1,2,2,1,-12],
    ["בריה שאנטי הולמס",1,"27:13",7,"2-5","1-2","0-0",7,2,0,2,0,0,-13],["שירן גוזלן",1,"25:04",13,"4-9","1-4","2-2",3,1,0,6,6,0,-9],
    ["סופיה גומז",1,"21:02",0,"0-1","0-4","0-0",1,0,0,4,3,0,-31],["נויה אלטמן",0,"18:57",2,"1-5","0-0","0-0",1,1,0,3,1,0,-34],
    ["אנט סנואו",0,"18:22",8,"1-2","2-7","0-0",0,2,0,2,0,0,11],["מריה בליץ",0,"18:14",5,"1-1","1-1","0-2",4,0,1,1,4,0,3],
    ["דוניא חדיד",0,"09:02",3,"0-0","1-1","0-0",0,0,0,3,1,0,-6],["אריאל הירן",0,"02:00",0,"0-0","0-0","0-0",0,0,0,0,0,0,2],
    ["שהד עבוד",0,"00:00",0,"0-0","0-0","0-0",0,0,0,0,0,0,0]
  ]
};
function hydrateOfficialDemoGame(game,rows){
  const pct=(a,b)=>b?Math.round(a/b*1000)/10:0, r1=n=>Math.round(n*10)/10, r2=n=>Math.round(n*100)/100;
  const madeAttempted=value=>String(value).split("-").map(Number);
  // IBBA exports minutes as decimal hundredths separated by a colon (22:77 = 22.77).
  const ibbaMinutes=value=>{const [whole,fraction]=String(value).split(":").map(Number);return r1(whole+(fraction||0)/100);};
  const parse=row=>{const [name,starter,minutes,points,two,three,ft,dreb,oreb,steals,tov,ast,blocks,plus_minus]=row;
    const [two_pm,two_pa]=madeAttempted(two),[three_pm,three_pa]=madeAttempted(three),[ftm,fta]=madeAttempted(ft);
    return {name,starter:Boolean(starter),minutes:ibbaMinutes(minutes),points,two_pm,two_pa,three_pm,three_pa,ftm,fta,dreb,oreb,steals,tov,ast,blocks,plus_minus};};
  const calcTeam=(team,opp)=>{const fgm=team.two_pm+team.three_pm,fga=team.two_pa+team.three_pa,oppFga=opp.two_pa+opp.three_pa;
    const possessions=fga+.44*team.fta-team.oreb+team.tov,oppPossessions=oppFga+.44*opp.fta-opp.oreb+opp.tov;
    const pace=r1((possessions+oppPossessions)/2),ortg=r1(team.points/possessions*100),drtg=r1(opp.points/oppPossessions*100),trb=team.oreb+team.dreb,oppTrb=opp.oreb+opp.dreb;
    return {possessions:r1(possessions),pace,ortg,drtg,net_rating:r1(ortg-drtg),fg_pct:pct(fgm,fga),two_pct:pct(team.two_pm,team.two_pa),three_pct:pct(team.three_pm,team.three_pa),ft_pct:pct(team.ftm,team.fta),efg:pct(fgm+.5*team.three_pm,fga),ts:pct(team.points,2*(fga+.44*team.fta)),pps:r2(team.points/fga),three_pa_rate:pct(team.three_pa,fga),tov:pct(team.tov,fga+.44*team.fta+team.tov),orb:pct(team.oreb,team.oreb+opp.dreb),drb:pct(team.dreb,team.dreb+opp.oreb),trb:pct(trb,trb+oppTrb),ftr:pct(team.fta,fga),ast_to:r2(team.ast/team.tov),assisted_fg_pct:pct(team.ast,fgm),margin:team.points-opp.points};};
  const advancedPlayer=(player,team,opp)=>{const fgm=player.two_pm+player.three_pm,fga=player.two_pa+player.three_pa,missed=fga-fgm+player.fta-player.ftm;
    const playEnds=fga+.44*player.fta+player.tov,teamPoss=team.two_pa+team.three_pa+.44*team.fta-team.oreb+team.tov,per40=value=>player.minutes?r1(value*40/player.minutes):0;
    return {...player,fgm,fga,rebounds:player.oreb+player.dreb,fg_pct:pct(fgm,fga),two_pct:pct(player.two_pm,player.two_pa),three_pct:pct(player.three_pm,player.three_pa),ft_pct:pct(player.ftm,player.fta),efg:pct(fgm+.5*player.three_pm,fga),ts:pct(player.points,2*(fga+.44*player.fta)),pps:fga?r2(player.points/fga):0,three_pa_rate:pct(player.three_pa,fga),ast_to:player.tov?r2(player.ast/player.tov):(player.ast?"∞":0),points_per_40:per40(player.points),rebounds_per_40:per40(player.oreb+player.dreb),assists_per_40:per40(player.ast),play_end_share:pct(playEnds,teamPoss),oreb_pct:player.minutes?pct(player.oreb*40,player.minutes*(team.oreb+opp.dreb)):0,dreb_pct:player.minutes?pct(player.dreb*40,player.minutes*(team.dreb+opp.oreb)):0,box_impact_per_40:per40(player.points+player.oreb+player.dreb+player.ast+player.steals+player.blocks-missed-player.tov)};};
  const aggregate=players=>{const keys=["minutes","points","two_pm","two_pa","three_pm","three_pa","ftm","fta","oreb","dreb","tov","ast","steals","blocks"],out={};
    keys.forEach(key=>out[key]=r1(players.reduce((sum,p)=>sum+Number(p[key]||0),0)));const fga=out.two_pa+out.three_pa,fgm=out.two_pm+out.three_pm;
    return {...out,efg:pct(fgm+.5*out.three_pm,fga),ts:pct(out.points,2*(fga+.44*out.fta)),ast_to:out.tov?r2(out.ast/out.tov):(out.ast?"∞":0)};};
  const home=game.raw.home,away=game.raw.away,hm=calcTeam(home,away),am=calcTeam(away,home);
  game.calculated={home:{...hm,bench_share:pct(51,home.points)},away:{...am,bench_share:pct(18,away.points)}};
  game.players={home:rows.home.map(parse).map(p=>advancedPlayer(p,home,away)),away:rows.away.map(parse).map(p=>advancedPlayer(p,away,home))};
  game.splits={home:{starters:aggregate(game.players.home.filter(p=>p.starter)),bench:aggregate(game.players.home.filter(p=>!p.starter))},away:{starters:aggregate(game.players.away.filter(p=>p.starter)),bench:aggregate(game.players.away.filter(p=>!p.starter))}};
  game.metrics=[["Offensive Rating",hm.ortg.toFixed(1),am.ortg.toFixed(1)],["Defensive Rating",hm.drtg.toFixed(1),am.drtg.toFixed(1)],["Net Rating",hm.net_rating.toFixed(1),am.net_rating.toFixed(1)],["eFG%",hm.efg+"%",am.efg+"%"],["Pace",hm.pace.toFixed(1),am.pace.toFixed(1)]];
  game.factors=[["eFG%",hm.efg,am.efg],["TOV%",hm.tov,am.tov],["ORB%",hm.orb,am.orb],["FTr",hm.ftr,am.ftr]];
  game.stats=[["Points",90,66],["Point Margin",hm.margin,am.margin],["Possessions",hm.possessions,am.possessions],["Pace",hm.pace,am.pace],["ORtg",hm.ortg,am.ortg],["DRtg",hm.drtg,am.drtg],["Net Rating",hm.net_rating,am.net_rating],["FG","35/70","25/58"],["FG%",hm.fg_pct+"%",am.fg_pct+"%"],["2P","26/44","14/32"],["2P%",hm.two_pct+"%",am.two_pct+"%"],["3P","9/26","11/26"],["3P%",hm.three_pct+"%",am.three_pct+"%"],["FT","11/13","5/9"],["FT%",hm.ft_pct+"%",am.ft_pct+"%"],["eFG%",hm.efg+"%",am.efg+"%"],["TS%",hm.ts+"%",am.ts+"%"],["PPS",hm.pps,am.pps],["3PA Rate",hm.three_pa_rate+"%",am.three_pa_rate+"%"],["TOV%",hm.tov+"%",am.tov+"%"],["FTr",hm.ftr+"%",am.ftr+"%"],["Assists",30,20],["AST/TO",hm.ast_to,am.ast_to],["Assisted FG%",hm.assisted_fg_pct+"%",am.assisted_fg_pct+"%"],["Turnovers",10,29],["Offensive Rebounds",7,11],["Defensive Rebounds",23,27],["ORB%",hm.orb+"%",am.orb+"%"],["DRB%",hm.drb+"%",am.drb+"%"],["TRB%",hm.trb+"%",am.trb+"%"],["Steals",20,5],["Blocks",2,1],["Paint Points",46,26],["Fast Break",24,12],["Points off TO",41,12],["Starters Points",39,48],["Bench Points",51,18],["Bench Share","56.7%","27.3%"],["Starters TS%",game.splits.home.starters.ts+"%",game.splits.away.starters.ts+"%"],["Bench TS%",game.splits.home.bench.ts+"%",game.splits.away.bench.ts+"%"]];
  game.leaders=[["ג'וי אוסיגוואי",20,"PTS"],["נוגה הרן",6,"REB"],["אמילי גיאת",7,"AST"]];game.awayLeaders=[["שובל כמיסה",22,"PTS"],["בריה שאנטי הולמס",9,"REB"],["שירן גוזלן",6,"AST"]];
}
hydrateOfficialDemoGame(games.g1,officialDemoRows);
const menu=["▦ Dashboard","◈ Season Memory","♟ Player Memory","◆ Connected Intelligence","◉ Games","◉ Teams","◆ Israel Men's League D1 Teams","♟ Players","⇄ Compare Players","◎ Opponent Scouting","▤ Reports","▣ Video Room","? Ask CourtIQ","⚙ Settings"];
for(const [key,storage] of [["pilot","courtiq_pilot_game"],["url","courtiq_url_game"]]){
  try{
    const raw=localStorage.getItem(storage);if(!raw)continue;
    const g=JSON.parse(raw);
    if(!g?.home||!g?.away||!["metrics","factors","findings","quarters","stats","leaders","awayLeaders","videos"].every(k=>Array.isArray(g[k])))throw Error("Incomplete saved game");
    games[key]=g;
  }catch(e){console.warn("Could not restore "+key+" game",e.message);}
}
let active=games.url?"url":(games.pilot?"pilot":"g2");
let productSyncPromise=null;
async function syncProductData(){
  if(!window.CourtIQData?.isSignedIn()) return null;
  if(productSyncPromise) return productSyncPromise;
  productSyncPromise=(async()=>{
    const w=await window.CourtIQData.workspace();
    Object.keys(games).filter(k=>k.startsWith("db_")).forEach(k=>delete games[k]);
    for(const row of w.games||[]){const ui=row.payload?.ui;if(ui){ui.raw=ui.raw||row.payload?.raw;window.CourtIQTeamPossessions?.applyToGame?.(ui);ui._dbId=row.id;ui._provider=row.provider;ui._externalId=row.external_id;games["db_"+row.id]=ui;}}
    const intelligence=await window.CourtIQData.playerIntelligence();
    window.CourtIQPlayers?.replacePlayers?.(intelligence);
    const dbKeys=Object.keys(games).filter(k=>k.startsWith("db_"));
    // A previously imported URL can remain in localStorage with stale derived
    // fields (for example starter=false). Prefer the verified DB copy of the
    // same official game whenever one exists.
    if(games.url){
      const localExternal=String(games.url._externalId||games.url.external_id||games.url.id||"").replace(/^#?/,"");
      const match=dbKeys.find(k=>{
        const g=games[k];
        const localProvider=games.url._provider||games.url.provider,dbProvider=g._provider||g.provider;
        if(!localProvider||!dbProvider||localProvider!==dbProvider)return false;
        return localExternal && String(g?._externalId||g?.external_id||g?.id||"").replace(/^#?/,"")===localExternal;
      });
      if(match){
        games.url=games[match];
        try{localStorage.setItem("courtiq_url_game",JSON.stringify(games.url));}catch(_){}
        if(active==="url") active=match;
      }
    }
    if(dbKeys.length && !String(active).startsWith("db_")) active=dbKeys[0];
    return {workspace:w,playerRows:intelligence,dbKeys};
  })().finally(()=>{productSyncPromise=null;});
  return productSyncPromise;
}
window.CourtIQOpenGame=(ui)=>{
 if(!ui) return;
 const key="winner_"+(ui.id||Date.now());
 games[key]=ui; active=key; render(); window.scrollTo(0,0);
};
function productGameEntries(){
  const entries=Object.entries(games).filter(([,g])=>g&&g.home&&g.away);
  return window.CourtIQData?.isSignedIn()?entries.filter(([,g])=>g._dbId):entries;
}
function setBusy(button,busy,label){if(!button)return;if(!button.dataset.label)button.dataset.label=button.textContent;button.disabled=busy;button.textContent=busy?label:(button.dataset.label||button.textContent);}
function teamBadge(name){
  const n=String(name||"");
  if(/ירושלים|י-ם/.test(n))return "JLM";
  if(/באר שבע|ב\"ש|ב״ש/.test(n))return "B7";
  if(/אשדוד/.test(n))return "ASH";
  if(/הרצליה/.test(n))return "HER";
  if(/אילת/.test(n))return "EIL";
  if(/ראשון/.test(n))return "RLS";
  const words=n.replace(/[^\p{L}\p{N}\s]/gu," ").trim().split(/\s+/).filter(Boolean);
  return (words.length>1?words.slice(-2).map(x=>x[0]).join(""):words[0]?.slice(0,3)||"TEAM").toUpperCase();
}
function gameWinner(G){return Number(G.hs)===Number(G.as)?"Tied game":(Number(G.hs)>Number(G.as)?G.home:G.away)+" won";}
function quarterLabel(index){return index<4?"Q"+(index+1):"OT"+(index===4?"":index-3);}
function htmlEsc(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function playerAnalyticsModule(G){
  if(!G.players?.home?.length&&!G.players?.away?.length)return "";
  const table=(team,players)=>`<div class="card box playerBox"><h3>${htmlEsc(team)} · Advanced Player Analytics</h3><div class="playerScroll"><table class="stats playerStats"><thead><tr><th>Player</th><th>Role</th><th>MIN</th><th>PTS</th><th>REB</th><th>AST</th><th>FG%</th><th>2P%</th><th>3P%</th><th>FT%</th><th>eFG%</th><th>TS%</th><th>PPS</th><th>3PA Rate</th><th>AST/TO</th><th>PTS/40</th><th>REB/40</th><th>AST/40</th><th>Play-end%</th><th>OREB%</th><th>DREB%</th><th>Box Impact/40</th><th>+/-</th></tr></thead><tbody>${players.map(p=>`<tr><td>${htmlEsc(p.name)}</td><td>${window.CourtIQGameIntelligence?.role(G,team===G.home?"home":"away",p)||"Unknown"}</td><td>${p.minutes??"—"}</td><td>${p.points??"—"}</td><td>${p.rebounds??"—"}</td><td>${p.ast??"—"}</td><td>${p.fg_pct??"—"}</td><td>${p.two_pct??"—"}</td><td>${p.three_pct??"—"}</td><td>${p.ft_pct??"—"}</td><td>${p.efg??"—"}</td><td>${p.ts??"—"}</td><td>${p.pps??"—"}</td><td>${p.three_pa_rate??"—"}</td><td>${p.ast_to??"—"}</td><td>${p.points_per_40??"—"}</td><td>${p.rebounds_per_40??"—"}</td><td>${p.assists_per_40??"—"}</td><td>${p.play_end_share??"—"}</td><td>${p.oreb_pct??"—"}</td><td>${p.dreb_pct??"—"}</td><td>${p.box_impact_per_40??"—"}</td><td>${p.plus_minus??"—"}</td></tr>`).join("")}</tbody></table></div></div>`;
  return `<section class="playerGrid">${table(G.home,G.players.home||[])}${table(G.away,G.players.away||[])}</section><div class="metricNote">Player metrics are deterministic box-score calculations. Play-end% is an estimated share of team possessions ending in a shot, free throws or turnover; Box Impact/40 is a transparent box-score index, not PER. Tactical impact still requires video.</div>`;
}
function splitModule(G){
  if(!G.splits?.home||!G.splits?.away)return "";
  if(["home","away"].some(side=>(G.players?.[side]||[]).filter(p=>p.starter===true).length!==5))return '<div class="metricNote">Starters / bench totals require verified box-score role markers for both teams. Re-import the official game to refresh these totals.</div>';
  const row=(label,key,format=x=>x)=>`<tr><td>${label}</td><td>${format(G.splits.home.starters?.[key])}</td><td>${format(G.splits.home.bench?.[key])}</td><td>${format(G.splits.away.starters?.[key])}</td><td>${format(G.splits.away.bench?.[key])}</td></tr>`;
  return `<section class="card box splitBox"><h3>Starters vs Bench</h3><div class="playerScroll"><table class="stats"><thead><tr><th>Metric</th><th>${htmlEsc(G.home)} · 5</th><th>${htmlEsc(G.home)} · Bench</th><th>${htmlEsc(G.away)} · 5</th><th>${htmlEsc(G.away)} · Bench</th></tr></thead><tbody>${row("Points","points")}${row("Minutes","minutes")}${row("eFG%","efg",x=>(x??"—")+"%")} ${row("TS%","ts",x=>(x??"—")+"%")} ${row("AST/TO","ast_to")}${row("OREB","oreb")}${row("DREB","dreb")}</tbody></table></div></section>`;
}
function teamStatsModule(G){
  const rows=(G.stats||[]).map(x=>`<tr><td>${htmlEsc(x[0])}</td><td>${htmlEsc(x[1])}</td><td>${htmlEsc(x[2])}</td></tr>`).join("");
  const factors=(G.factors||[]).map(x=>`<div class="teamFactor" data-factor="${htmlEsc(x[0])}"><small>${htmlEsc(x[0])}</small><b>${htmlEsc(x[1])}%</b><span>${htmlEsc(G.home)}</span><b>${htmlEsc(x[2])}%</b><span>${htmlEsc(G.away)}</span></div>`).join("");
  return `<section class="gameViewPanel" data-game-view="team"><div class="viewTitle"><div><small>TEAM ANALYTICS</small><h3>Team Stats</h3></div><span>Official box score + calculated efficiency</span></div><div class="teamStatsLayout"><div class="card box teamStatsCard"><h3>${htmlEsc(G.home)} vs ${htmlEsc(G.away)}</h3><div class="playerScroll"><table class="stats teamStatsTable"><thead><tr><th>Metric</th><th>${htmlEsc(G.home)}</th><th>${htmlEsc(G.away)}</th></tr></thead><tbody>${rows}</tbody></table></div></div><div class="card box teamFactorsCard"><h3>Four Factors</h3><div class="teamFactors">${factors}</div></div></div>${splitModule(G)}</section>`;
}
function playerStatsView(G){
  const analytics=playerAnalyticsModule(G);
  return `<section class="gameViewPanel" data-game-view="player"><div class="viewTitle"><div><small>PLAYER INTELLIGENCE</small><h3>Player Stats</h3></div><button type="button" class="importBtn" data-box-export>EXPORT BOX SCORE XLSX</button></div>${analytics||'<div class="card emptyView"><b>Player Stats will appear after the official final box score is published.</b><span>No player values are estimated before the source data is available.</span></div>'}</section>`;
}
function playByPlayModule(G){return window.CourtIQPlayByPlay?.render(G)||'<section class="gameViewPanel" data-game-view="play"><p>Event explorer is unavailable. Reload the page.</p></section>';}
function installGameViews(G){
  const tabs=document.querySelector(".tabs");
  const overview=document.querySelector(".kpis");
  if(!tabs||!overview)return;
  tabs.innerHTML=[["overview","Overview"],["engine","Analytics Engine"],["team","Team Stats"],["player","Player Stats"],["play","Play-by-Play"],["lineups","Lineups"],["shots","Shot Chart"],["coach","Coach Brief"],["lab","Decision Lab"]].map(([key,label],i)=>`<button type="button" data-game-tab="${key}" class="${i===0?"active":""}">${label}</button>`).join("");
  overview.insertAdjacentHTML("beforebegin",'<section class="gameViewPanel" data-game-view="coach">'+(window.CourtIQGameIntelligence?.render(G)||"")+'</section>'+teamStatsModule(G)+playerStatsView(G)+playByPlayModule(G)+(window.CourtIQCourtAnalytics?.render(G)||"")+(window.CourtIQDecisionLab?.render(G)||"")+(window.CourtIQAnalyticsEngine?.render(G)||""));
  document.querySelector("[data-box-export]")?.addEventListener("click",()=>exportCurrentGame(G,"xlsx"));
  const pbp=window.CourtIQPlayByPlay?.mount(G);
  window.CourtIQDecisionLab?.mount(G);
  [".kpis",".takeaways",".grid",".pgrid",".ask"].forEach(selector=>document.querySelectorAll(selector).forEach(el=>el.dataset.gameView="overview"));
  const activate=view=>{
    document.querySelectorAll("[data-game-view]").forEach(el=>{el.hidden=el.dataset.gameView!==view;});
    tabs.querySelectorAll("[data-game-tab]").forEach(el=>el.classList.toggle("active",el.dataset.gameTab===view));
  };
  tabs.querySelectorAll("[data-game-tab]").forEach(button=>button.onclick=()=>{activate(button.dataset.gameTab);if(button.dataset.gameTab==="play")pbp?.draw?.();});
  window.CourtIQAnalyticsEngine?.mount(G,document,view=>{activate(view);document.querySelector(view==='overview'?'.grid':'[data-game-view="'+view+'"]')?.scrollIntoView({block:'start'});});
  const engineButton=document.createElement('button');engineButton.type='button';engineButton.className='importBtn primaryAction';engineButton.textContent='ANALYTICS ENGINE';engineButton.onclick=()=>{activate('engine');document.querySelector('.analyticsEngine')?.scrollIntoView({block:'start'});};document.querySelector('.pills')?.prepend(engineButton);
  const seasonButton=document.createElement('button');seasonButton.type='button';seasonButton.className='importBtn primaryAction';seasonButton.textContent='SEASON ANALYSIS';seasonButton.onclick=openSeasonMemory;document.querySelector('.pills')?.prepend(seasonButton);
  const tacticalButton=document.createElement('button');tacticalButton.type='button';tacticalButton.className='importBtn primaryAction';tacticalButton.textContent='OPPONENT & LINEUPS';tacticalButton.onclick=openTacticalWorkspace;document.querySelector('.pills')?.prepend(tacticalButton);
  window.CourtIQCourtAnalytics?.mount(G,document,interval=>{activate("play");window.CourtIQPlayByPlay?.focusInterval(document,interval);document.querySelector('.pbpExplorer')?.scrollIntoView({block:"start"});});
  activate("overview");
  window.CourtIQGameIntelligence?.mount(G,document,factor=>{
    activate("team");
    document.querySelectorAll('.teamFactor').forEach(el=>el.classList.toggle('evidenceHighlight',el.dataset.factor===factor));
    const target=[...document.querySelectorAll('.teamFactor')].find(el=>el.dataset.factor===factor);
    target?.scrollIntoView({block:"center",behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?"auto":"smooth"});
  },(factor,side)=>{activate("play");window.CourtIQPlayByPlay?.focus(document,factor,side);document.querySelector('.pbpExplorer')?.scrollIntoView({block:"start"});},view=>{activate(view);document.querySelector('[data-game-view="'+view+'"]')?.scrollIntoView({block:'start'});});
}
function downloadBlob(name,type,content){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);}
// Keep the source totals independent of player sums (team rebounds, turnovers).
function gameBoxRows(G){
  const number=v=>typeof v==="number"&&Number.isFinite(v)?v:
    typeof v==="string"&&/^[+-]?\d+(\.\d+)?$/.test(v.trim())?Number(v):null;
  const sum=(a,b)=>a==null||b==null?null:a+b;
  const diff=(a,b)=>a==null||b==null||a<b?null:a-b;
  const pct=(m,a,value)=>a==null||m==null?(a===0?null:number(value)):a>0?Math.round(1000*m/a)/10:null;
  const header=["Team","Player","Role","MIN","PTS","FGM","FGA","FG%","2PM","2PA","2P%","3PM","3PA","3P%","FTM","FTA","FT%","OREB","DREB","REB","AST","TO","STL","BLK","PF","+/-"];
  const rows=[header],missing=[],individual=[];
  for(const [side,col,score] of [["home",1,G.hs],["away",2,G.as]]){
    const players=Array.isArray(G.players?.[side])?G.players[side].filter(p=>p?.name):[];
    if(!players.length)missing.push(G[side]||side);
    const stats=Array.isArray(G.stats)?G.stats:[];
    const stat=label=>stats.find(r=>r?.[0]===label)?.[col];
    const total={...(G.raw?.[side]?.raw??G.raw?.[side])};
    total.points??=score??stat("Points");
    for(const [key,label] of Object.entries({oreb:"Offensive Rebounds",dreb:"Defensive Rebounds",ast:"Assists",tov:"Turnovers",steals:"Steals",blocks:"Blocks"}))total[key]??=stat(label);
    for(const [label,m,a] of [["FG","fgm","fga"],["2P","two_pm","two_pa"],["3P","three_pm","three_pa"],["FT","ftm","fta"]]){
      const pair=String(stat(label)).match(/^(\d+)\s*\/\s*(\d+)$/);
      if(pair){total[m]??=pair[1];total[a]??=pair[2];}
    }
    for(const p of [...players,total]){
      const isTotal=p===total;
      const clock=String(p.minutes).trim().match(/^(\d+):([0-5]\d)$/);
      const minutes=clock?+clock[1]+Number(clock[2])/60:number(p.minutes);
      const m3=number(p.three_pm),a3=number(p.three_pa),ft=number(p.ftm),fta=number(p.fta);
      const m2=number(p.two_pm)??diff(number(p.fgm),m3),a2=number(p.two_pa)??diff(number(p.fga),a3);
      const fg=number(p.fgm)??sum(m2,m3),fga=number(p.fga)??sum(a2,a3);
      const off=number(p.oreb),def=number(p.dreb);
      const role=isTotal?"":p.dnp||p.played===false||/^DNP/i.test(p.status||p.minutes)?"DNP":p.starter===true?"Starter":p.starter===false?"Bench":"";
      const row=[G[side],isTotal?"TEAM TOTAL":p.name,role,minutes,number(p.points),fg,fga,pct(fg,fga,p.fg_pct),m2,a2,pct(m2,a2,p.two_pct),m3,a3,pct(m3,a3,p.three_pct),ft,fta,pct(ft,fta,p.ft_pct),off,def,number(p.rebounds??p.reb)??sum(off,def),number(p.ast),number(p.tov??p.turnovers),number(p.steals??p.stl),number(p.blocks??p.blk),number(p.pf??p.fouls),number(p.plus_minus)];
      if(!isTotal)individual.push({row,p,side});
      if(!isTotal||row.slice(3).some(v=>v!=null))rows.push(row);
    }
  }
  return {rows,missing,individual};
}

// Small, offline OOXML workbook. ZIP entries are stored without compression.
function gameBoxWorkbook(rows){
  const enc=new TextEncoder(),parts=[],directory=[];
  const u16=n=>[n&255,(n>>>8)&255],u32=n=>[...u16(n),...u16(n>>>16)];
  let offset=0;
  function entry(path,xml){
    const name=enc.encode(path),data=enc.encode(xml);
    let crc=-1;
    for(const byte of data){
      crc^=byte;
      for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
    }
    const fields=[...u16(20),0,0,0,0,0,0,33,0,...u32(~crc),...u32(data.length),...u32(data.length),...u16(name.length),0,0];
    const local=new Uint8Array([80,75,3,4,...fields,...name]);
    directory.push(new Uint8Array([80,75,1,2,20,0,...fields,...Array(10).fill(0),...u32(offset),...name]));
    parts.push(local,data);
    offset+=local.length+data.length;
  }
  const ns="http://schemas.openxmlformats.org",ss=ns+"/spreadsheetml/2006/main",rel=ns+"/officeDocument/2006/relationships";
  const links=(type,target)=>'<Relationships xmlns="'+ns+'/package/2006/relationships"><Relationship Id="rId1" Type="'+rel+'/'+type+'" Target="'+target+'"/></Relationships>';
  entry("[Content_Types].xml",'<Types xmlns="'+ns+'/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>');
  entry("_rels/.rels",links("officeDocument","xl/workbook.xml"));
  entry("xl/workbook.xml",'<workbook xmlns="'+ss+'" xmlns:r="'+rel+'"><sheets><sheet name="Box Score" sheetId="1" r:id="rId1"/></sheets></workbook>');
  entry("xl/_rels/workbook.xml.rels",links("worksheet","worksheets/sheet1.xml"));
  const escape=v=>String(v).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const cell=v=>v==null?"<c/>":typeof v==="number"?'<c><v>'+v+'</v></c>':'<c t="inlineStr"><is><t>'+escape(v)+'</t></is></c>';
  entry("xl/worksheets/sheet1.xml",'<worksheet xmlns="'+ss+'"><cols><col min="1" max="2" width="28" customWidth="1"/><col min="3" max="26" width="11" customWidth="1"/></cols><sheetData>'+rows.map(r=>"<row>"+r.map(cell).join("")+"</row>").join("")+'</sheetData><autoFilter ref="A1:Z'+rows.length+'"/></worksheet>');
  const count=directory.length,size=directory.reduce((n,d)=>n+d.length,0);
  return new Blob([...parts,...directory,new Uint8Array([80,75,5,6,0,0,0,0,...u16(count),...u16(count),...u32(size),...u32(offset),0,0])],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
}
function exportCurrentGame(G,format){
  const safe=String(G.id||"game").replace(/[^a-z0-9_-]/gi,"-");
  if(format==="json") return downloadBlob(`courtiq-${safe}.json`,"application/json",JSON.stringify(G,null,2));
  const {rows:box,missing,individual}=gameBoxRows(G);
  if(box.length===1)return alert("אין נתוני Box Score לייצוא במשחק הזה.");
  if(format==="xlsx"){
    if(missing.length&&!confirm("חסרות שורות שחקנים עבור "+missing.join(", ")+". להוריד את הנתונים הזמינים בלבד?"))return;
    const workbook=gameBoxWorkbook(box);
    return downloadBlob("courtiq-"+safe+"-box-score.xlsx",workbook.type,workbook);
  }
  if(missing.length===2)return alert("אין נתוני שחקנים. להורדת סיכומי הקבוצות בחר EXPORT BOX SCORE XLSX.");
  const quote=v=>'"'+String(v??"").replaceAll('"','""')+'"';
  const header=["team","player","role","minutes","points","rebounds","assists","turnovers","fg_pct","two_pct","three_pct","ft_pct","efg_pct","ts_pct","pps","three_pa_rate_pct","ast_to","pts_per_40","reb_per_40","ast_per_40","play_end_share_pct","oreb_pct","dreb_pct","box_impact_per_40","plus_minus"];
  header.push("fgm","fga","two_pm","two_pa","three_pm","three_pa","ftm","fta","oreb","dreb","steals","blocks","pf");
  const rows=[header,...individual.map(({row:r,p,side})=>[
    r[0],r[1],window.CourtIQGameIntelligence?.role?.(G,side,p)?.toLowerCase()||r[2].toLowerCase()||"unknown",
    r[3],r[4],r[19],r[20],r[21],r[7],r[10],r[13],r[16],p.efg,p.ts,p.pps,p.three_pa_rate,p.ast_to,p.points_per_40,p.rebounds_per_40,p.assists_per_40,p.play_end_share,p.oreb_pct,p.dreb_pct,p.box_impact_per_40,r[25],
    r[5],r[6],r[8],r[9],r[11],r[12],r[14],r[15],r[17],r[18],r[22],r[23],r[24]
  ])];
  downloadBlob(`courtiq-${safe}-players.csv`,"text/csv;charset=utf-8","\ufeff"+rows.map(r=>r.map(quote).join(",")).join("\n"));
}
function pnrModule(){return `<section class="pgrid"><div class="card box audit"><h3>PnR Intelligence — scoring sample</h3><div class="coverage"><div class="card cov"><b>23</b><small>PnR points</small></div><div class="card cov"><b>10</b><small>scoring clips</small></div><div class="card cov"><b>78.3%</b><small>points ≤12 sec</small></div><div class="card cov"><b>10</b><small>points final 6 sec</small></div></div><div class="insight">18 of 23 supplied PnR scoring points came with 12 seconds or fewer on the shot clock.</div><div class="insight">Switch: 8 pts · Hedge / Show: 8 · Under / Contain: 5 · Other late-clock: 2.</div><div class="insight warning">SCORING-SAMPLE LIMITATION: this does not establish coverage frequency, PPP or defensive efficiency. Full PnR outcomes are required.</div></div><div class="card box audit"><h3>PnR Coverage × Shot Clock — points</h3><table class="stats matrix"><tr><th>Coverage</th><th>18–12</th><th>12–6</th><th>6–0</th><th>Total</th></tr><tr><td>Hedge / Show</td><td>2</td><td>6</td><td>0</td><td>8</td></tr><tr><td>Switch</td><td>0</td><td>0</td><td>8</td><td>8</td></tr><tr><td>Under / Contain</td><td>3</td><td>0</td><td>2</td><td>5</td></tr><tr><td>Other late-clock</td><td>0</td><td>2</td><td>0</td><td>2</td></tr></table><div class="insight">Film read: switch scoring included two corner threes and a rim finish; Hedge / Show scoring continued the advantage into paint/rim finishes.</div></div></section>`}
function render(){
const G=games[active];
window.CourtIQActiveGame=G;window.CourtIQVideo?.setGame(G);
const dbGameButtons=Object.entries(games).filter(([k])=>k.startsWith("db_")).map(([k,g])=>`<button data-game="${k}" class="${active===k?"sel":""}">DB · ${g.home} ${g.hs}–${g.as} ${g.away}</button>`).join("");
document.querySelector("#app").innerHTML=`<div class="app"><aside class="side"><div class="logo">Court<span>IQ</span><small class="tagline">TURN DATA INTO WINS</small></div><div class="menu">${menu.map((x,i)=>`<div class="${i===0?"on":""}">${x[0]} <span>${x.slice(2)}</span></div>`).join("")}</div><div class="quote">“Better Analysis.<br>Better Basketball.”</div></aside><main class="main"><header class="top"><div class="search">⌕ &nbsp; Search games, teams, players...</div><button id="accountBtn" class="user accountBtn"><small>${window.CourtIQData?.isSignedIn()?"SIGNED IN":"PILOT ACCESS"}</small>${window.CourtIQData?.user()?.email||"Maccabi Bnot Ashdod"}</button></header><div class="content"><div class="v2bar"><div><b>MACCABI BNOT ASHDOD · BUILD 091</b> <span>— Women's Basketball Intelligence Workspace</span></div><div class="pills"><i class="pill">${G._dbId?"SAVED OFFICIAL GAME":"DEMONSTRATION"}</i><i class="pill">TACTICAL EVIDENCE</i><i class="pill">VIDEO VERIFICATION</i><button id="playersHub" class="importBtn primaryAction">PLAYER INTELLIGENCE</button><button id="comparePlayers" class="importBtn primaryAction">COMPARE PLAYERS</button><button id="autoImport" class="importBtn primaryAction">AUTO IMPORT</button><button id="opponentScout" class="importBtn">OPPONENT SCOUT</button><button id="fullReport" class="importBtn">FULL GAME REPORT</button><button id="importUrl" class="importBtn secondaryAction">BOX SCORE LINK</button><button id="compareTeams" class="importBtn">COMPARE TEAMS</button><button id="importGame" class="importBtn secondaryAction">CSV FALLBACK</button></div></div><div class="clubbar"><div><small>PILOT WORKSPACE</small><b>Maccabi Bnot Ashdod · 2026/27</b></div><span>${G._dbId?htmlEsc(G.sourceLabel||"SAVED GAME"):"DEMO / LOCAL PREVIEW · NOT SEASON MEMORY"}</span></div><div class="game-switch">${dbGameButtons}${dbGameButtons?"":`<button data-game="g1" class="${active==="g1"?"sel":""}">DEMO · Jerusalem 90–66 Karmiel</button><button data-game="g2" class="${active==="g2"?"sel":""}">DEMO · Maccabi 101–83 Hapoel</button>`}${!window.CourtIQData?.isSignedIn()&&games.pilot?`<button data-game="pilot" class="${active==="pilot"?"sel":""}">LOCAL · ${games.pilot.home} ${games.pilot.hs}–${games.pilot.as} ${games.pilot.away}</button>`:""}${!window.CourtIQData?.isSignedIn()&&games.url?`<button data-game="url" class="${active==="url"?"sel":""}">LOCAL · ${games.url.home} ${games.url.hs}–${games.url.as} ${games.url.away}</button>`:""}</div><div class="crumb">Games › ${G.comp} › ${G.home} vs ${G.away} · ${G.date}</div><section class="gamehead"><div class="team"><div class="badge">${teamBadge(G.home)}</div><h2>${G.home}</h2></div><div class="score">${G.hs} - ${G.as}<small>FINAL</small></div><div class="team right"><h2>${G.away}</h2><div class="badge">${teamBadge(G.away)}</div></div></section><div class="tabs">${["Overview","Team Stats","Player Stats","Lineups","Shot Chart","Play-by-Play","Video","AI Insights","Report"].map((x,i)=>`<span class="${i===0?"active":""}">${x}</span>`).join("")}</div><section class="kpis">${G.metrics.map(x=>`<div class="card kpi"><label>${x[0]}</label><b>${x[1]}</b><small>vs ${x[2]}</small></div>`).join("")}</section><section class="card takeaways"><div class="sectionhead"><h3><span>◆</span> KEY TAKEAWAYS</h3><small>${gameWinner(G)}</small></div><div class="findings">${G.findings.map((x,i)=>`<div class="finding"><div class="num">${i+1}</div><b>${x[0]}</b><p>${x[1]}</p><em>→ ${x[2]}</em></div>`).join("")}</div></section><section class="grid"><div class="card box"><h3>Score by Quarter</h3><div class="bars">${G.quarters.map((q,i)=>`<div class="q"><div class="bar" style="height:${Math.min(q[0]*4,140)}px"><i>${q[0]}</i></div><div class="bar away" style="height:${Math.min(q[1]*4,140)}px"><i>${q[1]}</i></div><span class="qname">${quarterLabel(i)}</span></div>`).join("")}</div></div><div class="card box"><h3>Four Factors Analysis</h3><div class="factors">${G.factors.map(x=>`<div class="factor"><label>${x[0]} · ${G.home.split(" ")[0]} ${x[1]}% / ${G.away.split(" ")[0]} ${x[2]}%</label><div class="track"><div class="homefill" style="width:${x[1]}%"></div><div class="awayfill" style="width:${x[2]}%"></div></div></div>`).join("")}</div></div><div class="card box last"><h3>Key Team Stats</h3><table class="stats"><thead><tr><th>Metric</th><th>Home</th><th>Away</th></tr></thead><tbody>${G.stats.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td></tr>`).join("")}</tbody></table></div><div class="card box"><h3>Leaders — ${G.home}</h3><table class="stats"><tr><th>Player</th><th>Value</th><th>Metric</th></tr>${G.leaders.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td></tr>`).join("")}</table></div><div class="card box"><h3>Leaders — ${G.away}</h3><table class="stats"><tr><th>Player</th><th>Value</th><th>Metric</th></tr>${G.awayLeaders.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}</td><td>${x[2]}</td></tr>`).join("")}</table></div><div class="card box last"><h3>Next Steps: Video Investigation</h3><div class="videoList">${G.videos.map((x,i)=>`<div class="videoItem"><span>${i+1}</span>${x}</div>`).join("")}</div></div></section>${G.pnr?pnrModule():""}<section class="card ask"><div><h3>Ask CourtIQ</h3><p>Ask a basketball question about Game #${G.id}.</p><div id="answer" class="answer"></div></div><input id="q" placeholder="What decided this game?"><button id="ask">Analyze</button></section><div class="footer">CourtIQ Product V1 · Maccabi Bnot Ashdod Pilot · Game #${G.id}</div></div></main></div>`;
document.querySelector(".v2bar b").textContent="MACCABI BNOT ASHDOD · BUILD 120";
const exportActions=document.createElement("span");
exportActions.className="exportActions";
exportActions.innerHTML='<button id="exportBox" class="importBtn secondaryAction">EXPORT BOX SCORE XLSX</button><button id="exportJson" class="importBtn secondaryAction">EXPORT JSON</button><button id="exportCsv" class="importBtn secondaryAction">EXPORT PLAYERS CSV</button>';
document.querySelector(".pills").appendChild(exportActions);
installGameViews(G);
document.querySelector(".ask").insertAdjacentHTML("beforebegin",intelligenceSuite(G));
document.querySelector(".intelligenceSuite").dataset.gameView="overview";
document.querySelectorAll("[data-game]").forEach(b=>b.onclick=()=>{active=b.dataset.game;render();window.scrollTo(0,0)});
document.querySelector("#ask").onclick=()=>{document.querySelector("#answer").textContent=G.ask};
document.querySelector("#importGame").onclick=openImport;
document.querySelector("#importUrl").onclick=openUrlImport;
document.querySelector("#compareTeams").onclick=openCompare;
document.querySelector("#autoImport").onclick=openAutoImport;
document.querySelector("#opponentScout").onclick=openOpponentScout;
document.querySelector("#fullReport").onclick=openFullReport;
document.querySelector("#accountBtn").onclick=openAccount;
document.querySelector("#playersHub").onclick=()=>window.CourtIQPlayers?.openPlayers();
document.querySelector("#comparePlayers").onclick=()=>window.CourtIQPlayers?.openPlayerCompare();
document.querySelector("#exportBox").onclick=()=>exportCurrentGame(G,"xlsx");
document.querySelector("#exportJson").onclick=()=>exportCurrentGame(G,"json");
document.querySelector("#exportCsv").onclick=()=>exportCurrentGame(G,"csv");
window.CourtIQCoach?.install();
organizeWorkspace();
}

function organizeWorkspace(){
  const bar=document.querySelector(".pills");
  const status=document.createElement("div");
  status.className="workspaceStatus";
  bar.querySelectorAll(".pill").forEach(node=>status.appendChild(node));
  document.querySelector(".v2bar>div").appendChild(status);
  const more=document.createElement("details");
  more.className="workspaceMore";
  more.innerHTML='<summary>More tools</summary><div class="workspaceTools"></div>';
  const tools=more.querySelector(".workspaceTools");
  ["playersHub","comparePlayers","opponentScout","importUrl","compareTeams","importGame","exportBox","exportJson","exportCsv"].forEach(id=>{
    const node=document.getElementById(id);if(node)tools.appendChild(node);
  });
  bar.appendChild(more);
  document.querySelectorAll(".menu div").forEach(item=>{
    item.setAttribute("role","button");item.tabIndex=0;
    item.setAttribute("aria-label",item.textContent.trim());
    item.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();item.click();}};
  });
  document.querySelector(".menu").setAttribute("aria-label","Workspace navigation");
}


function csvRows(text){
  const lines=text.trim().split(/\r?\n/).filter(Boolean);
  if(lines.length<3) throw new Error("CSV must contain a header and exactly two team rows.");
  const headers=lines[0].split(",").map(x=>x.trim());
  return lines.slice(1).map(line=>{
    const values=line.split(",").map(x=>x.trim());
    return Object.fromEntries(headers.map((h,i)=>[h,values[i]??""]));
  });
}
function n(row,...keys){
  for(const k of keys) if(row[k]!==undefined && row[k]!=="") {
    const value=Number(row[k]);
    if(!Number.isFinite(value)) throw new Error("Invalid number in "+k);
    return value;
  }
  throw new Error("Missing field: "+keys.join("/"));
}
function teamFromRow(row){
  const three=n(row,"3PM","three_pm"), threeA=n(row,"3PA","three_pa");
  const fgm=row.FGM!==undefined&&row.FGM!==""?n(row,"FGM"):n(row,"2PM","two_pm")+three;
  const fga=row.FGA!==undefined&&row.FGA!==""?n(row,"FGA"):n(row,"2PA","two_pa")+threeA;
  return {team:row.team||row.Team||"Team",pts:n(row,"PTS","points"),fgm,fga,three,threeA,ftm:n(row,"FTM","ftm"),fta:n(row,"FTA","fta"),oreb:n(row,"OREB","oreb"),dreb:n(row,"DREB","dreb"),tov:n(row,"TOV","tov")};
}
function pct(a,b){return b?Math.round(a/b*1000)/10:0}
function importedGame(home,away,meta){
  const hp=home.fga+.44*home.fta-home.oreb+home.tov, ap=away.fga+.44*away.fta-away.oreb+away.tov, pace=Math.round(((hp+ap)/2)*10)/10;
  const hf=[pct(home.fgm+.5*home.three,home.fga),pct(home.tov,home.fga+.44*home.fta+home.tov),pct(home.oreb,home.oreb+away.dreb),pct(home.fta,home.fga)];
  const af=[pct(away.fgm+.5*away.three,away.fga),pct(away.tov,away.fga+.44*away.fta+away.tov),pct(away.oreb,away.oreb+home.dreb),pct(away.fta,away.fga)];
  return {id:"PILOT",comp:meta.competition||"Pilot Import",date:meta.date||"Imported game",home:home.team,away:away.team,hs:home.pts,as:away.pts,quarters:[],sourceLabel:"OFFICIAL BOXSCORE IMPORT · DATA CONFIRMED",confidence:"DATA CONFIRMED",
    metrics:[["Pace",pace.toFixed(1),pace.toFixed(1)],["Estimated Possessions",hp.toFixed(1),ap.toFixed(1)],["eFG%",hf[0]+"%",af[0]+"%"],["TOV%",hf[1]+"%",af[1]+"%"],["ORB%",hf[2]+"%",af[2]+"%"],["FTr",hf[3]+"%",af[3]+"%"]],
    findings:[["Verified Import","Box score passed required-field validation","Ready for deterministic analysis"],["Possession Estimate",hp.toFixed(1)+" vs "+ap.toFixed(1),"Calculated from box score"],["Shooting",hf[0]+"% vs "+af[0]+"% eFG","Compare shot-making efficiency"],["Turnovers",home.tov+" vs "+away.tov,"Review possession protection"],["Rebounding",home.oreb+" vs "+away.oreb+" OREB","Review offensive glass"]],
    stats:[["Points",home.pts,away.pts],["FG",home.fgm+"/"+home.fga,away.fgm+"/"+away.fga],["3P",home.three+"/"+home.threeA,away.three+"/"+away.threeA],["FT",home.ftm+"/"+home.fta,away.ftm+"/"+away.fta],["Offensive Rebounds",home.oreb,away.oreb],["Defensive Rebounds",home.dreb,away.dreb],["Turnovers",home.tov,away.tov]],
    factors:[["eFG%",hf[0],af[0]],["TOV%",hf[1],af[1]],["ORB%",hf[2],af[2]],["FTr",hf[3],af[3]]],
    leaders:[],awayLeaders:[],videos:["Review turnover types","Verify transition possessions","Review offensive rebounding chances","Audit shot quality behind eFG%","Add full video/PBP for tactical conclusions"],
    ask:"This imported game has verified box-score calculations. Tactical causation requires play-by-play or video evidence."};
}
function openImport(){
  const modal=document.createElement("div"); modal.className="modal";
  modal.innerHTML='<div class="modalCard"><button class="modalX">×</button><small class="eyebrow">COURTIQ PILOT INGESTION</small><h2>Import a game</h2><p>Upload a two-team CSV export. CourtIQ validates required box-score fields and creates the game locally in this browser.</p><div class="importFields"><input id="impComp" placeholder="Competition (e.g. Winner Cup Women)"><input id="impDate" placeholder="Date (YYYY-MM-DD)"><input id="impFile" type="file" accept=".csv,text/csv"></div><div class="schema">Required: team, PTS, FGM, FGA, 3PM, 3PA, FTM, FTA, OREB, DREB, TOV</div><div id="impStatus" class="impStatus"></div><button id="runImport" class="runImport">VALIDATE & IMPORT</button></div>';
  document.body.appendChild(modal);
  modal.querySelector(".modalX").onclick=()=>modal.remove();
  modal.onclick=e=>{if(e.target===modal)modal.remove()};
  modal.querySelector("#runImport").onclick=async()=>{
    const status=modal.querySelector("#impStatus"), file=modal.querySelector("#impFile").files[0];
    try{
      if(!file) throw new Error("Choose a CSV file first.");
      const rows=csvRows(await file.text());
      if(rows.length!==2) throw new Error("CourtIQ expects exactly two team-total rows.");
      const home=teamFromRow(rows[0]),away=teamFromRow(rows[1]);
      for(const t of [home,away]){
        if(t.fgm<0||t.fga<0||t.three<0||t.ftm<0||t.fta<0||t.oreb<0||t.dreb<0||t.tov<0) throw new Error("Stats cannot be negative.");
        if(t.fgm>t.fga||t.three>t.fgm||t.ftm>t.fta) throw new Error("Box score failed basketball validation.");
      }
      games.pilot=importedGame(home,away,{competition:modal.querySelector("#impComp").value,date:modal.querySelector("#impDate").value});
      localStorage.setItem("courtiq_pilot_game",JSON.stringify(games.pilot));
      active="pilot"; modal.remove(); render(); window.scrollTo(0,0);
    }catch(err){status.textContent=err.message;}
  };
}
const API_BASE=()=>localStorage.getItem("courtiq_api_base")||"";

function apiGameToUi(x){
  const h=x.home.raw,a=x.away.raw,hf=x.home.four_factors,af=x.away.four_factors,q=x.game.quarters||{},pace=Math.round(((Number(x.home.possessions_est)||0)+(Number(x.away.possessions_est)||0))/2*10)/10;
  const qh=q.home||[],qa=q.away||[];
  const astH=h.ast,astA=a.ast;
  return {id:x.game.id||"URL",comp:"IBBA Official",date:x.game.date||"Imported from URL",home:h.team||x.game.home_team,away:a.team||x.game.away_team,hs:h.points,as:a.points,
    quarters:qh.map((v,i)=>[v,qa[i]??0]),sourceLabel:"IBBA OFFICIAL URL · DATA CONFIRMED",
    metrics:[["Pace",pace.toFixed(1),pace.toFixed(1)],["Estimated Possessions",x.home.possessions_est,x.away.possessions_est],["eFG%",hf["eFG%"]+"%",af["eFG%"]+"%"],["TOV%",hf["TOV%"]+"%",af["TOV%"]+"%"],["ORB%",hf["ORB%"]+"%",af["ORB%"]+"%"],["FTr",hf.FTr+"%",af.FTr+"%"]],
    findings:[["Official URL Imported","Source parsed and basketball totals validated","DATA CONFIRMED"],["Shooting Efficiency",hf["eFG%"]+"% vs "+af["eFG%"]+"% eFG","Verified from official box score"],["Turnover Control",h.tov+" vs "+a.tov+" turnovers","Review possession protection"],["Offensive Glass",h.oreb+" vs "+a.oreb+" OREB","Review second-chance opportunities"],["Video Next","Box score establishes outcomes, not tactical causation","VIDEO VERIFICATION REQUIRED"]],
    stats:[["Points",h.points,a.points],["FG",h.fgm+"/"+h.fga,a.fgm+"/"+a.fga],["3P",h.three_pm+"/"+h.three_pa,a.three_pm+"/"+a.three_pa],["FT",h.ftm+"/"+h.fta,a.ftm+"/"+a.fta],["Offensive Rebounds",h.oreb,a.oreb],["Defensive Rebounds",h.dreb,a.dreb],["Turnovers",h.tov,a.tov],["Assists",astH??"—",astA??"—"]],
    factors:[["eFG%",hf["eFG%"],af["eFG%"]],["TOV%",hf["TOV%"],af["TOV%"]],["ORB%",hf["ORB%"],af["ORB%"]],["FTr",hf.FTr,af.FTr]],
    leaders:[],awayLeaders:[],videos:["Review turnover types","Review shot quality behind eFG%","Review offensive rebounding chances","Review transition possessions if PBP/video is available","Verify tactical causes on video"],
    ask:"This game was imported from an official IBBA box-score URL. CourtIQ calculations are deterministic; tactical causation requires PBP or video."};
}

// Tournament pages do not contain a single game box score.
function fibaEventFromUrl(raw){
  try{
    const url=new URL(raw);
    if(url.protocol!=="https:" || !/^(www\.)?fiba\.basketball$/i.test(url.hostname)) return null;
    if (/^\/(?:[a-z]{2}\/)?events\/fiba-basketball-world-cup-2027-european-qualifiers\/teams\/israel\/?$/i.test(url.pathname)) {
      return { israelQualifiers: true, slug:"fiba-basketball-world-cup-2027-european-qualifiers", gamesUrl:"https://www.fiba.basketball/en/events/fiba-basketball-world-cup-2027-european-qualifiers/games" };
    }
    const match=url.pathname.match(/^\/(?:[a-z]{2}\/)?events\/([^/]+)(?:\/(?:games|teams|standings|stats))?\/?$/i);
    if(!match) return null;
    return {slug:match[1],gamesUrl:"https://www.fiba.basketball/en/events/"+match[1]+"/games",israelQualifiers:match[1].toLowerCase()==="fiba-basketball-world-cup-2027-european-qualifiers"};
  }catch(_){return null;}
}
function showFibaEvent(status,event){
  if (event.israelQualifiers) {
    const games = [
      "127038-ISR-GER", "127039-CRO-ISR", "127041-GER-ISR", "127042-CYP-ISR",
      "127044-ISR-CYP", "127045-ISR-CRO", "127115-ISR-NED", "127118-ISR-POL",
      "127121-LAT-ISR", "127123-NED-ISR", "127126-ISR-LAT", "127129-POL-ISR"
    ];
    const teams = {ISR:"ישראל", GER:"גרמניה", CRO:"קרואטיה", CYP:"קפריסין", NED:"הולנד", POL:"פולין", LAT:"לטביה"};
    status.textContent = "בחר משחק של ישראל, או פתח את רשימת כל משחקי הטורניר. אפשר לייבא לאחר פרסום ה־Box Score הסופי. ";
    const select = document.createElement("select");
    select.setAttribute("aria-label","בחירת משחק של נבחרת ישראל");
    select.dir = "rtl";
    select.add(new Option("בחר משחק…",""));
    for (const game of games) {
      const [,home,away] = game.split("-");
      select.add(new Option(teams[home]+" מארחת את "+teams[away],game));
    }
    select.onchange = () => {
      if (!select.value) return;
      const input = status.closest(".modal").querySelector("#boxUrl");
      input.value = event.gamesUrl+"/"+select.value+"#boxscore";
      status.textContent = select.selectedOptions[0].text+" · "+(window.CourtIQData?.isSignedIn() ? "לחץ על IMPORT · VERIFY · SAVE." : "התחבר כדי לייבא את המשחק.");
    };
    status.appendChild(select);
    const all=document.createElement("a");
    all.href=event.gamesUrl; all.target="_blank"; all.rel="noopener noreferrer";
    all.textContent=" · כל משחקי מוקדמות גביע העולם באתר FIBA ↗";
    status.appendChild(all);
    return;
  }
  status.textContent="זהו דף טורניר. פתח את רשימת המשחקים, בחר משחק והדבק כאן את הקישור שלו. ייבוא הנתונים זמין לאחר פרסום ה־Box Score הסופי. ";
  const link=document.createElement("a");
  link.href=event.gamesUrl;link.target="_blank";link.rel="noopener noreferrer";
  link.textContent="בחירת משחק באתר FIBA ↗";
  status.appendChild(link);
}

function openUrlImport(){
  const modal=document.createElement("div"); modal.className="modal"; const signed=window.CourtIQData?.isSignedIn();
  modal.innerHTML=`<div class="modalCard"><button class="modalX">×</button><small class="eyebrow">COURTIQ · VERIFIED IMPORT</small><h2>Import Official Game</h2><p>Paste an official IBBA, Winner League, FIBA World Cup European Qualifiers / Women’s EuroBasket / EuroCup Women, FIBA LiveStats / Genius Sports, EuroLeague, La Boulangère Wonderligue (France), PLK or NBA.com game URL. CourtIQ detects the source, validates the box score and play-by-play when available, calculates team and player analytics, saves the game and creates a reusable report.</p><div class="importFields"><input id="boxUrl" placeholder="ibasketball.co.il/match/... · fibalivestats.../pbp.html · basket.co.il/... · fiba.basketball/... · euroleaguebasketball.net/... · basketlfb.com/.../match/... · plk.pl/mecz/... · nba.com/game/.../box-score"></div><div class="schema">${signed?"SECURE CLUB SESSION · Game will be saved to the Ashdod workspace.":"SIGN IN REQUIRED · Database imports are available only inside a club session."}</div><div id="urlStatus" class="impStatus"></div><button id="runUrl" class="runImport" ${signed?"":"disabled"}>IMPORT · VERIFY · SAVE</button></div>`;
  document.body.appendChild(modal); modal.querySelector(".modalX").onclick=()=>modal.remove(); modal.onclick=e=>{if(e.target===modal)modal.remove()};
  const womenReady=document.createElement("button"); womenReady.type="button"; womenReady.className="importBtn secondaryAction tomorrowSource"; womenReady.textContent="23/09 · Maccabi Haifa vs Bnei Yehuda";
  womenReady.onclick=()=>{modal.querySelector("#boxUrl").value="https://ibasketball.co.il/match/x99002-2/";modal.querySelector("#urlStatus").textContent="Official game link selected. Import after the federation publishes the final box score.";};
  modal.querySelector(".schema").insertAdjacentElement("afterend",womenReady);
  const euroCup=document.createElement("button"); euroCup.type="button"; euroCup.className="importBtn secondaryAction tomorrowSource"; euroCup.textContent="EuroCup Women 2026/27 · FIBA";
  euroCup.onclick=()=>{modal.querySelector("#boxUrl").value="https://www.fiba.basketball/en/events/eurocup-women-26-27/games/135266-ASHD-DSK";modal.querySelector("#urlStatus").textContent="EuroCup Women selected. The official FIBA Boxscore can be imported after the game is final.";};
  womenReady.insertAdjacentElement("afterend",euroCup);
  const euroBasket=document.createElement("button");euroBasket.type="button";euroBasket.className="importBtn secondaryAction tomorrowSource";
  euroBasket.textContent="מוקדמות יורובאסקט נשים 2027 · FIBA Women’s EuroBasket Qualifiers";
  euroBasket.onclick=()=>{
    const url="https://www.fiba.basketball/en/events/fiba-womens-eurobasket-2027-qualifiers";
    modal.querySelector("#boxUrl").value=url;
    showFibaEvent(modal.querySelector("#urlStatus"),fibaEventFromUrl(url));
  };
  euroCup.insertAdjacentElement("afterend",euroBasket);
  const israel = document.createElement("button");
  israel.type = "button";
  israel.className = euroBasket.className;
  israel.textContent = "נבחרת ישראל · מוקדמות גביע העולם 2027";
  israel.onclick = () => {
    const input = modal.querySelector("#boxUrl");
    input.value = "https://www.fiba.basketball/en/events/fiba-basketball-world-cup-2027-european-qualifiers/teams/israel";
    input.dispatchEvent(new Event("input", {bubbles:true}));
  };
  euroBasket.insertAdjacentElement("afterend",israel);
  modal.querySelector("#boxUrl").addEventListener("input",()=>{
    const status=modal.querySelector("#urlStatus"),event=fibaEventFromUrl(modal.querySelector("#boxUrl").value.trim());
    if(event) showFibaEvent(status,event);else status.textContent="";
  });
  modal.querySelector("#runUrl").onclick=async()=>{const status=modal.querySelector("#urlStatus"),url=modal.querySelector("#boxUrl").value.trim(),btn=modal.querySelector("#runUrl");try{if(!url)throw new Error("Paste an official IBBA, FIBA LiveStats / Genius Sports, basket.co.il, FIBA, EuroLeague, La Boulangère Wonderligue (France), PLK or NBA.com game URL.");const event=fibaEventFromUrl(url);if(event){showFibaEvent(status,event);return;}setBusy(btn,true,"IMPORTING…");status.textContent="Fetching official source → validating totals → calculating → saving…";const body=await window.CourtIQData.importOfficialGame(url);const key="db_"+body.game_id;games[key]={...body.ui,_dbId:body.game_id};active=key;modal.remove();render();window.scrollTo(0,0);}catch(e){status.textContent=e.message;setBusy(btn,false);}};
}

async function openCompare(){
  const modal=document.createElement("div"); modal.className="modal";
  modal.innerHTML=`<div class="modalCard compareModal"><button class="modalX">×</button><small class="eyebrow">COURTIQ TEAM COMPARISON</small><h2>Compare Teams</h2><p>Choose a league, then compare teams using only saved verified games.</p>
    <div class="importFields"><label>LEAGUE</label><select id="teamLeague"></select><label>TEAM A</label><select id="teamA"></select><label>TEAM B</label><select id="teamB"></select></div>
    <div id="compareStatus" class="impStatus"></div><div id="compareOut"></div><button id="runCompare" class="runImport">COMPARE</button></div>`;
  document.body.appendChild(modal); modal.querySelector(".modalX").onclick=()=>modal.remove(); modal.onclick=e=>{if(e.target===modal)modal.remove();};
  const entries=productGameEntries();
  const comps=[...new Set(entries.map(([,g])=>g.comp).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
  const league=modal.querySelector("#teamLeague"),status=modal.querySelector("#compareStatus");
  if(!comps.length){status.textContent="No verified imported leagues are available yet.";return;}
  league.innerHTML=comps.map(x=>`<option value="${htmlEsc(x)}">${htmlEsc(x)}</option>`).join("");
  const gamesFor=()=>entries.filter(([,g])=>g.comp===league.value);
  const fillTeams=()=>{
    const teams=[...new Set(gamesFor().flatMap(([,g])=>[g.home,g.away]).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
    ["teamA","teamB"].forEach(id=>modal.querySelector("#"+id).innerHTML=teams.map(t=>`<option value="${htmlEsc(t)}">${htmlEsc(t)}</option>`).join(""));
    if(teams.length>1)modal.querySelector("#teamB").selectedIndex=1;
    status.textContent=teams.length<2?"This league needs at least two imported teams for comparison.":"";
  };
  league.onchange=()=>{fillTeams();modal.querySelector("#compareOut").innerHTML="";}; fillTeams();
  const num=v=>Number(v||0), avg=(arr,k)=>arr.length?Math.round(arr.reduce((s,x)=>s+num(x[k]),0)/arr.length*10)/10:0;
  const sample=team=>gamesFor().filter(([,g])=>g.home===team||g.away===team).map(([,g])=>{
    const home=g.home===team, pts=home?g.hs:g.as, opp=home?g.as:g.hs;
    const metrics=Object.fromEntries((g.metrics||[]).map(x=>[x[0],parseFloat(String(home?x[1]:x[2]).replace("%",""))||0]));
    return {pts,opp,pace:metrics["Pace"],poss:metrics["Estimated Possessions"],efg:metrics["eFG%"],tov:metrics["TOV%"],orb:metrics["ORB%"],ftr:metrics["FTr"]};
  });
  modal.querySelector("#runCompare").onclick=()=>{
    const ta=modal.querySelector("#teamA").value,tb=modal.querySelector("#teamB").value;
    if(!ta||!tb||ta===tb){status.textContent="Choose two different teams.";return;}
    const A=sample(ta),B=sample(tb), metrics=[["Games",A.length,B.length],["Points / Game",avg(A,"pts"),avg(B,"pts")],["Opponent PTS / Game",avg(A,"opp"),avg(B,"opp")],["Pace",avg(A,"pace"),avg(B,"pace")],["Possessions",avg(A,"poss"),avg(B,"poss")],["eFG%",avg(A,"efg"),avg(B,"efg")],["TOV%",avg(A,"tov"),avg(B,"tov")],["ORB%",avg(A,"orb"),avg(B,"orb")],["FTr",avg(A,"ftr"),avg(B,"ftr")]];
    modal.querySelector("#compareOut").innerHTML=`<div class="compareHead"><b>${htmlEsc(ta)}</b><span>${A.length} games</span><b>${htmlEsc(tb)}</b><span>${B.length} games</span></div><table class="stats compareTable"><tr><th>Metric</th><th>${htmlEsc(ta)}</th><th>${htmlEsc(tb)}</th></tr>${metrics.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</table><div class="insight">DATA CONFIRMED · ${htmlEsc(league.value)} only · Saved imported games only.</div>`;status.textContent="";
  };
}

function openAccount(mode="signin"){
  const data=window.CourtIQData;
  const modal=document.createElement("div");modal.className="modal";
  const signed=data?.isSignedIn();
  const inviteFromUrl=new URLSearchParams(location.search).get("invite")||"";
  let view=inviteFromUrl?"activate":mode;

  const shell=()=>`<div class="modalCard accountModal"><button class="modalX">×</button>
    <small class="eyebrow">COURTIQ · SECURE CLUB ACCESS</small>
    <div id="accountBody"></div>
  </div>`;
  modal.innerHTML=shell();
  document.body.appendChild(modal);
  modal.querySelector(".modalX").onclick=()=>modal.remove();
  modal.onclick=e=>{if(e.target===modal)modal.remove()};

  const draw=()=>{
    const body=modal.querySelector("#accountBody");
    if(view==="reset"){
      body.innerHTML=`<h2>Set New Password</h2>
        <p>Create a new password for your CourtIQ account.</p>
        <div class="importFields">
          <input id="newPassword" type="password" autocomplete="new-password" placeholder="New password · 10+ characters">
          <input id="confirmPassword" type="password" autocomplete="new-password" placeholder="Confirm new password">
        </div>
        <div id="accountStatus" class="impStatus"></div>
        <button id="savePassword" class="runImport">UPDATE PASSWORD</button>
        <div class="schema">The recovery link is verified by Supabase Auth. CourtIQ never stores your password.</div>`;
      body.querySelector("#savePassword").onclick=async()=>{
        const status=body.querySelector("#accountStatus"),p=body.querySelector("#newPassword").value,c=body.querySelector("#confirmPassword").value;
        try{
          if(p.length<10) throw new Error("Password must contain at least 10 characters.");
          if(p!==c) throw new Error("Passwords do not match.");
          status.textContent="Updating password…";
          await data.updatePassword(p);
          status.textContent="Password updated securely.";
          setTimeout(()=>{modal.remove();render();openAccount();},500);
        }catch(e){status.textContent=e.message}
      };
      return;
    }

    if(signed){
      const ownerId="10fa3b29-4acd-4fcf-9784-1117b510332c",isOwner=data.user()?.id===ownerId;
      const leagueOptions=["Israel Women · IBBA","EuroCup Women · FIBA","Women’s EuroBasket 2027 Qualifiers · FIBA","EuroLeague 2026/27","EuroCup 2026/27","Winner League","Poland · Eurobasket"];
      body.innerHTML=`<h2>Club Account</h2><p>Signed in as <b>${data.user()?.email||"club user"}</b>. ${isOwner?"OWNER · Full league access":"Select up to 2 leagues."}</p>
        <div class="importFields"><label>LEAGUE ACCESS</label><div id="leagueChecks">${leagueOptions.map(x=>`<label class="leagueChoice"><input type="checkbox" value="${htmlEsc(x)}" ${isOwner?"disabled":""}> ${htmlEsc(x)}</label>`).join("")}</div></div>
        <div id="leagueAccessNow" class="schema">Loading access…</div><div id="accountStatus" class="impStatus"></div>
        ${isOwner?"":'<button id="saveLeagues" class="runImport">SAVE LEAGUES</button>'}<button id="loadClub" class="accountSecondary">TEST CLUB ACCESS</button><button id="signOut" class="accountSecondary">SIGN OUT</button>`;
      const accessBox=body.querySelector("#leagueAccessNow"),checks=[...body.querySelectorAll("#leagueChecks input")];
      data.competitionAccess().then(rows=>{const selected=rows.map(x=>x.competition);checks.forEach(x=>x.checked=isOwner||selected.includes(x.value));accessBox.textContent=isOwner?"Full access to all leagues.":selected.length?"Current access: "+selected.join(" · "):"No league selected yet.";});
      if(!isOwner)body.querySelector("#saveLeagues").onclick=async()=>{const status=body.querySelector("#accountStatus"),selected=checks.filter(x=>x.checked).map(x=>x.value);try{if(selected.length>2)throw new Error("Choose a maximum of 2 leagues.");status.textContent="Saving league access…";await data.setCompetitions(selected);accessBox.textContent=selected.length?"Current access: "+selected.join(" · "):"No league selected yet.";status.textContent="League access saved.";await syncProductData();render();}catch(e){status.textContent=e.message}};
      body.querySelector("#loadClub").onclick=async()=>{
        const status=body.querySelector("#accountStatus");status.textContent="Checking secure club workspace…";
        try{const x=await syncProductData(),w=x.workspace;status.textContent=`Connected · ${w.club.name} · ${w.clubPlayers.length} player records · ${w.games.length} saved games`;}
        catch(e){status.textContent=e.message}
      };
      body.querySelector("#signOut").onclick=()=>{data.signOut();modal.remove();render();};
      return;
    }

    if(view==="activate"){
      body.innerHTML=`<h2>Activate Pilot Account</h2>
        <p>Maccabi Bnot Ashdod · 2026–27 Pilot. Use the one-time CourtIQ invitation to create a secure club account.</p>
        <div class="importFields">
          <input id="pilotEmail" type="email" autocomplete="username" placeholder="Email">
          <input id="pilotPassword" type="password" autocomplete="new-password" placeholder="Password · 10+ characters">
          <input id="pilotInvite" type="text" autocomplete="off" placeholder="Pilot invitation code" value="${inviteFromUrl.replace(/"/g,"&quot;")}">
        </div>
        <div id="accountStatus" class="impStatus"></div>
        <button id="activatePilot" class="runImport">CREATE PILOT ACCOUNT</button>
        <button id="showSignIn" class="accountSecondary">I ALREADY HAVE AN ACCOUNT</button>
        <div class="schema">One-time activation only. The invitation is invalidated after the account is created.</div>`;
      body.querySelector("#showSignIn").onclick=()=>{view="signin";draw();};
      body.querySelector("#activatePilot").onclick=async()=>{
        const status=body.querySelector("#accountStatus");
        const email=body.querySelector("#pilotEmail").value.trim();
        const password=body.querySelector("#pilotPassword").value;
        const invite=body.querySelector("#pilotInvite").value.trim();
        try{
          if(!email||!password||!invite) throw new Error("Enter email, password and pilot invitation code.");
          status.textContent="Creating secure pilot account…";
          const created=await data.createPilotAccount(email,password,invite);
          status.textContent=`Account created for ${created.invitee_name}. Signing in…`;
          await data.signIn(email,password);
          await syncProductData();
          history.replaceState({},document.title,location.pathname);
          modal.remove();render();openPilotDashboard();
        }catch(e){status.textContent=e.message}
      };
      return;
    }

    body.innerHTML=`<h2>Sign in to CourtIQ</h2>
      <p>Use your provisioned pilot account to load Maccabi Bnot Ashdod data from the database.</p>
      <div class="importFields"><input id="loginEmail" type="email" autocomplete="username" placeholder="Email"><input id="loginPassword" type="password" autocomplete="current-password" placeholder="Password"></div>
      <div id="accountStatus" class="impStatus"></div>
      <button id="signIn" class="runImport">SIGN IN</button>
      <button id="forgotPassword" class="accountSecondary">FORGOT PASSWORD?</button>
      <button id="showActivate" class="accountSecondary">ACTIVATE PILOT INVITE</button>
      <div class="schema">Pilot access is club-scoped. Password recovery is handled securely by Supabase Auth.</div>`;
    body.querySelector("#showActivate").onclick=()=>{view="activate";draw();};
    body.querySelector("#forgotPassword").onclick=()=>{
      body.innerHTML=`<h2>Reset Password</h2><p>Enter your CourtIQ account email. If an account exists, you will receive a secure reset link.</p><div class="importFields"><input id="resetEmail" type="email" autocomplete="email" placeholder="Email"></div><div id="accountStatus" class="impStatus"></div><button id="sendReset" class="runImport">SEND RESET LINK</button><button id="backSignIn" class="accountSecondary">BACK TO SIGN IN</button><div class="schema">For security, CourtIQ does not reveal whether an email address is registered.</div>`;
      body.querySelector("#backSignIn").onclick=()=>{view="signin";draw();};
      body.querySelector("#sendReset").onclick=async()=>{
        const status=body.querySelector("#accountStatus"),email=body.querySelector("#resetEmail").value.trim();
        try{if(!email)throw new Error("Enter your email address.");status.textContent="Sending secure reset link…";await data.requestPasswordReset(email);status.textContent="If this email is registered, a password reset link has been sent.";}
        catch(e){status.textContent="Could not send the reset link. Please try again.";}
      };
    };
    body.querySelector("#signIn").onclick=async()=>{
      const status=body.querySelector("#accountStatus");
      const email=body.querySelector("#loginEmail").value.trim(),password=body.querySelector("#loginPassword").value;
      try{
        if(!email||!password) throw new Error("Enter email and password.");
        status.textContent="Signing in…";await data.signIn(email,password);
        status.textContent="Connected securely.";await syncProductData();modal.remove();render();openPilotDashboard();
      }catch(e){status.textContent=e.message}
    };
  };
  draw();
}


function openPilotDashboard(){
  const modal=document.createElement("div"); modal.className="modal";
  const stored=productGameEntries().map(([,g])=>g);
  const verified=stored.filter(g=>String(g.sourceLabel||"").includes("CONFIRMED")).length;
  const playerCount=window.CourtIQPlayers?.players?.length||0;
  const signedIn=window.CourtIQData?.isSignedIn();
  modal.innerHTML=`<div class="modalCard productHome"><button class="modalX">×</button>
    <div class="productHero"><div><small class="eyebrow">COURTIQ · CLUB INTELLIGENCE</small><h2>Maccabi Bnot Ashdod</h2><p>2026–27 Pilot Workspace · Israel WBL + FIBA EuroCup Women + EuroLeague</p></div><div class="pilotBadge"><span>● PILOT ACTIVE</span><b>BUILD 120</b></div></div>
    <div class="productStats">
      <div><small>GAME LIBRARY</small><b>${stored.length}</b><span>${verified} verified imports</span></div>
      <div><small>SCOUTING PLAYERS</small><b>${playerCount}</b><span>verified source samples</span></div>
      <div><small>REPORT ENGINE</small><b>ACTIVE</b><span>game → report workflow</span></div>
      <div><small>CLUB DATABASE</small><b>${signedIn?"CONNECTED":"LOCKED"}</b><span>${signedIn?"secure session active":"sign in for live data"}</span></div>
    </div>
    <h3 class="productSectionTitle">Club Workflow</h3>
    <div class="productModules">
      <button data-product-action="games"><span>01</span><div><b>Games</b><small>Game library, verified imports and analysis</small></div><i>→</i></button>
      <button data-product-action="import"><span>02</span><div><b>Import Game</b><small>Official source → validate → calculate → save</small></div><i>→</i></button>
      <button data-product-action="players"><span>03</span><div><b>Player Intelligence</b><small>Scouting profiles with deterministic metrics</small></div><i>→</i></button>
      <button data-product-action="compare"><span>04</span><div><b>Compare Players</b><small>Side-by-side samples without arbitrary scoring</small></div><i>→</i></button>
      <button data-product-action="opponent"><span>05</span><div><b>Opponent Scouting</b><small>Stored-game signals and video questions</small></div><i>→</i></button>
      <button data-product-action="report"><span>06</span><div><b>Game Report</b><small>Consistent evidence-first report for the active game</small></div><i>→</i></button>
    </div>
    <button id="dashboardAccount" class="dashboardAccount">${signedIn?"RUN PRODUCT HEALTH CHECK":"CONNECT CLUB DATABASE"}</button><div id="dashboardDataStatus" class="impStatus"></div><div class="productTrust"><b>COURTIQ ANALYSIS STANDARD</b><span>DATA → FINDING → INTERPRETATION → VIDEO VERIFICATION</span><small>Box-score evidence never becomes tactical causation without supporting video.</small></div>
  </div>`;
  document.body.appendChild(modal);
  modal.querySelector(".modalX").onclick=()=>modal.remove();
  modal.onclick=e=>{if(e.target===modal)modal.remove()};
  modal.querySelector("#dashboardAccount").onclick=async()=>{if(!window.CourtIQData?.isSignedIn()){modal.remove();openAccount();return;}const status=modal.querySelector("#dashboardDataStatus");status.textContent="Running secure product checks…";try{const h=await window.CourtIQData.productHealth();const c=h.checks;status.innerHTML=`<b>LIVE PRODUCT HEALTH</b> · ${h.counts.games} games · ${h.counts.reports} reports · roster ${h.counts.roster} · scouting ${h.counts.scouting}<br>${c.secureWorkspace?"✓":"×"} secure workspace · ${c.realGameImported?"✓":"○"} real game · ${c.importValidated?"✓":"○"} validated import · ${c.reportPersisted?"✓":"○"} saved report · ${c.rosterLoaded?"✓":"○"} roster`;await syncProductData();}catch(e){status.textContent=e.message}};
  modal.querySelectorAll("[data-product-action]").forEach(btn=>btn.onclick=()=>{
    const action=btn.dataset.productAction; modal.remove();
    if(action==="games") openGameLibrary();
    if(action==="import") openAutoImport();
    if(action==="players") window.CourtIQPlayers?.openPlayers();
    if(action==="compare") window.CourtIQPlayers?.openPlayerCompare();
    if(action==="opponent") openOpponentScout();
    if(action==="report") openFullReport();
  });
}

async function openGameLibrary(){
  let syncError="";if(window.CourtIQData?.isSignedIn()){try{await syncProductData();}catch(e){syncError=e.message;}}
  const modal=document.createElement("div");modal.className="modal";
  const items=productGameEntries();
  const categoryFor=(g)=>{
    const provider=String(g._provider||"").toUpperCase(),comp=String(g.comp||"").toLowerCase();
    if(provider==="EUROBASKET_POLAND"||comp.includes("poland · eurobasket")) return {key:"poland",label:"Poland · Eurobasket"};
    if(provider==="EUROCUP"||(comp.includes("eurocup")&&!comp.includes("women"))) return {key:"eurocupmen",label:"EuroCup · Euroleague Basketball"};
    if(provider==="EUROLEAGUE"||comp.includes("euroleague")) return {key:"euroleague",label:"EuroLeague · Euroleague Basketball"};
    if((/women[’'s\s-]*eurobasket/.test(comp)&&comp.includes("qualifiers"))||/fiba-womens-eurobasket-2027-qualifiers/.test(String(g.sourceUrl||""))) return {key:"womenseurobasketqualifiers",label:"Women’s EuroBasket Qualifiers · FIBA"};
    if(/women[’'s\s-]*eurobasket/.test(comp)||/fiba-womens-eurobasket/.test(String(g.sourceUrl||""))) return {key:"womenseurobasket",label:"Women’s EuroBasket · FIBA"};
    if(comp.includes("eurocup women")) return {key:"eurocup",label:"EuroCup Women · FIBA"};
    if((provider==="FIBA"&&/world cup.*european qualifiers/.test(comp))||/fiba-basketball-world-cup-2027-european-qualifiers/.test(String(g.sourceUrl||""))) return {key:"worldcupqualifiers",label:"World Cup 2027 European Qualifiers · FIBA"};
    if(provider==="FIBA") return {key:"fiba",label:"FIBA · International Competitions"};
    if(provider==="IBBA"||comp.includes("athena")||comp.includes("women")) return {key:"women",label:"Israel Women · IBBA"};
    if(provider==="WINNER_LEAGUE"||comp.includes("winner")) return {key:"men",label:"Men's Competitions"};
    return {key:"other",label:"Other Games"};
  };
  const privilegedEmail="ofirdad12345@gmail.com";
  const privilegedUserId="10fa3b29-4acd-4fcf-9784-1117b510332c";
  const currentEmail=String(window.CourtIQData?.user()?.email||window.CourtIQData?.user()?.user_metadata?.email||"").trim().toLowerCase();
  const currentUserId=String(window.CourtIQData?.user()?.id||"");
  const ownerAccess=window.CourtIQData?.isSignedIn() && (currentUserId===privilegedUserId || currentEmail===privilegedEmail);
  const grouped=new Map([
    ["women",{label:"Israel Women · IBBA",items:[]}],
    ["eurocup",{label:"EuroCup Women · FIBA",items:[]}],
    ["womenseurobasketqualifiers",{label:"Women’s EuroBasket Qualifiers · FIBA",items:[]}],
    ["womenseurobasket",{label:"Women’s EuroBasket · FIBA",items:[]}],
    ["worldcupqualifiers",{label:"World Cup 2027 European Qualifiers · FIBA",items:[]}],
    ["fiba",{label:"FIBA · International Competitions",items:[]}],
    ...(ownerAccess?[["euroleague",{label:"EuroLeague · Euroleague Basketball",items:[]}],["eurocupmen",{label:"EuroCup · Euroleague Basketball",items:[]}],["poland",{label:"Poland · Eurobasket",items:[]}],["men",{label:"Winner Cup · Men's Competitions",items:[]}]]:[]),
    ["other",{label:"Other Games",items:[]}]
  ]);
  for(const entry of items){
    const cat=categoryFor(entry[1]);
    if((cat.key==="euroleague"||cat.key==="eurocupmen"||cat.key==="poland"||cat.key==="men")&&!ownerAccess) continue;
    grouped.get(cat.key)?.items.push(entry);
  }
  const card=([key,g])=>`<button class="gameLibraryCard" data-library-game="${key}">
    <div><span class="libraryStatus">${g.sourceLabel?.includes("CONFIRMED")?"● DATA CONFIRMED":"● COURTIQ DATA"}</span><small>${htmlEsc(g.comp||"Competition")} · ${htmlEsc(g.date||"")}</small></div>
    <h3>${htmlEsc(g.home)} <b>${htmlEsc(g.hs)}–${htmlEsc(g.as)}</b> ${htmlEsc(g.away)}</h3>
    <footer><span>OPEN ANALYSIS</span><b>→</b></footer>
  </button>`;
  const sections=[...grouped.values()].map(group=>`<section class="gameLibraryTopic"><h3 class="productSectionTitle">${htmlEsc(group.label)} <small>· ${group.items.length} games</small></h3>${group.items.length?`<div class="gameLibraryGrid">${group.items.map(card).join("")}</div>`:`<div class="productEmpty"><b>NO SAVED GAMES YET</b><span>Imported games for this competition will appear here automatically.</span></div>`}</section>`).join("");
  modal.innerHTML=`<div class="modalCard compareModal gameLibrary"><button class="modalX">×</button>
    <small class="eyebrow">MACCABI BNOT ASHDOD · PILOT</small><h2>Games</h2>
    <p>Saved games are restored from the club database and organized automatically by competition/source.</p>
    <div class="libraryTop"><div><small>GAMES AVAILABLE</small><b>${items.length}</b></div><div><small>WORKFLOW</small><b>Import → Verify → Save → Analyze</b></div><button id="libraryImport" class="runImport">IMPORT GAME</button></div>
    ${sections}
    ${syncError?`<div class="insight warning">DATABASE · ${htmlEsc(syncError)}</div>`:""}<div class="insight">PILOT RULE · Tactical conclusions remain separate from verified box-score findings until video evidence is available.</div>
  </div>`;
  document.body.appendChild(modal);
  modal.querySelector(".modalX").onclick=()=>modal.remove();
  modal.onclick=e=>{if(e.target===modal)modal.remove()};
  modal.querySelector("#libraryImport").onclick=()=>{modal.remove();openAutoImport();};
  modal.querySelectorAll("[data-library-game]").forEach(btn=>btn.onclick=()=>{active=btn.dataset.libraryGame;modal.remove();render();window.scrollTo(0,0);});
}
function openAutoImport(){
  const modal=document.createElement("div"); modal.className="modal";
  modal.innerHTML=`<div class="modalCard"><button class="modalX">×</button><small class="eyebrow">COURTIQ · AUTOMATIC GAME IMPORT</small><h2>Automatic Import Center</h2><p>Import an official game once and CourtIQ runs the verified pipeline: source validation → deterministic metrics → game library → scouting/report outputs.</p><div class="workflowSteps"><b>1 · OFFICIAL SOURCE</b><span>IBBA · Winner League · FIBA · EuroLeague · PLK</span><b>2 · VERIFY</b><span>Basketball totals validation</span><b>3 · CALCULATE</b><span>eFG%, TS%, TOV%, ORB%, FTr, possessions</span><b>4 · SAVE</b><span>Reusable team/game intelligence</span></div><div class="insight warning">CURRENT V1: automatic after an official URL is supplied. Schedule-wide discovery/sync is not enabled yet.</div><button id="autoGo" class="runImport">IMPORT OFFICIAL GAME</button></div>`;
  document.body.appendChild(modal); modal.querySelector(".modalX").onclick=()=>modal.remove();
  modal.querySelector("#autoGo").onclick=()=>{modal.remove();openUrlImport();};
}
// Season intelligence is based on persisted imports only. Bundled demonstrations
// and browser-local CSVs must never be presented as official season history.
function officialSeasonGames(){
  return Object.entries(games).filter(([key,g])=>key.startsWith("db_")&&g?._dbId&&g.home&&g.away)
    .map(([,g])=>g).sort((a,b)=>{
      const date=g=>{const t=Date.parse(g.date||"");return Number.isFinite(t)?t:0;};
      return date(a)-date(b)||String(a._dbId).localeCompare(String(b._dbId));
    });
}
function localTeamGames(team){return officialSeasonGames().filter(g=>g.home===team||g.away===team);}
function oneDecimal(n){return Math.round(n*10)/10}
function buildSeasonMemory(){
  const all=officialSeasonGames();
  const teams=[...new Set(all.flatMap(g=>[g.home,g.away]).filter(Boolean))].sort();
  const memory=teams.map(team=>{const rows=all.map(g=>teamSnapshot(g,team)).filter(Boolean);const recent=rows.slice(-5),previous=rows.slice(-10,-5),delta=key=>{const a=avgFinite(recent,key),b=avgFinite(previous,key);return a!=null&&b!=null?oneDecimal(a-b):null;};return {team,games:rows.length,recent:recent.length,pf:avgFinite(recent,"pf"),pa:avgFinite(recent,"pa"),efg:avgFinite(recent,"efg"),tov:avgFinite(recent,"tov"),orb:avgFinite(recent,"orb"),net:avgFinite(recent,"net"),pace:avgFinite(recent,"pace"),delta:{pf:delta("pf"),efg:delta("efg"),tov:delta("tov"),orb:delta("orb"),net:delta("net")},rows};});
  return {games:all.length,teams:memory};
}
async function openSeasonMemory(){
  let syncError="";if(window.CourtIQData?.isSignedIn()){try{await syncProductData();}catch(e){syncError=e.message;}}
  if(window.CourtIQSeasonWorkbench){const workspace=window.CourtIQSeasonWorkbench.open(Object.entries(games),{mode:'team',demos:Object.entries(games).filter(([key])=>['g1','g2'].includes(key)),onGame:key=>{active=key;render();window.scrollTo(0,0);}});if(syncError){const note=document.createElement('p');note.className='insight warning';note.textContent='Workspace refresh failed: '+syncError;workspace.modal.querySelector('.seasonScope').appendChild(note);}return;}
  const memory=buildSeasonMemory(),modal=document.createElement("div");modal.className="modal";
  const cards=memory.teams.map(t=>{const trend=(v,inverse=false)=>v==null?"—":((v>0)!==inverse?"↑ ":"↓ ")+Math.abs(v);return `<div class="card box"><h3>${htmlEsc(t.team)}</h3><div class="reportKpis"><div><small>GAMES</small><b>${t.games}</b></div><div><small>LAST 5 PTS</small><b>${t.pf??"—"}</b><span>${trend(t.delta.pf)}</span></div><div><small>eFG%</small><b>${t.efg??"—"}${t.efg!=null?"%":""}</b><span>${trend(t.delta.efg)}</span></div><div><small>TOV%</small><b>${t.tov??"—"}${t.tov!=null?"%":""}</b><span>${trend(t.delta.tov,true)}</span></div><div><small>ORB%</small><b>${t.orb??"—"}${t.orb!=null?"%":""}</b><span>${trend(t.delta.orb)}</span></div><div><small>NET</small><b>${t.net??"—"}</b><span>${trend(t.delta.net)}</span></div></div><button class="runImport" data-memory-team="${htmlEsc(t.team)}">COACH INTELLIGENCE</button></div>`;}).join("");
  modal.innerHTML=`<div class="modalCard compareModal gameLibrary"><button class="modalX">×</button><small class="eyebrow">COURTIQ · SEASON MEMORY ENGINE</small><h2>Season Memory</h2><p>Every official imported game becomes reusable team memory. CourtIQ compares recent form with the previous sample and turns verified changes into coaching questions.</p><div class="libraryTop"><div><small>OFFICIAL GAMES</small><b>${memory.games}</b></div><div><small>TEAMS REMEMBERED</small><b>${memory.teams.length}</b></div><div><small>MEMORY WINDOW</small><b>LAST 5 vs PREVIOUS 5</b></div></div><div class="gameLibraryGrid">${cards||'<div class="productEmpty"><b>NO SEASON MEMORY YET</b><span>Import official games to start building the season memory automatically.</span></div>'}</div>${syncError?`<div class="insight warning">DATABASE · ${htmlEsc(syncError)}</div>`:""}<div id="memoryIntel"></div><div class="metricNote">Only stored official data is remembered. CourtIQ does not fill missing games or invent tactical causes.</div></div>`;
  document.body.appendChild(modal);modal.querySelector(".modalX").onclick=()=>modal.remove();modal.onclick=e=>{if(e.target===modal)modal.remove();};
  modal.querySelectorAll("[data-memory-team]").forEach(btn=>btn.onclick=()=>{const t=memory.teams.find(x=>x.team===btn.dataset.memoryTeam);const changes=[["Scoring",t.delta.pf,false],["Shot efficiency",t.delta.efg,false],["Ball security",t.delta.tov,true],["Offensive rebounding",t.delta.orb,false],["Net Rating",t.delta.net,false]].filter(x=>x[1]!=null).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));modal.querySelector("#memoryIntel").innerHTML=`<section class="card takeaways"><div class="sectionhead"><h3>COACH INTELLIGENCE · ${htmlEsc(t.team)}</h3><small>${t.games} GAME MEMORY</small></div>${changes.length?`<div class="findings">${changes.slice(0,3).map((x,i)=>`<div class="finding"><div class="num">${i+1}</div><b>${x[0]}</b><p>${x[1]>0?"+":""}${x[1]} vs previous five-game sample</p><em>→ ${x[2]?"Check whether the reduction is stable and what possessions drove it.":"Review the possessions behind this change before treating it as a tactical tendency."}</em></div>`).join("")}</div>`:'<div class="insight warning">Ten stored games are needed for a full five-versus-five comparison.</div>'}<div class="videoList"><div class="videoItem"><span>1</span>Verify the largest statistical change on full-game video.</div><div class="videoItem"><span>2</span>Separate opponent/context effects from repeatable team behavior.</div><div class="videoItem"><span>3</span>Use the next game to test whether the trend persists.</div></div></section>`;});
}
function buildPlayerMemory(){
  const all=officialSeasonGames(),map=new Map();
  all.forEach(g=>[["home",g.home],["away",g.away]].forEach(([side,team])=>(g.players?.[side]||[]).forEach(p=>{const key=team+"::"+p.name;if(!map.has(key))map.set(key,{team,name:p.name,games:[]});map.get(key).games.push({date:g.date||"—",opponent:g[side==="home"?"away":"home"],minutes:Number(p.minutes),points:Number(p.points),rebounds:Number(p.rebounds),ast:Number(p.ast),tov:Number(p.tov),efg:Number(p.efg),ts:Number(p.ts),usage:Number(p.play_end_share),impact:Number(p.box_impact_per_40),threeRate:Number(p.three_pa_rate)});})));
  const avg=(a,k)=>{const v=a.map(x=>x[k]).filter(x=>x!==null&&x!==undefined&&x!=="").map(Number).filter(Number.isFinite);return v.length?oneDecimal(v.reduce((s,n)=>s+n,0)/v.length):null;};
  return [...map.values()].map(x=>{x.games.sort((a,b)=>(Date.parse(a.date)||0)-(Date.parse(b.date)||0));const recent=x.games.slice(-4),prev=x.games.slice(-8,-4),delta=k=>{const a=avg(recent,k),b=avg(prev,k);return a!=null&&b!=null?oneDecimal(a-b):null;};return {...x,recent,prev,avg:{minutes:avg(recent,"minutes"),points:avg(recent,"points"),rebounds:avg(recent,"rebounds"),ast:avg(recent,"ast"),tov:avg(recent,"tov"),efg:avg(recent,"efg"),ts:avg(recent,"ts"),usage:avg(recent,"usage"),impact:avg(recent,"impact")},delta:{minutes:delta("minutes"),points:delta("points"),efg:delta("efg"),ts:delta("ts"),usage:delta("usage"),impact:delta("impact"),tov:delta("tov")}};}).sort((a,b)=>b.games.length-a.games.length||a.name.localeCompare(b.name));
}
async function openPlayerMemory(){
  let syncError="";if(window.CourtIQData?.isSignedIn()){try{await syncProductData();}catch(e){syncError=e.message;}}
  if(window.CourtIQSeasonWorkbench){const workspace=window.CourtIQSeasonWorkbench.open(Object.entries(games),{mode:'player',demos:Object.entries(games).filter(([key])=>['g1','g2'].includes(key)),onGame:key=>{active=key;render();window.scrollTo(0,0);}});if(syncError){const note=document.createElement('p');note.className='insight warning';note.textContent='Workspace refresh failed: '+syncError;workspace.modal.querySelector('.seasonScope').appendChild(note);}return;}
  const players=buildPlayerMemory(),modal=document.createElement("div");modal.className="modal";
  const signal=p=>{if(p.recent.length<4||p.prev.length<4)return null;const d=p.delta,vals=[["Scoring",d.points],["eFG%",d.efg],["TS%",d.ts],["Involvement",d.usage],["Impact/40",d.impact],["Minutes",d.minutes]].filter(x=>x[1]!=null).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));return vals[0]||null;};
  const cards=players.map(p=>{const s=signal(p),alert=s&&Math.abs(s[1])>=5;return `<div class="card box"><small>${htmlEsc(p.team)}</small><h3>${htmlEsc(p.name)}</h3><div class="reportKpis"><div><small>GAMES</small><b>${p.games.length}</b></div><div><small>MIN · L4</small><b>${p.avg.minutes??"—"}</b></div><div><small>PTS · L4</small><b>${p.avg.points??"—"}</b></div><div><small>eFG%</small><b>${p.avg.efg??"—"}${p.avg.efg!=null?"%":""}</b></div><div><small>INVOLVEMENT</small><b>${p.avg.usage??"—"}${p.avg.usage!=null?"%":""}</b></div><div><small>IMPACT/40</small><b>${p.avg.impact??"—"}</b></div></div>${s?`<div class="insight ${alert?"warning":""}"><b>${alert?"PROFILE CHANGE DETECTED":"PROFILE WATCH"}</b> · ${s[0]} ${s[1]>0?"+":""}${s[1]} vs previous 4-game sample.</div>`:'<div class="metricNote">Need 8 stored player games for a full 4-vs-4 comparison.</div>'}<button class="runImport" data-player-memory="${htmlEsc(p.team+"::"+p.name)}">PLAYER INTELLIGENCE</button></div>`;}).join("");
  modal.innerHTML=`<div class="modalCard compareModal gameLibrary"><button class="modalX">×</button><small class="eyebrow">COURTIQ · PLAYER MEMORY ENGINE</small><h2>Player Memory</h2><p>Official player box scores become a season-long memory. CourtIQ compares the last four games with the previous four and flags meaningful profile changes without inventing missing data.</p><div class="libraryTop"><div><small>PLAYERS REMEMBERED</small><b>${players.length}</b></div><div><small>COMPARISON</small><b>LAST 4 vs PREVIOUS 4</b></div><div><small>SOURCE</small><b>OFFICIAL PLAYER BOX SCORES</b></div></div><div class="gameLibraryGrid">${cards||'<div class="productEmpty"><b>NO PLAYER MEMORY YET</b><span>Import official games containing player rows to build player memory.</span></div>'}</div>${syncError?`<div class="insight warning">DATABASE · ${htmlEsc(syncError)}</div>`:""}<div id="playerMemoryIntel"></div></div>`;
  document.body.appendChild(modal);modal.querySelector(".modalX").onclick=()=>modal.remove();modal.onclick=e=>{if(e.target===modal)modal.remove();};
  modal.querySelectorAll("[data-player-memory]").forEach(btn=>btn.onclick=()=>{const p=players.find(x=>x.team+"::"+x.name===btn.dataset.playerMemory),metrics=[["Minutes",p.avg.minutes,p.delta.minutes],["Points",p.avg.points,p.delta.points],["eFG%",p.avg.efg,p.delta.efg],["TS%",p.avg.ts,p.delta.ts],["Involvement",p.avg.usage,p.delta.usage],["Impact/40",p.avg.impact,p.delta.impact],["Turnovers",p.avg.tov,p.delta.tov]];modal.querySelector("#playerMemoryIntel").innerHTML=`<section class="card takeaways"><div class="sectionhead"><h3>PLAYER INTELLIGENCE · ${htmlEsc(p.name)}</h3><small>${htmlEsc(p.team)} · ${p.games.length} GAME MEMORY</small></div><table class="stats"><tr><th>Metric</th><th>Last 4</th><th>Change vs previous 4</th></tr>${metrics.map(x=>`<tr><td>${x[0]}</td><td>${x[1]??"—"}${/eFG|TS|Involvement/.test(x[0])&&x[1]!=null?"%":""}</td><td>${x[2]==null?"Need more games":(x[2]>0?"+":"")+x[2]}</td></tr>`).join("")}</table><div class="videoList"><div class="videoItem"><span>1</span>Check whether role/minutes changed before attributing efficiency movement to performance.</div><div class="videoItem"><span>2</span>Review shot quality and creation context behind eFG% / TS% changes.</div><div class="videoItem"><span>3</span>Use involvement as a possession-ending estimate, not a full tracking-based Usage Rate.</div></div><div class="metricNote">Profile-change alerts are descriptive statistical signals. They are not medical, psychological or tactical conclusions.</div></section>`;});
}
function buildConnectedIntelligence(){
  const teamMemory=buildSeasonMemory().teams,players=buildPlayerMemory(),out=[];
  players.forEach(p=>{const team=teamMemory.find(t=>t.team===p.team);if(!team)return;const pairs=[
    {player:"Involvement",pd:p.delta.usage,team:"Net Rating",td:team.delta.net},
    {player:"Scoring",pd:p.delta.points,team:"Scoring",td:team.delta.pf},
    {player:"eFG%",pd:p.delta.efg,team:"Team eFG%",td:team.delta.efg},
    {player:"Turnovers",pd:p.delta.tov,team:"Team TOV%",td:team.delta.tov,inverse:true},
    {player:"Impact/40",pd:p.delta.impact,team:"Net Rating",td:team.delta.net}
  ];pairs.filter(x=>x.pd!=null&&x.td!=null).forEach(x=>{const aligned=x.inverse?(Math.sign(x.pd)!==Math.sign(x.td)):(Math.sign(x.pd)===Math.sign(x.td));const magnitude=Math.abs(x.pd)+Math.abs(x.td);if(magnitude>=4)out.push({...x,name:p.name,club:p.team,aligned,magnitude,playerGames:p.games.length,teamGames:team.games});});});
  return out.sort((a,b)=>b.magnitude-a.magnitude);
}
async function openConnectedIntelligence(){
  let syncError="";if(window.CourtIQData?.isSignedIn()){try{await syncProductData();}catch(e){syncError=e.message;}}
  const signals=buildConnectedIntelligence(),modal=document.createElement("div");modal.className="modal";
  const cards=signals.slice(0,24).map((s,i)=>`<div class="card box"><small>${htmlEsc(s.club)} · SIGNAL ${i+1}</small><h3>${htmlEsc(s.name)}</h3><div class="reportKpis"><div><small>PLAYER · ${s.player}</small><b>${s.pd>0?"+":""}${s.pd}</b></div><div><small>TEAM · ${s.team}</small><b>${s.td>0?"+":""}${s.td}</b></div></div><div class="insight ${s.aligned?"":"warning"}"><b>${s.aligned?"MOVING TOGETHER":"DIVERGING SIGNAL"}</b> · These changes occurred in overlapping recent samples. This is correlation, not evidence that the player caused the team change.</div><button class="runImport" data-connected="${i}">INVESTIGATE</button></div>`).join("");
  modal.innerHTML=`<div class="modalCard compareModal gameLibrary"><button class="modalX">×</button><small class="eyebrow">COURTIQ · CONNECTED INTELLIGENCE</small><h2>Player ↔ Team Intelligence</h2><p>CourtIQ connects player-memory changes with team-memory changes, then creates evidence questions for the coach. It never converts correlation into causation.</p><div class="libraryTop"><div><small>CONNECTED SIGNALS</small><b>${signals.length}</b></div><div><small>PLAYER WINDOW</small><b>4 vs 4</b></div><div><small>TEAM WINDOW</small><b>5 vs 5</b></div></div><div class="gameLibraryGrid">${cards||'<div class="productEmpty"><b>NOT ENOUGH CONNECTED HISTORY</b><span>More official games with player rows are required before player and team trends can be connected.</span></div>'}</div>${syncError?`<div class="insight warning">DATABASE · ${htmlEsc(syncError)}</div>`:""}<div id="connectedInvestigation"></div><div class="metricNote">A connected signal means two verified trends changed in the same period. Opponent strength, role, minutes, lineup context and game state may explain the relationship.</div></div>`;
  document.body.appendChild(modal);modal.querySelector(".modalX").onclick=()=>modal.remove();modal.onclick=e=>{if(e.target===modal)modal.remove();};
  modal.querySelectorAll("[data-connected]").forEach(btn=>btn.onclick=()=>{const s=signals[Number(btn.dataset.connected)];modal.querySelector("#connectedInvestigation").innerHTML=`<section class="card takeaways"><div class="sectionhead"><h3>INVESTIGATION · ${htmlEsc(s.name)}</h3><small>${htmlEsc(s.club)}</small></div><div class="findings"><div class="finding"><div class="num">1</div><b>Verified player change</b><p>${s.player}: ${s.pd>0?"+":""}${s.pd}</p><em>→ Confirm role, minutes and shot/possession context.</em></div><div class="finding"><div class="num">2</div><b>Verified team change</b><p>${s.team}: ${s.td>0?"+":""}${s.td}</p><em>→ Check whether the team movement persists across opponents.</em></div><div class="finding"><div class="num">3</div><b>Relationship hypothesis</b><p>The two trends overlap; CourtIQ does not claim one caused the other.</p><em>→ Review shared possessions/video and lineup context before making a coaching conclusion.</em></div></div><div class="videoList"><div class="videoItem"><span>1</span>Filter possessions involving the player during the changed role.</div><div class="videoItem"><span>2</span>Compare opponent quality and game state across both samples.</div><div class="videoItem"><span>3</span>Check lineups and on/off data when an official source makes them available.</div></div></section>`;});
}
async function openTacticalWorkspace(){
  let syncError="";if(window.CourtIQData?.isSignedIn()){try{await syncProductData();}catch(e){syncError=e.message;}}
  if(window.CourtIQTacticalWorkspace){const workspace=window.CourtIQTacticalWorkspace.open(Object.entries(games),{demos:Object.entries(games).filter(([key])=>['g1','g2'].includes(key)),onGame:(key,view,team,interval)=>{active=key;render();document.querySelector('[data-game-tab="'+(view||'team')+'"]')?.click();const g=games[key],side=g.home===team?'home':g.away===team?'away':null;if(side&&view==='coach'){const field=document.querySelector('[data-game-view="coach"] .briefFocus');field.value=side;field.dispatchEvent(new Event('change',{bubbles:true}));}if(side&&view==='lineups'){const field=document.querySelector('.caTeam');if(field){field.value=side;field.dispatchEvent(new Event('change',{bubbles:true}));}}if(interval)window.CourtIQPlayByPlay?.focusInterval(document,interval);window.scrollTo(0,0);}});if(syncError){const note=document.createElement('p');note.className='insight warning';note.textContent='Workspace refresh failed: '+syncError;workspace.modal.querySelector('.tacticalScope').appendChild(note);}return;}
  const productGames=productGameEntries().map(([,g])=>g),G=productGames.find(g=>g===games[active])||productGames[0],teams=[...new Set(productGames.flatMap(g=>g&&g.home?[g.home,g.away]:[]))].filter(Boolean).sort(),defaultOpponent=G?.away||teams[0]||"";
  const modal=document.createElement("div");modal.className="modal";
  modal.innerHTML=`<div class="modalCard compareModal"><button class="modalX">×</button><small class="eyebrow">COURTIQ · MULTI-GAME OPPONENT SCOUTING</small><h2>Opponent Scouting</h2><p>Select a team. CourtIQ aggregates only stored games and shows the exact sample size.</p><div class="importFields"><select id="oppSelect">${teams.map(t=>`<option ${t===defaultOpponent?"selected":""}>${t}</option>`).join("")}</select></div><div id="oppOut"></div>${syncError?`<div class="insight warning">DATABASE · ${syncError}</div>`:""}</div>`;
  document.body.appendChild(modal);modal.querySelector(".modalX").onclick=()=>modal.remove();
  const draw=()=>{const opponent=modal.querySelector("#oppSelect").value,sample=localTeamGames(opponent),rows=sample.map(g=>{const home=g.home===opponent;return `<tr><td>${g.date||"—"}</td><td>${g.home} ${g.hs}–${g.as} ${g.away}</td><td>${home?g.hs:g.as}</td><td>${home?g.as:g.hs}</td></tr>`}).join("");const pf=sample.length?oneDecimal(sample.reduce((n,g)=>n+(g.home===opponent?Number(g.hs):Number(g.as)),0)/sample.length):null,pa=sample.length?oneDecimal(sample.reduce((n,g)=>n+(g.home===opponent?Number(g.as):Number(g.hs)),0)/sample.length):null,calc=sample.map(g=>g.calculated?.[g.home===opponent?"home":"away"]).filter(Boolean),avg=key=>calc.length?oneDecimal(calc.reduce((n,x)=>n+Number(x[key]||0),0)/calc.length):null,video=["Classify opponent turnovers and the pressure/actions that created them.","Review shot quality behind the stored eFG% trend.","Audit offensive-rebound possessions and box-out responsibilities.","Identify actions creating free throws; do not infer causation from FTr alone.","Verify recurring actions across multiple full-game video samples before calling them a tendency."];
    modal.querySelector("#oppOut").innerHTML=`<div class="reportKpis"><div><small>SAMPLE</small><b>${sample.length} game${sample.length===1?"":"s"}</b></div><div><small>PF / PA</small><b>${pf??"—"} / ${pa??"—"}</b></div><div><small>AVG eFG%</small><b>${avg("efg")??"—"}${avg("efg")!=null?"%":""}</b></div><div><small>AVG TOV%</small><b>${avg("tov")??"—"}${avg("tov")!=null?"%":""}</b></div></div><table class="stats"><tr><th>Date</th><th>Game</th><th>PF</th><th>PA</th></tr>${rows||'<tr><td colspan="4">No stored games for this team yet.</td></tr>'}</table><h3>What Should I Watch?</h3><div class="videoList">${video.map((x,i)=>`<div class="videoItem"><span>${i+1}</span>${x}</div>`).join("")}</div><div class="insight ${sample.length<3?"warning":""}"><b>${sample.length>=3?"DATA CONFIRMED":"SMALL SAMPLE"}</b> · Trends are descriptive. Tactical causation requires video verification.</div>`;};
  modal.querySelector("#oppSelect").onchange=draw;draw();
}
function teamSnapshot(g,team){
  const side=g.home===team?"home":g.away===team?"away":null;if(!side)return null;
  const opp=side==="home"?"away":"home",calc=g.calculated?.[side]||{};
  return {date:g.date||"—",game:g,team,opponent:g[opp],pf:Number(side==="home"?g.hs:g.as),pa:Number(side==="home"?g.as:g.hs),efg:Number(calc.efg),tov:Number(calc.tov),orb:Number(calc.orb),ftr:Number(calc.ftr),ortg:Number(calc.ortg),drtg:Number(calc.drtg),net:Number(calc.net_rating),pace:Number(calc.pace)};
}
function avgFinite(rows,key){const v=rows.map(x=>x[key]).filter(x=>x!==null&&x!==undefined&&x!=="").map(Number).filter(Number.isFinite);return v.length?oneDecimal(v.reduce((a,b)=>a+b,0)/v.length):null;}
function seasonTrendPanel(G){
  const team=G.home,rows=localTeamGames(team).map(g=>teamSnapshot(g,team)).filter(Boolean),recent=rows.slice(-5),prev=rows.slice(-10,-5);
  const metric=(key,label,suffix="")=>{const now=avgFinite(recent,key),before=avgFinite(prev,key),delta=now!=null&&before!=null?oneDecimal(now-before):null;return `<div class="card kpi"><label>${label} · LAST ${recent.length}</label><b>${now??"—"}${now!=null?suffix:""}</b><small>${delta==null?"Need 10 stored games for 5-vs-5":(delta>0?"+":"")+delta+" vs previous sample"}</small></div>`;};
  return `<section class="card takeaways seasonIntel"><div class="sectionhead"><h3><span>↗</span> SEASON TRENDS · ${htmlEsc(team)}</h3><small>${rows.length} SAVED GAME${rows.length===1?"":"S"}</small></div><div class="kpis">${metric("pf","Points","")}${metric("efg","eFG%","%")}${metric("tov","TOV%","%")}${metric("net","Net Rating","")}${metric("pace","Pace","")}</div><div class="metricNote">Trend calculations use only official games already stored in CourtIQ. Small samples are labeled; no missing games are estimated.</div></section>`;
}
function liveDataPanel(G){
  const events=Array.isArray(G.playByPlay)?G.playByPlay:[],isFinal=String(G.status||"").toLowerCase()==="final"||!events.length;
  return `<section class="card takeaways liveIntel"><div class="sectionhead"><h3><span>●</span> LIVE / OFFICIAL DATA</h3><small>${events.length?"OFFICIAL EVENT FEED":"SOURCE-AWARE"}</small></div><div class="insight ${events.length?"":"warning"}"><b>${events.length?"LIVE-CAPABLE FEED AVAILABLE":"NO LIVE FEED IN CURRENT SOURCE"}</b> · ${events.length?`CourtIQ has ${events.length} official play-by-play events for this game and can refresh the analysis when the source is re-imported.`:"CourtIQ will never label a final box score as real-time. Live analytics require an official live/play-by-play feed from the provider."}</div></section>`;
}
function aiScoutingPanel(G){
  const opponent=G.away,sample=localTeamGames(opponent).map(g=>teamSnapshot(g,opponent)).filter(Boolean),recent=sample.slice(-5);
  const facts=[["Sample",recent.length+" game"+(recent.length===1?"":"s")],["Points",avgFinite(recent,"pf")??"—"],["eFG%",(avgFinite(recent,"efg")??"—")+(avgFinite(recent,"efg")!=null?"%":"")],["TOV%",(avgFinite(recent,"tov")??"—")+(avgFinite(recent,"tov")!=null?"%":"")],["ORB%",(avgFinite(recent,"orb")??"—")+(avgFinite(recent,"orb")!=null?"%":"")],["Net Rating",avgFinite(recent,"net")??"—"]];
  return `<section class="card takeaways aiScoutIntel"><div class="sectionhead"><h3><span>◆</span> AI SCOUTING · ${htmlEsc(opponent)}</h3><small>OFFICIAL DATA → COACHING QUESTIONS</small></div><div class="reportKpis">${facts.map(x=>`<div><small>${x[0]}</small><b>${x[1]}</b></div>`).join("")}</div><div class="findings"><div class="finding"><div class="num">1</div><b>Possession pressure</b><p>Opponent TOV% sample: ${avgFinite(recent,"tov")!=null?avgFinite(recent,"tov")+"%":"—"}</p><em>→ Verify which defensive actions create turnovers on video.</em></div><div class="finding"><div class="num">2</div><b>Shot efficiency</b><p>Opponent eFG% sample: ${avgFinite(recent,"efg")!=null?avgFinite(recent,"efg")+"%":"—"}</p><em>→ Review shot locations and creators before choosing coverage.</em></div><div class="finding"><div class="num">3</div><b>Second possessions</b><p>Opponent ORB% sample: ${avgFinite(recent,"orb")!=null?avgFinite(recent,"orb")+"%":"—"}</p><em>→ Audit box-outs and crash personnel on film.</em></div></div><div class="metricNote">AI Scouting is evidence-first: it turns verified statistics into scouting priorities. It does not invent tactical causes that are absent from box-score/play-by-play data.</div></section>`;
}
function intelligenceSuite(G){return `<div class="intelligenceSuite">${seasonTrendPanel(G)}${liveDataPanel(G)}${aiScoutingPanel(G)}</div>`;}
async function openFullReport(){
  const G=games[active];if(!G)return;let report=null,reportError="",reviewState="INTERNAL DRAFT · ANALYST REVIEW REQUIRED";
  if(G._dbId&&window.CourtIQData?.isSignedIn()){try{const rows=await window.CourtIQData.gameReports(G._dbId),record=rows?.[0];report=record?.payload||null;if(record){const reviews=await window.CourtIQData.reportReviewStatus(record.id);const latest=reviews.find(r=>r.report_updated_at===record.updated_at);if(latest?.decision==="approved")reviewState="ANALYST REVIEWED";}}catch(e){reportError=e.message;}}
  const R=report||{metrics:G.metrics||[],four_factors:G.factors||[],findings:G.findings||[],team_stats:G.stats||[],video_investigation:G.videos||[],confidence:G.confidence||"COURTIQ DATA"},stat=name=>R.team_stats.find(x=>String(x[0]).toLowerCase().includes(name.toLowerCase()));
  const modal=document.createElement("div");modal.className="modal";
  modal.innerHTML=`<div class="modalCard compareModal reportModal"><button class="modalX">×</button><small class="eyebrow">COURTIQ · FULL GAME REPORT · V1</small><h2>${G.home} ${G.hs}–${G.as} ${G.away}</h2><p>${G.comp} · ${G.date} · ${G.sourceLabel||"COURTIQ DATA"}</p><div class="insight ${reviewState.startsWith("ANALYST")?"":"warning"}">${reviewState}</div><div class="reportKpis">${R.metrics.map(x=>`<div><small>${x[0]}</small><b>${x[1]}</b><span>vs ${x[2]}</span></div>`).join("")}</div>
  ${window.CourtIQGameIntelligence?.render(G)||""}<h3>Game Summary</h3><div class="insight"><b>${R.confidence||"DATA CONFIRMED"}</b> · ${G.home} ${G.hs}–${G.as} ${G.away}. Statistical statements come from the stored game record.</div>
  <h3>Four Factors</h3><table class="stats"><tr><th>Metric</th><th>${G.home}</th><th>${G.away}</th></tr>${R.four_factors.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}%</td><td>${x[2]}%</td></tr>`).join("")}</table>
  <h3>Efficiency & Possessions</h3><div class="reportKpis">${R.metrics.filter(x=>/Rating|Possession|eFG|TS/i.test(x[0])).map(x=>`<div><small>${x[0]}</small><b>${x[1]}</b><span>vs ${x[2]}</span></div>`).join("")||'<div><small>STATUS</small><b>—</b><span>Not available in source</span></div>'}</div>
  <h3>Turnovers</h3><div class="insight">${stat("Turnover")?`${G.home}: ${stat("Turnover")[1]} · ${G.away}: ${stat("Turnover")[2]}`:"Turnover totals are not available in this stored source."}</div>
  <h3>Shot Profile</h3><div class="insight">${[stat("2P"),stat("3P"),stat("FT")].filter(Boolean).map(x=>`${x[0]} · ${x[1]} vs ${x[2]}`).join("<br>")||"Shot-type totals are not available. CourtIQ does not estimate them."}</div>
  <h3>Transition</h3><div class="insight warning"><b>VIDEO VERIFICATION REQUIRED</b> · Transition frequency and tactical cause are not inferred from team box-score totals.</div>
  <h3>Rebounding</h3><div class="insight">${[stat("Offensive Rebounds"),stat("Defensive Rebounds")].filter(Boolean).map(x=>`${x[0]} · ${x[1]} vs ${x[2]}`).join("<br>")||"Rebounding detail is not available in this source."}</div>
  <h3>Player Impact</h3><div class="insight warning">Player-level impact is shown only when verified player rows are stored. Team totals are not used to invent player impact.</div>
  <h3>Key Findings</h3><div class="findings">${R.findings.map((x,i)=>`<div class="finding"><div class="num">${i+1}</div><b>${x[0]}</b><p>${x[1]}</p><em>→ ${x[2]}</em></div>`).join("")}</div><h3>What Should I Watch?</h3><div class="videoList">${R.video_investigation.map((x,i)=>`<div class="videoItem"><span>${i+1}</span>${x}</div>`).join("")}</div>${reportError?`<div class="insight warning">REPORT DATABASE · ${reportError}</div>`:""}<div class="insight">DATA → FINDING → INTERPRETATION → VIDEO VERIFICATION</div></div>`;
  document.body.appendChild(modal);modal.querySelector(".modalX").onclick=()=>modal.remove();
  window.CourtIQGameIntelligence?.mount(G,modal,factor=>{
    modal.remove();document.querySelector('[data-game-tab="team"]')?.click();
    document.querySelectorAll('.teamFactor').forEach(el=>el.classList.toggle('evidenceHighlight',el.dataset.factor===factor));
    const target=[...document.querySelectorAll('.teamFactor')].find(el=>el.dataset.factor===factor);
    target?.scrollIntoView({block:"center"});
  },(factor,side)=>{modal.remove();document.querySelector('[data-game-tab="play"]')?.click();window.CourtIQPlayByPlay?.focus(document,factor,side);document.querySelector('.pbpExplorer')?.scrollIntoView({block:"start"});});
}
function openMensD1Teams(){if(window.CourtIQMens?.openTeams)return window.CourtIQMens.openTeams();}
document.addEventListener("click",e=>{
  const item=e.target.closest(".menu div");
  if(!item) return;
  if(item.textContent.includes("Dashboard")) openPilotDashboard();
  if(item.textContent.includes("Season Memory")) openSeasonMemory();
  if(item.textContent.includes("Player Memory")) openPlayerMemory();
  if(item.textContent.includes("Connected Intelligence")) openConnectedIntelligence();
  if(item.textContent.includes("Games")) openGameLibrary();
  if(item.textContent.trim()==="◉ Teams" || item.textContent.trim()==="Teams") openMensD1Teams();
  if(item.textContent.includes("Israel Men")) openMensD1Teams();
  if(item.textContent.includes("Opponent Scouting")) openOpponentScout();
  if(item.textContent.includes("Reports")) openFullReport();
});

const recoveryMode=window.CourtIQData?.recoverySessionFromUrl?.()||false;
async function openCoachDashboard(){
 const modal=document.createElement("div");modal.className="modal";modal.innerHTML=`<div class="modalCard"><button class="modalX">×</button><small class="eyebrow">COURTIQ V2 · COACH DASHBOARD</small><h2>Game Preparation</h2><div id="coachV2">Loading basketball intelligence…</div></div>`;document.body.appendChild(modal);modal.querySelector(".modalX").onclick=()=>modal.remove();modal.onclick=e=>{if(e.target===modal)modal.remove()};
 const box=modal.querySelector("#coachV2");
 try{
  const entries=productGameEntries();if(!entries.length){box.innerHTML="<b>INSUFFICIENT DATA</b><p>Import verified games to build Coach Intelligence.</p>";return}
  const g=entries[0],opp=g.away||g.awayTeam||"Opponent",comp=g.comp||g.competition||"";
  const intel=await window.CourtIQData.coachIntelligence(comp,opp),mem=intel?.team_memory||{},claims=intel?.evidence_claims||[];
  const verified=claims||[], trends=verified.slice(0,3), playerSignals=(intel?.players||[]).filter(x=>["ROLE_CHANGE","TREND"].includes(x.flag)).slice(0,5), quality=intel?.data_quality||{};
  box.innerHTML=`<div class="schema"><b>NEXT / LATEST MATCHUP</b><br>${htmlEsc(g.home||g.homeTeam||"")} vs ${htmlEsc(g.away||g.awayTeam||"")} · ${htmlEsc(comp)}</div>
  <h3>Opponent Memory</h3><div class="schema">Season: ${mem?.season?.games||0} games · Pace ${mem?.season?.pace??"—"} · PPG ${mem?.season?.ppg??"—"}<br>Last 5: ${mem?.last5?.games||0} games · Pace ${mem?.last5?.pace??"—"} · PPG ${mem?.last5?.ppg??"—"}</div>
  <h3>3 Evidence-backed Tendencies</h3>${trends.length?trends.map(x=>`<div class="schema"><b>${htmlEsc(x.claim_text)}</b><br>Sample: ${x.sample_games} games${x.sample_minutes?" · "+x.sample_minutes+" min":""} · Confidence: ${x.confidence==null?"—":Math.round(x.confidence*100)+"%"}<br>${x.evidence_game_ids?.length?"Evidence games: "+x.evidence_game_ids.join(", "):"Evidence pending"}</div>`).join(""):'<div class="schema"><b>INSUFFICIENT DATA</b><br>No verified tendency claims yet.</div>'}
  <h3>Player Signals</h3>${playerSignals.length?playerSignals.map(x=>`<div class="schema"><b>${htmlEsc(x.player_name)} · ${x.flag}</b><br>Season: ${x.summary?.ppg??"—"} PPG / ${x.summary?.mpg??"—"} MPG · Last 5: ${x.last5?.ppg??"—"} PPG / ${x.last5?.mpg??"—"} MPG · Confidence ${Math.round(Number(x.confidence||0)*100)}%</div>`).join(""):'<div class="schema"><b>NO VERIFIED PLAYER TREND</b><br>CourtIQ will not infer a role change from an insufficient sample.</div>'}
  <h3>Data Quality</h3><div class="schema"><b>${quality.status||"INSUFFICIENT_DATA"}</b> · ${quality.passed||0}/${quality.checks||0} checks passed${quality.failed?" · "+quality.failed+" failed":""}</div>
  <h3>Matchups / Trends / Outliers</h3><div class="schema">${verified.length||playerSignals.length?"Evidence-backed intelligence is active.":"INSUFFICIENT DATA · CourtIQ will not invent conclusions."}</div>
  <button id="prepareGameV2" class="runImport">PREPARE GAME</button>`;
  box.querySelector("#prepareGameV2").onclick=()=>{const w=window.open("","_blank");w.document.write(`<title>CourtIQ Game Prep</title><h1>CourtIQ · Game Preparation</h1><h2>${htmlEsc(g.home||"")} vs ${htmlEsc(g.away||"")}</h2><p>${htmlEsc(comp)}</p><h3>Opponent memory</h3><p>Season: ${mem?.season?.games||0} games · Pace ${mem?.season?.pace??"—"} · PPG ${mem?.season?.ppg??"—"}</p><h3>Verified tendencies</h3>${trends.map(x=>"<p><b>"+htmlEsc(x.claim_text)+"</b> · "+x.sample_games+" games · Confidence "+(x.confidence==null?"—":Math.round(x.confidence*100)+"%")+"</p>").join("")||"<p>INSUFFICIENT DATA</p>"}`);w.document.close()};
 }catch(e){box.innerHTML="<b>DATA QUALITY / ACCESS ERROR</b><p>"+htmlEsc(e.message)+"</p>"}
}
window.CourtIQV2={openCoachDashboard};

async function openOpponentScout(){
 const modal=document.createElement("div");modal.className="modal";modal.innerHTML=`<div class="modalCard"><button class="modalX">×</button><small class="eyebrow">COURTIQ V2 · OPPONENT SCOUT</small><h2>Scout Opponent</h2><div id="osControls"></div><div id="osReport"></div></div>`;document.body.appendChild(modal);modal.querySelector(".modalX").onclick=()=>modal.remove();modal.onclick=e=>{if(e.target===modal)modal.remove()};
 const entries=productGameEntries(), teamsByLeague={};entries.forEach(g=>{const l=g.comp||g.competition||"";if(!l)return;(teamsByLeague[l]??=new Set()).add(g.home||g.homeTeam);teamsByLeague[l].add(g.away||g.awayTeam)});
 const leagues=Object.keys(teamsByLeague).filter(Boolean);const controls=modal.querySelector("#osControls"),out=modal.querySelector("#osReport");
 if(!leagues.length){out.innerHTML='<div class="schema"><b>INSUFFICIENT DATA</b> · Import verified games first.</div>';return}
 controls.innerHTML=`<div class="playerCompareControls"><div><label>LEAGUE</label><select id="osLeague">${leagues.map(x=>`<option>${htmlEsc(x)}</option>`).join("")}</select></div><div><label>OPPONENT</label><select id="osTeam"></select></div><button id="osRun" class="runImport">SCOUT OPPONENT</button></div>`;
 const league=controls.querySelector("#osLeague"),team=controls.querySelector("#osTeam");const fill=()=>team.innerHTML=[...teamsByLeague[league.value]].filter(Boolean).sort().map(x=>`<option>${htmlEsc(x)}</option>`).join("");fill();league.onchange=fill;
 controls.querySelector("#osRun").onclick=async()=>{out.innerHTML='<div class="schema">Building evidence-backed scouting report…</div>';try{const s=await window.CourtIQData.opponentScout(league.value,team.value),p=s.profile||{},q=s.quality||{},sig=s.player_signals||[],claims=s.verified_claims||[],ev=s.evidence_games||[];
 const tend=(s.tendencies||[]).filter(x=>x.season!=null&&x.last5!=null).sort((a,b)=>Math.abs(Number(b.delta||0))-Math.abs(Number(a.delta||0))).slice(0,3);
 const watch=tend.map(x=>`${x.area}: Last 5 ${x.last5} vs season ${x.season} (${Number(x.delta)>=0?"+":""}${x.delta})`);
 const matchups=sig.slice(0,3).map((x,i)=>({n:i+1,player:x.player_name,flag:x.flag,confidence:Math.round(Number(x.confidence||0)*100),season:x.summary?.ppg,last5:x.last5?.ppg}));
 const videos=claims.flatMap(x=>Array.isArray(x.video)?x.video:[]).slice(0,6);
 const prep={team:s.team,competition:s.competition,quality:q,profile:p,tendencies:tend,matchups,alerts:sig.slice(0,5),evidence:claims.length?claims.slice(0,5):ev.slice(0,5),videos,watch:watch.slice(0,3),games:s.games};
 const openPrep=()=>{const w=window.open("","_blank");const esc=x=>String(x??"").replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));w.document.write(`<!doctype html><meta charset="utf-8"><title>CourtIQ Game Prep · ${esc(prep.team)}</title><style>@page{size:A4;margin:10mm}*{box-sizing:border-box}body{font-family:Arial,sans-serif;margin:0;color:#111;background:#fff;font-size:11px}header{border-bottom:3px solid #111;padding-bottom:8px;margin-bottom:10px}h1{margin:0;font-size:24px}h2{font-size:13px;margin:10px 0 5px;text-transform:uppercase;letter-spacing:.06em}.meta{display:flex;justify-content:space-between}.grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.card{border:1px solid #bbb;border-radius:7px;padding:7px;break-inside:avoid}.item{border-top:1px solid #ddd;padding:5px 0}.item:first-child{border:0}.tag{font-weight:700}.warn{font-weight:700}.foot{margin-top:8px;border-top:1px solid #aaa;padding-top:5px;font-size:9px}@media print{button{display:none}}</style><header><small>COURTIQ V2 · ONE-PAGE GAME PREP</small><h1>${esc(prep.team)}</h1><div class="meta"><span>${esc(prep.competition)}</span><b>DATA QUALITY: ${esc(prep.quality?.status||"INSUFFICIENT_DATA")}</b></div></header><div class="grid"><section><h2>3 Opponent Tendencies</h2><div class="card">${prep.tendencies.length?prep.tendencies.map((x,i)=>`<div class="item"><b>${i+1}. ${esc(x.area)}</b> · Last 5 ${esc(x.last5)} vs Season ${esc(x.season)} · Δ ${Number(x.delta)>=0?"+":""}${esc(x.delta)}<br><small>Sample ${esc(x.sample_games)} games</small></div>`).join(""):"<b>INSUFFICIENT DATA</b>"}</div><h2>3 Matchups</h2><div class="card">${prep.matchups.length?prep.matchups.map(x=>`<div class="item"><b>${x.n}. ${esc(x.player)}</b> · ${esc(x.flag)}<br>Season ${esc(x.season??"—")} PPG → Last 5 ${esc(x.last5??"—")} · Confidence ${x.confidence}%</div>`).join(""):"<b>INSUFFICIENT DATA</b><br>Player matchup assignment requires verified player evidence."}</div><h2>Player Alerts</h2><div class="card">${prep.alerts.length?prep.alerts.map(x=>`<div class="item"><span class="tag">${esc(x.player_name)} · ${esc(x.flag)}</span> · ${Math.round(Number(x.confidence||0)*100)}%</div>`).join(""):"No verified player alerts."}</div></section><section><h2>Team Profile</h2><div class="card">Pace <b>${esc(p.pace??"—")}</b> · eFG% <b>${esc(p.efg??"—")}</b> · TOV% <b>${esc(p.tov_pct??"—")}</b> · ORB% <b>${esc(p.orb_pct??"—")}</b> · FTr <b>${esc(p.ftr??"—")}</b></div><h2>Evidence</h2><div class="card">${prep.evidence.length?prep.evidence.map(x=>`<div class="item">${x.claim?"<b>"+esc(x.claim)+"</b> · "+esc(x.sample_games)+" games · "+Math.round(Number(x.confidence||0)*100)+"%":"Game #"+esc(x.game_id)+" · "+esc(x.date||"—")+" vs "+esc(x.opponent||"—")}</div>`).join(""):"<b>INSUFFICIENT DATA</b>"}</div><h2>Video Evidence</h2><div class="card">${prep.videos.length?prep.videos.map((v,i)=>`<div class="item">${i+1}. ${esc(typeof v==="string"?v:(v.label||v.url||"Video evidence"))}</div>`).join(""):"VIDEO EVIDENCE PENDING"}</div><h2>WHAT TO WATCH</h2><div class="card">${prep.watch.length?prep.watch.map((x,i)=>`<div class="item"><b>${i+1}.</b> ${esc(x)}</div>`).join(""):"<b>INSUFFICIENT DATA</b>"}</div></section></div><div class="foot">CourtIQ · Data → Evidence → Decision support. Tactical decisions remain with the coaching staff. · ${esc(prep.games)} accessible games.</div><button onclick="print()">PRINT / SAVE PDF</button>`);w.document.close()};
 out.innerHTML=`<h2>${htmlEsc(s.team)} · Scouting Report</h2><div class="schema"><b>DATA QUALITY · ${q.status||"INSUFFICIENT_DATA"}</b><br>${q.passed||0}/${q.checks||0} checks passed · ${s.games||0} accessible games</div>
 <h3>Team Profile</h3><div class="schema">Pace ${p.pace??"—"} · eFG% ${p.efg??"—"} · TOV% ${p.tov_pct??"—"} · ORB% ${p.orb_pct??"—"} · FTr ${p.ftr??"—"}<br>3PA/G ${p.three_pa??"—"} · OREB/G ${p.oreb??"—"} · TOV/G ${p.turnovers??"—"}</div>
 <h3>3 Tendencies</h3>${tend.length?tend.map(x=>`<div class="schema"><b>${x.area}</b> · Last 5 ${x.last5} vs Season ${x.season} · Δ ${Number(x.delta)>=0?"+":""}${x.delta}<br>Sample: ${x.sample_games} games</div>`).join(""):'<div class="schema"><b>INSUFFICIENT DATA</b></div>'}
 <h3>Player Signals / Matchups</h3>${sig.length?sig.slice(0,3).map(x=>`<div class="schema"><b>${htmlEsc(x.player_name)} · ${x.flag}</b><br>Season ${x.summary?.ppg??"—"} PPG / ${x.summary?.mpg??"—"} MPG · Last 5 ${x.last5?.ppg??"—"} / ${x.last5?.mpg??"—"} · Confidence ${Math.round(Number(x.confidence||0)*100)}%</div>`).join(""):'<div class="schema">No verified role/trend signal. Matchup recommendation requires sufficient player evidence.</div>'}
 <h3>Evidence</h3><div class="schema">${claims.length?claims.slice(0,3).map(x=>`<b>${htmlEsc(x.claim)}</b> · ${x.sample_games} games · Confidence ${Math.round(Number(x.confidence||0)*100)}%`).join("<br>"):ev.map(x=>`Game #${x.game_id} · ${x.date||"—"} vs ${htmlEsc(x.opponent||"—")}`).join("<br>")||"INSUFFICIENT DATA"}</div>
 <h3>Video</h3><div class="schema">${videos.length?videos.map((v,i)=>(i+1)+". "+htmlEsc(typeof v==="string"?v:(v.label||v.url||"Video evidence"))).join("<br>"):"VIDEO EVIDENCE PENDING"}</div>
 <h3>What to Watch</h3><div class="schema">${watch.length?watch.map(x=>"• "+htmlEsc(x)).join("<br>"):"INSUFFICIENT DATA · no unsupported tactical recommendation generated."}</div><button id="osGamePrep" class="runImport">OPEN ONE-PAGE GAME PREP</button>`;out.querySelector("#osGamePrep").onclick=openPrep;
 }catch(e){out.innerHTML=`<div class="schema"><b>SCOUT UNAVAILABLE</b><br>${htmlEsc(e.message||String(e))}</div>`}};
}
window.CourtIQV2.openOpponentScout=openOpponentScout;

// Always render immediately. Workspace synchronization is progressive and
// must never block the application shell on mobile or a slow network.
render();
if(window.CourtIQData?.isSignedIn()){
  syncProductData().then(()=>render()).catch(e=>console.warn("Workspace sync failed",e));
}
if(recoveryMode) setTimeout(()=>openAccount("reset"),0);
else if(new URLSearchParams(location.search).get("invite")) setTimeout(()=>openAccount("activate"),0);

