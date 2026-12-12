'use strict';
(() => {
 const el=id=>document.getElementById(id), cfg=window.MILGRAD_CONFIG||{};
 let client, epoch=0, idle;
 const hide=()=>{epoch++;clearTimeout(idle);el('metrics').hidden=true;el('cards').replaceChildren();el('trend').replaceChildren();el('refresh').hidden=true};
 const deny=msg=>{hide();el('status').textContent=msg};
 const count=v=>{if(!Number.isSafeInteger(v)||v<0)throw Error('Invalid metrics');return v};
 function render(d){
   const total=count(d.accounts), confirmed=count(d.confirmed);
   if(confirmed>total||!Array.isArray(d.daily_signups)||d.daily_signups.length!==14)throw Error('Invalid metrics');
   const cards=[['Registered accounts',total],['Verified accounts',confirmed],['Pending verification',total-confirmed],['New accounts · 7 days',count(d.new_7d)],['Signed in · 7 days',count(d.signed_in_7d)],['Signed in · 30 days',count(d.signed_in_30d)],['Saved academic plans',count(d.saved_plans)],['Plans updated · 7 days',count(d.updated_plans_7d)],['Stored feedback',count(d.feedback_total)],['Open feedback',count(d.feedback_open)],['Verification rate',total?Math.round(confirmed/total*100)+'%':'—']];
   el('cards').replaceChildren(...cards.map(([name,value])=>{const div=document.createElement('div'),label=document.createElement('span'),strong=document.createElement('strong');div.className='metric';label.textContent=name;strong.textContent=String(value);div.append(label,strong);return div}));
   const max=Math.max(1,...d.daily_signups.map(row=>count(row.total)));
   el('trend').replaceChildren(...d.daily_signups.map(row=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(row.day))throw Error('Invalid date');const div=document.createElement('div'),label=document.createElement('span'),track=document.createElement('div'),bar=document.createElement('div'),value=document.createElement('output');div.className='barrow';label.textContent=row.day.slice(5);track.className='track';track.setAttribute('aria-hidden','true');bar.className='bar';bar.style.width=(row.total/max*100)+'%';track.append(bar);value.textContent=String(row.total);div.append(label,track,value);return div}));
   const when=new Date(d.as_of);if(!Number.isFinite(when.getTime()))throw Error('Invalid timestamp');el('status').textContent='Updated '+when.toLocaleString();el('metrics').hidden=false;el('refresh').hidden=false;
   idle=setTimeout(()=>{deny('Dashboard locked after inactivity. Refresh to verify access again.');el('refresh').hidden=false},5*60*1000);
 }
 async function load(){
   hide();const current=epoch;el('status').textContent='Verifying access…';
   try{
     const {data,error}=await client.auth.getUser();
     if(current!==epoch)return;
     if(error||!data?.user){deny('Sign in to MilGrad first, then reopen this page.');return}
     const r=await client.rpc('milgrad_admin_metrics');
     if(current!==epoch)return;
     if(r.error||!r.data){deny('Dashboard unavailable or administrator access not granted.');el('refresh').hidden=false;return}
     render(r.data);
   }catch(_){if(current===epoch){deny('Unable to load metrics. No figures are being displayed.');el('refresh').hidden=false}}
 }
 try{
   if(!/^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(cfg.url||'')||!/^sb_publishable_/.test(cfg.publishableKey||'')||!window.supabase?.createClient)throw Error('Configuration');
   client=window.supabase.createClient(cfg.url,cfg.publishableKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
   el('refresh').addEventListener('click',load);
   client.auth.onAuthStateChange((event)=>{if(event==='SIGNED_OUT'||event==='USER_UPDATED'||event==='SIGNED_IN'){hide();el('status').textContent='Session changed. Verify access again.';el('refresh').hidden=false}});
   document.addEventListener('visibilitychange',()=>{if(document.hidden)hide();else load()});
   window.addEventListener('pagehide',hide);
   load();
 }catch(_){deny('Dashboard configuration is unavailable.')}
})();