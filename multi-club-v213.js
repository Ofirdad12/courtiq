(()=>{
'use strict';

const SUPABASE_URL='https://lgzfmoioecixmnivtqan.supabase.co';
const PUBLISHABLE_KEY='sb_publishable_LTCc5iEgOzrH7t8bxvxwOA_aWsHoY8l';
const SESSION_KEY='courtiq_supabase_session';
const CLUB_KEY='courtiq_active_club_id';
const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function session(){try{return JSON.parse(localStorage.getItem(SESSION_KEY)||'null')}catch(_){return null}}
function activeClubId(){const n=Number(localStorage.getItem(CLUB_KEY)||0);return Number.isFinite(n)&&n>0?n:null}
function rememberClub(id){const n=Number(id);if(n>0)localStorage.setItem(CLUB_KEY,String(n));else localStorage.removeItem(CLUB_KEY)}

async function request(path,options={},retry=true){
  const s=session();
  if(!s?.access_token) throw new Error('Sign in to load the club workspace.');
  const res=await fetch(SUPABASE_URL+path,{...options,headers:{apikey:PUBLISHABLE_KEY,Authorization:'Bearer '+s.access_token,'Content-Type':'application/json',...(options.headers||{})}});
  let body=null;try{body=await res.json()}catch(_){}
  if(res.status===401&&retry&&window.CourtIQData?.refreshSession){
    const refreshed=await window.CourtIQData.refreshSession();
    if(refreshed)return request(path,options,false);
  }
  if(!res.ok)throw new Error(body?.error||body?.message||body?.hint||'CourtIQ data request failed');
  return body;
}
async function clubs(){
  const rows=await request('/rest/v1/clubs?select=id,slug,name,season,country,competition,pilot&order=name.asc');
  return Array.isArray(rows)?rows:[];
}
async function resolveClub(){
  const available=await clubs();
  if(!available.length)throw new Error('This account is not assigned to a CourtIQ club.');
  const wanted=activeClubId();
  const club=available.find(x=>Number(x.id)===Number(wanted))||available[0];
  if(Number(club.id)!==Number(wanted))rememberClub(club.id);
  return {club,clubs:available};
}
async function setActiveClub(id){
  const available=await clubs();
  const club=available.find(x=>Number(x.id)===Number(id));
  if(!club)throw new Error('You do not have access to that club.');
  clearGames();
  rememberClub(club.id);
  window.dispatchEvent(new CustomEvent('courtiq:club-changed',{detail:{club}}));
  return club;
}
// Recheck access and revisions before every reuse, even across reloads.
let currentGames=null;
function clearGames(){currentGames=null;pruneSnapshots()}
async function loadClubGames(clubId){
  const token=session()?.access_token;
  if(!token)throw new Error('Sign in to load the club workspace.');
  if(currentGames?.token!==token||currentGames.clubId!==clubId){
    currentGames={token,clubId,rows:new Map(),pending:null};
  }
  const state=currentGames;
  if(!state.pending){
    state.pending=readGames(clubId,state).finally(()=>{state.pending=null});
  }
  const result=await state.pending;
  if(state!==currentGames||session()?.access_token!==token)throw new Error('Session changed. Please reload.');
  // Consumers enrich and mutate game objects, so never return cached references.
  const copy=value=>typeof structuredClone==='function'?structuredClone(value):JSON.parse(JSON.stringify(value));
  return result.map(item=>{
    const {revision,shared_plays,...row}=copy(item);
    if(shared_plays)row.payload.play_by_play=copy(row.payload.ui.playByPlay);
    return row;
  });
}
// A tab reload may reuse encrypted snapshots only after a fresh RLS-filtered manifest.
const syncPrefix='courtiq.sync.v1.';
function pruneSnapshots(keep=new Set()){
  try{
    for(const key of Object.keys(sessionStorage)){
      if(key.startsWith(syncPrefix)&&!keep.has(key))sessionStorage.removeItem(key);
    }
  }catch(_){}
}
async function snapshotKey(token){
  try{
    if(typeof CompressionStream==='undefined'||typeof DecompressionStream==='undefined')return null;
    const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(syncPrefix+token));
    return await crypto.subtle.importKey('raw',digest,'AES-GCM',false,['encrypt','decrypt']);
  }catch(_){return null}
}
async function transform(bytes,stream){
  return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
}
async function saveSnapshot(state,name,row){
  if(!state.key||state.full)return;
  try{
    const iv=crypto.getRandomValues(new Uint8Array(12));
    const data=await transform(JSON.stringify(row),new CompressionStream('gzip'));
    const encrypted=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(name)},state.key,data);
    const bytes=new Uint8Array(12+encrypted.byteLength);
    bytes.set(iv);bytes.set(new Uint8Array(encrypted),12);
    let binary='';
    for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
    if(currentGames===state)sessionStorage.setItem(name,btoa(binary));
  }catch(_){state.full=true}
}
async function restoreSnapshot(state,name){
  if(!state.key)return null;
  try{
    const value=sessionStorage.getItem(name);
    if(!value)return null;
    const bytes=Uint8Array.from(atob(value),c=>c.charCodeAt(0));
    const data=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12),additionalData:new TextEncoder().encode(name)},state.key,bytes.slice(12));
    return JSON.parse(new TextDecoder().decode(await transform(data,new DecompressionStream('gzip'))));
  }catch(_){return null}
}
async function readGames(clubId,state){
  const scope='&club_id=eq.'+Number(clubId);
  const endpoint='/rest/v1/courtiq_game_sync?select=';
  const versions=new Map();
  for(let offset=0;;offset+=250){
    const page=await request(endpoint+'id,revision'+scope+'&order=game_date.desc.nullslast,id.desc&limit=250&offset='+offset);
    for(const row of page)versions.set(row.id,row.revision);
    if(page.length<250)break;
  }
  function check(){
    if(currentGames!==state||state.token!==session()?.access_token)throw new Error('Session changed. Please reload.');
  }
  check();
  const ids=[...versions.keys()],rows=state.rows;
  const name=id=>syncPrefix+clubId+'.'+id+'.'+versions.get(id);
  pruneSnapshots(new Set(ids.map(name)));
  for(const [id,row] of rows)if(!versions.has(id)||row.revision!==versions.get(id))rows.delete(id);
  if(state.key===undefined)state.key=await snapshotKey(state.token);
  const cold=ids.filter(id=>!rows.has(id));
  for(let i=0;i<cold.length;i+=12){
    check();
    await Promise.all(cold.slice(i,i+12).map(async id=>{
      const row=await restoreSnapshot(state,name(id));
      if(row&&row.id===id&&row.revision===versions.get(id)&&Number(row.club_id)===Number(clubId))rows.set(id,row);
    }));
  }
  const missing=ids.filter(id=>!rows.has(id));
  for(let i=0;i<missing.length;i+=10){
    check();
    const batch=missing.slice(i,i+10);
    const result=await request(endpoint+'id,external_id,provider,competition,game_date,home_team,away_team,payload,created_at,club_id,revision,shared_plays'+scope+'&id=in.('+batch.join(',')+')');
    check();
    await Promise.all(result.map(async row=>{
      rows.set(row.id,row);
      if(row.revision===versions.get(row.id))await saveSnapshot(state,name(row.id),row);
    }));
  }
  return ids.map(id=>rows.get(id)).filter(Boolean);
}
function loadPlayers(club){
  return request('/rest/v1/club_players?select=season,roster_status,players(id,name,position,nationality,source_url,analysis)&club_id=eq.'+Number(club.id)+'&season=eq.'+encodeURIComponent(club.season));
}
async function workspace(){
  const {club,clubs:available}=await resolveClub();
  const [games,clubPlayers]=await Promise.all([
    loadClubGames(club.id),
    loadPlayers(club)
  ]);
  for(const row of games||[]){
    const ui=row.payload?.ui;
    if(ui){
      ui.raw=ui.raw||row.payload.raw;
      window.CourtIQTeamPossessions?.applyToGame?.(ui);
    }
  }
  return {club,clubs:available,games:games||[],clubPlayers:clubPlayers||[]};
}
// Read-only NBA/EuroLeague analytics: only the fields used by the engine, no PBP, no persistent cache.
async function intelligenceWorkspace(){
  const {club}=await resolveClub(),rows=[],revisionTimes={};
  const select=[
    'id','external_id','provider','competition','game_date','home_team','away_team','created_at','source_url',
    'hs:payload->ui->hs','as:payload->ui->as','raw:payload->ui->raw','players:payload->ui->players',
    'status:payload->ui->status','game_status:payload->ui->gameStatus','is_live:payload->ui->isLive',
    'quarters:payload->ui->quarters','game_minutes:payload->ui->gameMinutes',
    'verified:payload->verified','validation:payload->validation','payload_source:payload->>source_url','imported_at:payload->>imported_at'
  ].join(',');
  const scope='&club_id=eq.'+Number(club.id);
  for(let offset=0;;offset+=200){
    const page=await request('/rest/v1/games?select='+encodeURIComponent(select)+scope+'&provider=in.(NBA,EUROLEAGUE)&order=id.asc&limit=200&offset='+offset);
    if(!Array.isArray(page))throw new Error('Invalid games response');
    rows.push(...page);if(page.length<200)break;
  }
  for(let i=0;i<rows.length;i+=100){
    const ids=rows.slice(i,i+100).map(x=>Number(x.id)).join(',');
    for(let offset=0;;offset+=200){
      const page=await request('/rest/v1/game_revisions?select=game_id,changed_at'+scope+'&game_id=in.('+ids+')&order=changed_at.desc,id.desc&limit=200&offset='+offset);
      if(!Array.isArray(page))throw new Error('Revision metadata unavailable');
      for(const x of page)if(!revisionTimes[String(x.game_id)])revisionTimes[String(x.game_id)]=x.changed_at;
      if(page.length<200)break;
    }
  }
  if(activeClubId()!==Number(club.id)||!session()?.access_token)throw new Error('Club or session changed; reload.');
  return {club,rows,revisionTimes};
}

