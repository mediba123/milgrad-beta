'use strict';
(() => {
 const el=id=>document.getElementById(id), cfg=window.MILGRAD_CONFIG||{};
 let client, epoch=0, idle;
 const hide=()=>{epoch++;el("usage")?.replaceChildren();clearTimeout(idle);el('metrics').hidden=true;el('cards').replaceChildren();el('trend').replaceChildren();el('refresh').hidden=true};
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
 async function traffic(current){
   const root=el('usage');if(!root)return;
   root.textContent='Loading optional analytics…';
   try{
     const {data:d,error}=await client.rpc('milgrad_usage_summary');
     if(current!==epoch)return;
     if(error||!d)throw Error();
     if(!d.since){root.textContent='Waiting for the first opted-in visit. No historical tracking data.';return}
     const frag=document.createDocumentFragment();
     function line(value,tag='p'){const x=document.createElement(tag);x.textContent=value;frag.append(x)}
     function row(label,value){
       const x=document.createElement('div'),n=document.createElement('strong');
       x.style.cssText='display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--line)';
       n.style.color='var(--gold)';n.textContent=value;x.append(label,n);frag.append(x)
     }
     const rate=(a,b)=>b?Math.round(count(a)/count(b)*1000)/10+'%':'—';
     line('Earliest retained visit · '+d.since+' UTC');
     row('Unique browsers',count(d.visitors));row('Returning browsers',count(d.returning));
     line('Returning means seen on an earlier UTC day within the last 120 days.');
     line('Registration','h3');row('Browsers attempting signup',count(d.attempts));row('Browsers with signup errors',count(d.failures));row('Verified conversions',count(d.conversions));row('Visitor conversion',rate(d.conversions,d.visitors));
     line('A conversion estimates a new account opened after verification within 7 days, using the same browser that attempted signup on the creation date. Errors count browsers, including successful retries.');
     const names={overview:'Overview',guide:'Guide',profile:'Profile',courses:'Courses',funding:'Funding',study:'Study',smartpath:'Smart Path',catalog:'Catalog',semester:'Semester',settings:'Settings',help:'Help',education:'Education guide',transfer:'Transfer guide',tuition:'Tuition assistance',graduation:'Graduation guide',station:'Duty station guide',start:'Start your education'};
     for(const [title,obj] of [['Traffic sources',d.sources],['Tools and guides opened',d.features]]){
       line(title,'h3');line(obj===d.sources?'First recorded source per browser in the period. Missing referrals count as direct or unknown.':'Distinct browsers per tool. Opening a tool does not indicate completion.');
       if(!obj)line('No recorded activity.');
       for(const [k,v] of Object.entries(obj||{}).sort((a,b)=>b[1]-a[1]))row(names[k]||k,count(v))
     }
     line('Signed-in browser retention','h3');
     line('Return on the exact day after first observed signed-in use. Includes checkpoints in the previous 29 complete UTC days. This measures browsers, not individual people.');
     for(const r of d.retention)row('Day '+count(r.n),count(r.eligible)?rate(r.retained,r.eligible)+' · '+r.retained+'/'+r.eligible:'No eligible browsers yet');
     root.replaceChildren(frag);
   }catch{if(current===epoch)root.textContent='Optional analytics unavailable. Refresh to retry.'}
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
     render(r.data);void traffic(current);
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