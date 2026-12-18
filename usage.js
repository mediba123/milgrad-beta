// Optional first-party reporting. Never send URLs, form values or error messages.
(()=>{
'use strict';
const cfg=window.MILGRAD_CONFIG;
if(!cfg?.url||!cfg.publishableKey||!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(cfg.url))return;
const key='milgrad.usage.v1', day=86400000;
let channel='Direct or unknown', busy=false;
try{
 const host=new URL(document.referrer).hostname;
 const matches=name=>host===name||host.endsWith('.'+name);
 if(host!==location.hostname)channel=matches('instagram.com')?'Instagram':matches('facebook.com')||matches('fb.com')?'Facebook':/(^|\.)google\.[a-z.]+$/.test(host)?'Google':'Other referral';
}catch{}
const page=document.currentScript?.dataset.page||'visit';
const read=()=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
const blocked=()=>navigator.globalPrivacyControl===true||navigator.doNotTrack==='1';
function send(action,client){
 try{
 const v=read();
 if(!v?.id||v.pending||busy||blocked()||Date.now()>=v.until)return;
 const args={browser_id:v.id,action,channel};
 if(client){Promise.resolve(client.rpc('milgrad_record_usage',args)).catch(()=>{});return}
 post(args).catch(()=>{});
 }catch{}
}
function post(args){
 return fetch(cfg.url+'/rest/v1/rpc/milgrad_record_usage',{method:'POST',referrerPolicy:'no-referrer',credentials:'omit',keepalive:true,headers:{apikey:cfg.publishableKey,'Content-Type':'application/json'},body:JSON.stringify(args)});
}
window.mgUsage=send;
const box=document.createElement('details');
box.style.cssText='position:relative;max-width:680px;margin:16px auto;padding:12px 18px;background:#192a3a;color:#f5f8fb;border:1px solid #35475a;border-radius:12px;font:15px/1.5 system-ui';
box.innerHTML='<summary style="cursor:pointer;color:#e9c575;font-weight:650">Optional analytics</summary><p>Help improve MilGrad by sharing visits, referral categories, entry pages, tools opened, first plan saves, signup outcomes and return days using a random browser ID for 120 days. No names, grades or plan contents. You can use every feature without sharing. <a style="color:#e9c575" href="privacy.html#analytics">Details</a></p><button type="button">Allow analytics</button> <button type="button">No thanks</button><p role="status"></p>';
const [yes,no]=box.querySelectorAll('button'),note=box.querySelector('[role=status]');
for(const b of [yes,no])b.style.cssText='min-height:44px;padding:9px 12px;margin:4px;border:1px solid #e9c575;border-radius:8px;background:#192a3a;color:#e9c575;font:inherit;cursor:pointer';
function paint(){
 const v=read(),on=v?.id&&Date.now()<v.until&&!blocked();
 yes.hidden=!!on||blocked()||!!v?.pending;
 no.textContent=v?.id?'Turn off and delete history':'No thanks';
 note.textContent=blocked()?'Disabled by browser privacy settings.':on?'Analytics on for this browser.':'Analytics off.';
 box.querySelector('summary').textContent='Optional analytics · '+(on?'On':'Off');
}
const allowedPages=new Set(["active-duty-college", "amu-vs-umgc", "armyignited-guide", "best-colleges-military-transfer", "career-readiness", "credit-calculator", "duty-station-education", "education-tools", "fort-bragg-education-center", "fort-campbell-education-center", "fort-hood-education-center", "fort-jackson-education-center", "fort-leavenworth-education-center", "fort-riley-education-center", "fort-stewart-education-center", "fort-wainwright-education-center", "graduation-planning", "hunter-army-airfield-education-center", "index", "jblm-education-center", "jst-guide", "military-education-planner", "military-transfer-credits", "military-tuition-assistance", "sophia-military-transfer", "start-your-education", "umgc-vs-wgu", "university-comparison"]);
const slug=location.pathname.split('/').pop().replace(/\.html$/,'')||'index';
const originKey='mg.consent.entry';
window.mgFunnel=function(kind){
 try{
  const v=read();
  if(!v?.id||v.pending||busy||blocked()||Date.now()>=v.until||!allowedPages.has(slug))return;
  let first=sessionStorage.getItem(originKey);
  if(!allowedPages.has(first)){first=slug;sessionStorage.setItem(originKey,first)}
  fetch(cfg.url+'/rest/v1/rpc/milgrad_count_event',{method:'POST',referrerPolicy:'no-referrer',credentials:'omit',keepalive:true,headers:{apikey:cfg.publishableKey,'Content-Type':'application/json'},body:JSON.stringify({entry_page:first,event_name:kind})}).catch(()=>{});
 }catch{}
};
function visit(){if(page!=='guide')send(page);window.mgFunnel('open');if(page==='visit')window.dispatchEvent(new Event('mgUsageReady'))}
yes.onclick=()=>{
 if(blocked()||busy)return;
 try{localStorage.setItem(key,JSON.stringify({id:crypto.randomUUID(),until:Date.now()+120*day}));paint();visit();box.open=false}catch{note.textContent='Storage unavailable. Analytics stays off.'}
};
no.onclick=async()=>{
 if(busy)return;
 const v=read();busy=true;
 try{
 sessionStorage.removeItem(originKey);if(v?.id){
 localStorage.setItem(key,JSON.stringify({id:v.id,pending:true,until:0}));
 paint();
 const r=await post({browser_id:v.id,action:'forget',channel});
 if(!r.ok)throw Error();
 }
 localStorage.setItem(key,JSON.stringify({off:true}));paint();box.open=false;
 }catch{note.textContent='Could not finish. Please retry deletion when connected.'}finally{busy=false}
};
box.style.marginBottom='calc(105px + env(safe-area-inset-bottom, 0px))';document.body.append(box);paint();box.open=!read()&&!blocked();visit();
window.addEventListener('storage',paint);
})();