async function importOfficialGame(url,clubId=null){
  const chosen=clubId?Number(clubId):Number((await resolveClub()).club.id);
  if(!chosen)throw new Error('Select a club before importing a game.');
  const body=await request('/functions/v1/import-ibba-game',{method:'POST',body:JSON.stringify({url,club_id:chosen})});
  clearGames();
  return {...body,club_id:chosen};
}
async function playerIntelligence(){
  const {club}=await resolveClub(),rows=await loadPlayers(club),ids=rows.map(r=>r.players?.id).filter(Boolean);
  if(!ids.length)return [];
  const samples=await request('/rest/v1/player_samples?select=id,player_id,season,competition,club_name,phase,games,minutes,raw_stats,published_summary,source_label,source_url,source_note,verified&player_id=in.('+ids.join(',')+')&order=season.desc');
  const byPlayer=new Map();
  for(const sample of samples||[]){if(!byPlayer.has(sample.player_id))byPlayer.set(sample.player_id,[]);byPlayer.get(sample.player_id).push(sample)}
  return rows.map(row=>({...row,samples:byPlayer.get(row.players?.id)||[]}));
}
async function comparisonPlayers(){
  const w=await resolveClub();
  const rows=await request('/rest/v1/game_player_stats?select=id,game_id,player_id,provider,season,competition,team_name,opponent_name,side,player_name,jersey_number,starter,minutes,stats,calculated,source_url,verified,created_at&verified=eq.true&order=created_at.desc');
  const byPlayer=new Map();for(const row of rows||[]){if(!byPlayer.has(row.player_id))byPlayer.set(row.player_id,[]);byPlayer.get(row.player_id).push(row)}
  return {club:w.club,rows:rows||[],byPlayer};
}
async function productHealth(){
  const w=await workspace();
  const roster=(w.clubPlayers||[]).filter(r=>r.roster_status==='roster');
  const scouting=(w.clubPlayers||[]).filter(r=>r.roster_status==='scouting');
  const opponent=(w.clubPlayers||[]).filter(r=>r.roster_status==='opponent');
  const gameIds=(w.games||[]).map(g=>g.id);
  const [runs,reports]=await Promise.all([
    request('/rest/v1/import_runs?select=id,provider,source_url,external_id,status,validation,error_message,game_id,created_at&club_id=eq.'+Number(w.club.id)+'&order=created_at.desc&limit=20'),
    gameIds.length?request('/rest/v1/game_reports?select=id,game_id,report_version,updated_at&game_id=in.('+gameIds.join(',')+')'):Promise.resolve([])
  ]);
  return {club:w.club,counts:{games:w.games.length,reports:reports.length,roster:roster.length,scouting:scouting.length,opponent:opponent.length},latestImport:runs[0]||null,importRuns:runs,checks:{secureWorkspace:true,rosterLoaded:roster.length>0,realGameImported:w.games.length>0,reportPersisted:reports.length>0,importValidated:runs.some(r=>r.status==='success'&&r.validation?.home?.status==='passed'&&r.validation?.away?.status==='passed')}};
}

