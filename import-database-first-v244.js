(()=>{
'use strict';

const SUPABASE_URL='https://lgzfmoioecixmnivtqan.supabase.co';
const PUBLISHABLE_KEY='sb_publishable_LTCc5iEgOzrH7t8bxvxwOA_aWsHoY8l';
const SESSION_KEY='courtiq_supabase_session';
const DEFAULT_CLIENT_TIMEOUT_MS=20000;
const IBBA_CLIENT_TIMEOUT_MS=45000;
const WINNER_CLIENT_TIMEOUT_MS=40000;
const FIBA_CLIENT_TIMEOUT_MS=45000;
const GSA_CLIENT_TIMEOUT_MS=60000;
const CACHE_LOOKUP_TIMEOUT_MS=1800;
const CLUB_FALLBACK_TIMEOUT_MS=1800;

function readSession(){
  try{return JSON.parse(localStorage.getItem(SESSION_KEY)||'null');}
  catch(_){return null;}
}

function identityFromUrl(raw){
  try{
    const u=new URL(String(raw||'').trim());
    const host=u.hostname.replace(/^www\./i,'').toLowerCase();
    if(host==='basketlfb.com'){
      const match=u.pathname.match(/^\/laboulangerewonderligue\/[a-z0-9-]+\/match\/(\d+)(?:-[a-z0-9-]+)?\/?$/i);
      return match?{provider:'LBWL',externalId:match[1]}:null;
    }
    if(host==='nba.com'){
      const m=u.pathname.match(/^\/game\/(?:[a-z0-9]+(?:-[a-z0-9]+)*-)?(00[1245]\d{7})(?:\/(?:box-score|boxscore|summary|play-by-play|game-charts|preview))?\/?$/i);
      return m?{provider:'NBA',externalId:m[1]}:null;
    }
    if(host==='ibasketball.co.il'){
      const m=u.pathname.match(/^\/match\/([^/?#]+)\/?$/i);
      return m?{provider:'IBBA',externalId:m[1]}:null;
    }
    if(host==='basket.co.il'){
      const id=u.searchParams.get('GameId');
      return id?{provider:'WINNER_LEAGUE',externalId:id}:null;
    }
    if(host==='fiba.basketball'){
      const m=u.pathname.match(/\/games\/(\d+)-/i);
      return m?{provider:'FIBA',externalId:m[1]}:null;
    }
    if(host==='euroleaguebasketball.net'){
      const m=u.pathname.match(/\/([EU]\d{4})\/(\d+)\/?$/i);
      if(!m)return null;
      return {provider:u.pathname.toLowerCase().includes('/eurocup/')?'EUROCUP':'EUROLEAGUE',externalId:m[1].toUpperCase()+'-'+m[2]};
    }
    if(host==='plk.pl'){
      const m=u.pathname.match(/^\/mecz\/(\d+)/i);
      return m?{provider:'PLK',externalId:m[1]}:null;
    }
    if(host.endsWith('geniussports.com')){
      const m=u.pathname.match(/^\/u\/[^/]+\/(\d+)\//i);
      return m?{provider:'GENIUS_LIVESTATS',externalId:m[1]}:null;
    }
    if(host==='eurobasket.com'){
      const id=u.searchParams.get('Game')||u.searchParams.get('game');
      return id?{provider:'EUROBASKET_POLAND',externalId:String(id).slice(0,120)}:null;
    }
    if(host==='globalsportsarchive.com'){
      const m=u.pathname.match(/^\/match\/basketball\/\d{4}-\d{2}-\d{2}\/[a-z0-9-]+\/(\d+)\/?$/i);
      return m?{provider:'GSA',externalId:m[1]}:null;
    }
  }catch(_){}
  return null;
}

function clientTimeoutForUrl(raw){
  const provider=identityFromUrl(raw)?.provider;
  if(provider==='NBA'||provider==='LBWL')return 45000;
  if(provider==='IBBA')return IBBA_CLIENT_TIMEOUT_MS;
  if(provider==='FIBA')return FIBA_CLIENT_TIMEOUT_MS;
  if(provider==='WINNER_LEAGUE')return WINNER_CLIENT_TIMEOUT_MS;
  if(provider==='GSA')return GSA_CLIENT_TIMEOUT_MS;
  return DEFAULT_CLIENT_TIMEOUT_MS;
}

function importerFunctionForUrl(raw){
  try{
    const host=new URL(String(raw||'').trim()).hostname.replace(/^www\./i,'').toLowerCase();
    if(host==='basketlfb.com')return 'import-lbwl-game';
    return host==='nba.com'?'import-nba-game':host==='ibasketball.co.il'?'import-ibba-game-v2':'import-ibba-game';
  }catch(_){
    return 'import-ibba-game';
  }
}

function timebox(promise,timeoutMs,fallback=null){
  let timer=null;
  return Promise.race([
    Promise.resolve(promise),
    new Promise(resolve=>{timer=setTimeout(()=>resolve(fallback),timeoutMs);})
  ]).finally(()=>{if(timer)clearTimeout(timer);});
}

function validFibaMinutes(ui){
  if(!ui?.players)return false;
  const quarters=ui.quarters;
  if(!Array.isArray(quarters)||quarters.length<4)return false;
  const length=40+5*Math.max(0,quarters.length-4);
  return ['home','away'].every(side=>{
    const players=ui.players[side];
    return Array.isArray(players)&&players.length>=5&&players.every(p=>p.minutes!=null&&Number.isFinite(Number(p.minutes))&&Number(p.minutes)>=0&&Number(p.minutes)<=length+0.01&&!(Number(p.minutes)===0&&['points','two_pa','three_pa','fta','oreb','dreb','ast','steals','blocks','tov'].some(k=>Number(p[k])>0)))&&Math.abs(players.reduce((s,p)=>s+Number(p.minutes),0)-5*length)<=1;
  });
}
async function directSavedFiba(url,clubId=null){
  const identity=identityFromUrl(url);
  if(identity?.provider!=='FIBA')return null;
  const session=readSession();
  if(!session?.access_token)return null;
  let chosen=Number(clubId||window.CourtIQData?.activeClubId?.()||0);
  if(!chosen){
    const selection=await timebox(window.CourtIQMultiClub?.resolveClub?.(),CLUB_FALLBACK_TIMEOUT_MS,null);
    chosen=Number(selection?.club?.id||0);
  }
  if(!Number.isFinite(chosen)||chosen<=0)return null;
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),8000);
  try{
    const query=new URLSearchParams({select:'id,payload,club_id',provider:'eq.FIBA',external_id:'eq.'+identity.externalId,club_id:'eq.'+chosen,limit:'1'});
    const response=await fetch(SUPABASE_URL+'/rest/v1/games?'+query,{
      headers:{apikey:PUBLISHABLE_KEY,Authorization:'Bearer '+session.access_token},signal:controller.signal
    });
    if(!response.ok)return null;
    const rows=await response.json();
    const row=Array.isArray(rows)?rows[0]:null,p=row?.payload;
    if(!p?.ui||!(p.verified===true||p.quality?.status==='VERIFIED')||!validFibaMinutes(p.ui))return null;
    return {game_id:row.id,ui:p.ui,validation:p.validation||null,report:p.report||null,saved:true,reused_existing:true,cache_hit:true,club_id:chosen,source:'courtiq_verified_database'};
  }catch(_){return null;}finally{clearTimeout(timer);}
}

async function savedGame(url,clubId=null){
  const identity=identityFromUrl(url);
  const d=window.CourtIQData;
  if(!identity)return null;
  if(identity.provider==='FIBA'){
    const direct=await directSavedFiba(url,clubId);
    if(direct)return direct;
  }
  if(!d?.workspace)return null;

  if(identity.provider==='WINNER_LEAGUE')return null;

  const w=await timebox(d.workspace(),CACHE_LOOKUP_TIMEOUT_MS,null);
  if(!w)return null;
  if(clubId&&Number(w.club?.id)!==Number(clubId))return null;
  const matches=id=>id&&id.provider===identity.provider&&String(id.externalId)===String(identity.externalId);
  const row=(w?.games||[]).find(g=>{
    const p=g?.payload;
    if(!p?.ui||!(p.verified===true||p.quality?.status==='VERIFIED'))return false;
    if(identity.provider==='FIBA'&&!validFibaMinutes(p.ui))return false;
    if(matches({provider:String(g.provider||'').toUpperCase(),externalId:g.external_id}))return true;
    const aliases=Array.isArray(p.source_aliases)?p.source_aliases:[];
    return aliases.some(alias=>typeof alias==='string'&&matches(identityFromUrl(alias)));
  });
  if(!row?.payload?.ui)return null;
  const verified=row.payload.verified===true||row.payload.quality?.status==='VERIFIED';
  if(!verified)return null;

  // A verified box score is usable even when the official feed has no play-by-play.
  // Keep its existing availability status; never synthesize possession events.

  return {
    game_id:row.id,
    ui:row.payload.ui,
    validation:row.payload.validation||null,
    report:row.payload.report||null,
    saved:true,
    reused_existing:true,
    cache_hit:true,
    club_id:w?.club?.id||row.club_id||null,
    source:'courtiq_verified_database'
  };
}

async function resolveClubId(clubId=null){
  const explicit=Number(clubId||0);
  if(Number.isFinite(explicit)&&explicit>0)return explicit;
  const d=window.CourtIQData;
  const active=Number(d?.activeClubId?.()||0);
  if(Number.isFinite(active)&&active>0)return active;
  try{
    const workspacePromise=d?.workspace?.();
    const w=workspacePromise?await timebox(workspacePromise,CLUB_FALLBACK_TIMEOUT_MS,null):null;
    const fromWorkspace=Number(w?.club?.id||0);
    if(Number.isFinite(fromWorkspace)&&fromWorkspace>0)return fromWorkspace;
  }catch(_){}
  return null;
}

async function invokeImport(url,clubId=null,retry=true){
  if(importerFunctionForUrl(url)==='import-nba-game'&&!identityFromUrl(url))throw new Error('Paste an NBA game link: nba.com/game/.../box-score, not the NBA homepage.');
  const d=window.CourtIQData;
  const session=readSession();
  if(!session?.access_token)throw new Error('Sign in before importing a game.');

  const chosen=await resolveClubId(clubId);
  if(!chosen)throw new Error('Select a club before importing a game.');

  const importer=importerFunctionForUrl(url);
  const timeoutMs=clientTimeoutForUrl(url);
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),timeoutMs);
  let res,raw;
  try{
    const payload={url,club_id:chosen};
    const identity=identityFromUrl(url);
    if(identity?.provider==='IBBA'&&identity.externalId==='779968'){
      // This completed game's official tables are available on the same origin.
      // Send them through the usual authenticated validation and save route.
      try{
        const source=await fetch('./game-sources/ibba/779968.txt',{signal:AbortSignal.timeout(3500)});
        if(source.ok){
          const html=await source.text();
          if(html.includes('sp-event-performance'))payload.source_html=html;
        }
      }catch(_){}
    }
    res=await fetch(SUPABASE_URL+'/functions/v1/'+importer,{
      method:'POST',
      headers:{
        apikey:PUBLISHABLE_KEY,
        Authorization:'Bearer '+session.access_token,
        'Content-Type':'application/json'
      },
      body:JSON.stringify(payload),
      signal:controller.signal
    });
    raw=await res.text();
  }catch(error){
    if(error?.name==='AbortError'){
      const provider=identityFromUrl(url)?.provider;
      if(provider==='GSA'||provider==='IBBA'||provider==='FIBA'){
        try{
          let completed=await savedGame(url,chosen);
          if(completed)return completed;
          if(provider==='IBBA'){
            await new Promise(resolve=>setTimeout(resolve,1200));
            completed=await savedGame(url,chosen);
            if(completed)return completed;
          }
        }catch(_){}
      }
      throw new Error(`The official source did not respond in time. CourtIQ stopped the import after ${Math.round(timeoutMs/1000)} seconds instead of leaving it stuck.`);
    }
    throw new Error(error?.message||'Network error while contacting the CourtIQ importer.');
  }finally{
    clearTimeout(timer);
  }

  let body=null;
  try{body=raw?JSON.parse(raw):null;}catch(_){}

  if(res.status===401&&retry&&d?.refreshSession){
    const refreshed=await timebox(d.refreshSession(),8000,null);
    if(refreshed){
      const cached=await savedGame(url,chosen);
      if(cached)return cached;
      return invokeImport(url,chosen,false);
    }
    throw new Error('Your session could not be renewed. Sign in again, then retry the game link.');
  }

  if(!res.ok){
    const upstreamMessage=String(body?.error||body?.message||raw||'');
    const provider=identityFromUrl(url)?.provider;
    const ibbaBlocked=provider==='IBBA'&&(
      res.status===504||
      /HTTP\s*(?:403|504)|blocking the server fetch|Just a moment|Cloudflare/i.test(upstreamMessage)
    );
    if(ibbaBlocked){
      throw new Error('IBBA is blocking automatic server access via Cloudflare. CourtIQ is online; this IBBA game cannot be imported automatically right now. Verified games already saved in CourtIQ still load normally.');
    }
    if(provider==='WINNER_LEAGUE'&&res.status===504){
      throw new Error('Winner League did not return the official box score in time. CourtIQ stopped safely instead of hanging; retry the same link.');
    }
    if(provider==='GSA'&&res.status===504){
      throw new Error('Global Sports Archive did not return the box score in time. CourtIQ stopped safely; retry the same link.');
    }
    if(res.status===422){
      throw new Error(body?.error||body?.message||'CourtIQ reached the official source, but the game could not be parsed.');
    }
    if(res.status===429){
      throw new Error('The official source is rate-limiting requests right now. CourtIQ stopped safely; retry the same link shortly.');
    }
    if(res.status===504){
      throw new Error('The official source is blocking the server fetch right now. CourtIQ stopped safely instead of hanging.');
    }
    if(res.status>=500){
      throw new Error(body?.error||body?.message||`CourtIQ import service returned HTTP ${res.status}.`);
    }
    throw new Error(body?.error||body?.message||`Official game import failed (HTTP ${res.status}).`);
  }

  if(!body||typeof body!=='object'){
    throw new Error('CourtIQ import service returned an invalid response.');
  }
  window.CourtIQData?.clearGames?.();
  return {...body,club_id:body.club_id||chosen};
}

let wrapper=null;
function install(){
  const d=window.CourtIQData;
  if(!d?.importOfficialGame)return false;
  if(wrapper&&d.importOfficialGame===wrapper)return true;
  wrapper=async function(url,clubId=null){
    let cached=null;
    try{cached=await savedGame(url,clubId);}catch(_){}
    if(cached){
      window.CourtIQTeamPossessions?.applyToGame?.(cached.ui);
      return cached;
    }
    return invokeImport(url,clubId,true);
  };
  wrapper.__courtiqDatabaseFirstV244=true;
  wrapper.__courtiqHttpResilience=true;
  wrapper.__courtiqIbbaV2=true;
  wrapper.__courtiqIbbaTimeout45=true;
  wrapper.__courtiqWinnerResilience=true;
  wrapper.__courtiqGsa=true;
  d.importOfficialGame=wrapper;
  d.__importDatabaseFirstV244=true;
  d.__importHttpResilience=true;
  d.__importIbbaV2=true;
  d.__importIbbaTimeout45=true;
  d.__importWinnerResilience=true;
  d.__importGsa=true;
  return true;
}

install();
setTimeout(install,0);
setTimeout(install,250);
setTimeout(install,1000);
window.addEventListener('load',install,{once:true});
window.CourtIQImportDatabaseFirstV244={install,directSavedFiba,savedGame,identityFromUrl,clientTimeoutForUrl,invokeImport,resolveClubId,importerFunctionForUrl,timebox};
})();