function install(){
  const d=window.CourtIQData;if(!d||d.__multiClubV213)return false;
  const oldSignOut=d.signOut;
  Object.assign(d,{clearGames,clubs,activeClubId,setActiveClub,workspace,intelligenceWorkspace,importOfficialGame,playerIntelligence,comparisonPlayers,productHealth});
  d.signOut=()=>{clearGames();rememberClub(null);return oldSignOut?.()};
  d.__multiClubV213=true;
  return true;
}
async function renderSwitcher(){
  if(!window.CourtIQData?.isSignedIn?.())return;
  const host=document.querySelector('.cq-top-actions');if(!host||document.getElementById('cqClubSwitcher'))return;
  try{
    const {club,clubs:available}=await resolveClub();
    const wrap=document.createElement('label');wrap.id='cqClubSwitcher';wrap.className='cq-club-switcher';
    wrap.innerHTML=available.length>1?`<small>CLUB</small><select aria-label="Active club">${available.map(c=>`<option value="${Number(c.id)}"${Number(c.id)===Number(club.id)?' selected':''}>${E(c.name)}</option>`).join('')}</select>`:`<small>CLUB</small><b>${E(club.name)}</b>`;
    const select=wrap.querySelector('select');if(select)select.addEventListener('change',async()=>{select.disabled=true;try{await setActiveClub(select.value);location.reload()}catch(e){select.disabled=false;alert(e.message)}});
    host.prepend(wrap);
    if(!document.getElementById('cqClubSwitcherStyle')){const s=document.createElement('style');s.id='cqClubSwitcherStyle';s.textContent='.cq-club-switcher{display:flex;align-items:center;gap:7px;border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:6px 9px;background:rgba(255,255,255,.04);color:#fff}.cq-club-switcher small{font-size:9px;color:#8fa5bb;letter-spacing:.08em}.cq-club-switcher b,.cq-club-switcher select{font:600 11px Inter,Arial,sans-serif;color:#fff}.cq-club-switcher select{background:#0b1523;border:0;outline:0;max-width:180px}';document.head.appendChild(s)}
  }catch(_){}
}

if(typeof window!=='undefined'){
  window.CourtIQMultiClub={clubs,activeClubId,setActiveClub,resolveClub};
  let tries=0;const boot=()=>{if(install()){renderSwitcher();return}if(++tries<40)setTimeout(boot,100)};boot();
  const observer=new MutationObserver(()=>renderSwitcher());observer.observe(document.documentElement,{childList:true,subtree:true});
  window.addEventListener('courtiq:club-changed',renderSwitcher);
}
})();

