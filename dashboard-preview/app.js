const $=id=>document.getElementById(id),paths=['M3 10 12 3 21 10V21H15V14H9V21H3Z','M2 8 12 3 22 8 12 13Z M6 11V16Q12 21 18 16V11M22 8V15','M16 16L22 22 M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10','M2 6H22V20H2Z M2 10H22M6 15H10','M4 5H20V21H4ZM8 2V8M16 2V8M4 11H20','M3 6H7M11 6H21M3 17H13M17 17H21M7 3H11V9H7ZM13 14H17V20H13Z']
const icon=i=>'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+paths[i]+'"/></svg>'
const titles=['Home','My degree','Find courses','Funding','Timeline'],schools=['UMGC','WGU'],degree=['Business Administration & Management','Business Management'],versions=['2026–27','BSMGT 202605'],source=['https://www.umgc.edu/online-degrees/bachelors/business-administration-management','https://www.wgu.edu/content/dam/wgu-65-assets/western-governors/documents/institutional-catalog/2026/catalog-december-2026.pdf#page=73'],guide=['https://umgc.sophia.org/','https://wgucollegeofbusiness.sophia.org/']
function fresh(k,sample){
 let p={sample,rate:k?0:250,aid:0,pace:k?12:6,months:k?6:4,start:'2027-01',r:{},goal:'transfer',role:sample?'Active duty':'Choose later',enrolled:false}
 if(sample)for(let [i,x] of programs[k].entries()){
 if(k?i<12:[0,3,4,8,11,12,14,15,22,23,24,25].includes(i))p.r[x.id]={s:'applied',t:i<16&&x.options.length?x.n:0,v:i===25&&!k?5:x.n,o:i<16&&x.options.length?0:'school'}
 }
 return p
}
let state;try{state=JSON.parse(localStorage.getItem('mg-trial-3'))}catch{}
state??={k:0,plans:[fresh(0,true),fresh(1,true)]}
let k,p,rows,total,done,left,unit,transfer,review,planned,page=0,timer,local=true
function save(){try{localStorage.setItem('mg-trial-3',JSON.stringify(state))}catch{local=false}}
const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0),money=v=>v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2})
function calc(){
 k=state.k;p=state.plans[k];unit=k?'CUs':'credits'
 rows=programs[k].map((x,i)=>{let r=p.r[x.id]||{},o=r.o??0;return {...x,i,s:r.s||'open',v:r.v||0,t:r.t||0,o,course:x.options[o]?.[1]||x.name}})
 total=sum(rows,x=>x.n);done=sum(rows,x=>x.v);left=total-done;transfer=sum(rows,x=>x.t);review=rows.filter(x=>x.s==='review');planned=rows.filter(x=>x.s==='planned')
}
const groups=()=>[...new Set(rows.map(x=>x.g))]
function candidates(){
 const priority=x=>k?x.i:([0,9,4,3,8].includes(x.i)?[0,9,4,3,8].indexOf(x.i):x.i+10)
 return rows.filter(x=>x.s==='open'&&x.options.length&&(!k?transfer+x.n<=90:!p.enrolled)).sort((a,b)=>priority(a)-priority(b))
}
function next(){return review[0]||rows.find(x=>x.s==='active')||planned[0]||(p.goal==='transfer'&&candidates()[0])||rows.find(x=>x.s==='open'&&x.id!=='BMGT 495')||rows.find(x=>x.s==='open')}
const labels={open:'Open',review:'Awaiting review',planned:'Planned',active:'In progress',applied:'Applied',rejected:'Transfer declined'}
const bar=(v,n)=>'<div class=bar><i style="width:'+100*v/n+'%"></i></div>'
function courseLine(x,find=false){return '<div class=line><div><b>'+(find&&x.s!=='open'?x.course:find?x.options[0]?.[1]||x.name:x.name)+'</b><small>'+x.id+' · '+x.v+' of '+x.n+' '+unit+(find&&x.options.length>1?' · '+x.options.length+' options':'')+'</small></div><button class=outline onclick="edit('+x.i+')">'+(x.s==='open'?'Review':labels[x.s])+'</button></div>'}
function draw(){
 calc()
 $('settings').innerHTML=icon(5)+'Plan settings'
 $('nav').innerHTML=titles.map((t,i)=>'<button '+(i===page?'class=active aria-current=page':'')+' onclick="go('+i+')">'+icon(i)+t+'</button>').join('')
 $('head').innerHTML='<div><h1>'+(page?titles[page]:p.sample?'Welcome':'My degree plan')+'</h1><small>'+ (p.sample?'Sample plan':'Personal plan')+' · '+schools[k]+' · '+versions[k]+'</small></div><button class=outline onclick="setup('+p.sample+')">'+(p.sample?'Start my plan':'Edit plan')+'</button>'
 $('foot').innerHTML='Planning estimates only. Your school decides which credits apply. '+(local?'Saved in this browser only.':'Temporary session only.')+'<br><a target=_blank rel=noopener href="'+source[k]+'">Degree requirements</a><a target=_blank rel=noopener href="'+guide[k]+'">Sophia transfer guide</a>'+(k?'<a target=_blank rel=noopener href="https://partners.wgu.edu/transfer-pathway-agreement?collegeCode=BU&instId=796&programId=187&uniqueId=BSMGT7112">WGU pathways</a>':'')
 $('view').innerHTML=[home,degreeView,find,funding,timeline][page]()
 if(page===2)filter()
}
function go(i){page=i;draw();window.scrollTo(0,0)}
function home(){
 let x=next(),isTransfer=x&&x.options.length&&x.s==='open'&&p.goal==='transfer'&&candidates().includes(x)
 let tag=x?.s==='review'?'Check your transfer':x?.s==='active'?'In progress':x?.s==='planned'?'Up next':isTransfer?'Suggested Sophia course':'Your next step'
 let msg=!x?(left?'Review declined transfers and choose another way to meet those requirements.':'Ask your school to check graduation eligibility.'):x.s==='review'?'Check your evaluation before taking another course for '+x.id+'. These units are still outside your applied total.':isTransfer?'This could cover '+x.id+' in your '+x.g.toLowerCase()+' requirements. Your plan shows no credit applied here yet.':x.s==='planned'?'You saved this course. Confirm availability and prerequisites before enrolling.':x.s==='active'?'Finish this course, then update your plan when the school posts your credit.':'This requirement is still open. Review your school’s options and prerequisites.'
 return '<section class=hero>'+$('art').innerHTML+'<div class=eyebrow>'+schools[k]+' · Bachelor of Science</div><h2>'+degree[k]+'</h2><strong>'+done+'</strong> / '+total+' '+unit+' applied'+bar(done,total)+'<small>'+Math.round(done/total*100)+'% complete &nbsp; · &nbsp; '+left+' '+unit+' left</small></section><div class=grid><article><div class=flex><span class=icon>'+icon(1)+'</span><span class=eyebrow>'+tag+'</span></div><h2>'+(x?(isTransfer||x.s!=='open'?x.course:x.name):'Review your degree')+'</h2>'+(x?'<span class=tag>'+x.id+' · '+(x.n-x.v)+' '+unit+'</span>':'')+'<p>'+msg+'</p><div class=actions>'+(x?'<button class=primary onclick="edit('+x.i+')">Review details</button>':'')+'<button class=link onclick="go(2)">Find courses</button></div></article><article><div class=between><h2>Degree progress</h2><button class=link onclick="go(1)">View all</button></div>'+groups().slice(0,4).map(groupBar).join('')+(k?'<small>First four catalog terms shown</small>':'')+'</article></div><article class=compact><div class=between><h2>My courses</h2><button class=link onclick="go(1)">Manage credits</button></div>'+([...review,...rows.filter(x=>x.s==='active'),...planned,...rows.filter(x=>x.s==='applied')].slice(0,3).map(x=>courseLine(x,true)).join('')||'<small>Add your completed courses to personalize the next step.</small>')+'</article>'
}
function groupBar(g){let a=rows.filter(x=>x.g===g),v=sum(a,x=>x.v),n=sum(a,x=>x.n);return '<div class=group><div class=between><small>'+g+'</small><small>'+v+' / '+n+'</small></div>'+bar(v,n)+'</div>'}
function degreeView(){return '<h2>'+degree[k]+'</h2><p>'+done+' of '+total+' '+unit+' applied · '+transfer+' transferred · '+sum(review,x=>x.n)+' awaiting review</p><small>'+(k?'CUs are competency units. Terms follow the catalog’s sample sequence.':'Core codes show example options where alternatives are allowed. Enter general education and electives separately, outside the core. Up to 90 credits may transfer.')+'</small>'+groups().map(g=>'<article class=list>'+groupBar(g)+rows.filter(x=>x.g===g).map(x=>courseLine(x)).join('')+'</article>').join('')}
function find(){return '<h2>Sophia matches for '+schools[k]+'</h2><p>Search by Sophia course, school requirement or course code. Each requirement counts once, even when several options match.</p><input type=search placeholder="Search courses or codes" aria-label="Search courses" oninput="filter()" id=q><div class=note>'+(k?'These are potential matches from Sophia’s business guide. Check your WGU pathway and transfer timing before enrolling.':(90-transfer)+' credits of transfer capacity remain before other limits. Check upper-level and major requirements separately.')+'</div><article id=results></article>'}
function filter(){let q=$('q').value.trim().toLowerCase(),a=rows.filter(x=>x.options.length&&[x.id,x.name,...x.options.flat()].join(' ').toLowerCase().includes(q)).sort((a,b)=>(a.s!=='open')-(b.s!=='open'));$('results').innerHTML=a.map(x=>courseLine(x,true)+(x.options.length>1?'<small>Alternatives for this slot · '+x.options.map(o=>o[1]).join(' / ')+'</small>':'')).join('')||'No matching transfer in this preview. Check the Sophia guide below.'}
function dialog(title,html,submit,button='Save changes'){
 $('modal').innerHTML='<div class=between><h2>'+title+'</h2><button aria-label="Close" onclick="document.querySelector(\'dialog\').close()">✕</button></div><form id=entry>'+html+'<div class=actions><button class=primary>'+button+'</button><button type=button class=outline onclick="document.querySelector(\'dialog\').close()">Cancel</button></div></form>'
 $('entry').onsubmit=e=>{e.preventDefault();if(submit(Object.fromEntries(new FormData(e.target)))===false)return;$('modal').close();save();draw();$('toast').textContent=local?'Plan updated':'Updated for this session';clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2100)}
 $('modal').showModal()
}
function select(name,title,items,v){return '<label>'+title+'<select name="'+name+'">'+Object.entries(items).map(([a,b])=>'<option value="'+a+'" '+(String(v)===a?'selected':'')+'>'+b+'</option>').join('')+'</select></label>'}
function num(name,title,v,max=100000,min=0,step=1){return '<label>'+title+'<input required type=number name="'+name+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"></label>'}
function edit(i){
 let x=rows[i],bulk=!k&&i>=22,opts=x.options,limit=!k&&transfer-x.t+x.n>90,low=!k&&[3,8,19,20].includes(i)
 dialog(x.name,'<p>'+(!k&&[15,16,17,19,20,13].includes(i)?'Example option · ':'')+x.id+' · '+x.g+' · '+x.n+' '+unit+'</p>'+(opts.length?'<div class=note>'+opts.map(([a,b])=>b+' (SOPH-'+a+')').join('<br>')+'<br>'+(opts.length>1?'These alternatives fill only one slot. ':'')+(low?'Lower-level credit only. ':'')+(x.v?'Already recorded. Avoid taking a duplicate. ':limit?'This option would exceed the transfer cap. ':k?'Confirm the match in your WGU pathway. ':'Confirm applicability with UMGC.')+'</div><a target=_blank rel=noopener href="'+guide[k]+'">See transfer guide</a>':'')+
 (bulk?num('v','Credits applied to this category',x.v,x.n)+num('t','Of those, how many transferred?',x.t,x.n):
 (opts.length?select('o','Course route',Object.fromEntries([...opts.map((o,j)=>[j,'Sophia · '+o[1]]),['school','School or another provider']]),x.o==='school'||(x.s==='open'&&(p.goal==='school'||k&&p.enrolled||limit))?'school':x.o):'')+
 select('s','Course status',{...labels,review:'Completed, awaiting review',applied:'Applied on official evaluation'},x.s)+
 select('origin','Source if applied',{school:'At this school',transfer:'Transfer credit'},x.t||(!x.v&&opts.length&&x.o!=='school'&&!(x.s==='open'&&(p.goal==='school'||k&&p.enrolled||limit)))?'transfer':'school'))+
 '<small>Only record applied credit after your school confirms it. Editing this entry replaces its previous value.</small><p id=error role=alert></p>',d=>{
 let v=bulk?+d.v:d.s==='applied'?x.n:0,t=bulk?+d.t:d.origin==='transfer'?v:0
 if(t>v||(!k&&transfer-x.t+t>90)){ $('error').textContent='Transferred credits cannot exceed applied credits or UMGC’s 90-credit cap.';return false}
 if(d.o!==undefined&&d.o!=='school'&&v&&d.origin==='school'){$('error').textContent='For Sophia, select transfer credit. For school credit, change the course route.';return false}
 if(!k&&limit&&d.o!==undefined&&d.o!=='school'&&d.s==='planned'){$('error').textContent='Choose a school route to stay within the transfer limit.';return false}
 p.r[x.id]={s:bulk?(v===x.n?'applied':'open'):d.s,v,t,o:!opts.length||d.o==='school'?'school':Number(d.o||0)}
 },'Update plan')
 let route=$('entry').elements.o;if(route)route.onchange=()=>$('entry').elements.origin.value=route.value==='school'?'school':'transfer'
}
function setup(start=false){
 dialog('Choose your plan',select('school','Degree program',{0:'UMGC · Business Administration & Management',1:'WGU · Business Management'},k)+select('mode','Plan',{keep:'Open saved plan',blank:'Start a blank plan',demo:'Load a sample'},start?'blank':'keep')+select('role','Background',['Choose later','Active duty','Veteran','Military family','Civilian'],['Choose later','Active duty','Veteran','Military family','Civilian'].indexOf(p.role))+select('goal','Show first',{transfer:'Sophia transfer options',school:'School requirements'},p.goal)+select('enrolled','Already started at WGU?',{no:'No or not applicable',yes:'Yes, skip new transfer suggestions'},p.enrolled?'yes':'no')+'<small>Starting fresh replaces this program’s local plan. Each school has its own record.</small>',d=>{
 let j=+d.school
 if(d.mode!=='keep'&&!state.plans[j].sample&&Object.keys(state.plans[j].r).length&&!confirm('Replace this school’s saved plan?'))return false
 if(d.mode!=='keep')state.plans[j]=fresh(j,d.mode==='demo')
 state.k=j;let a=state.plans[j];a.role=['Choose later','Active duty','Veteran','Military family','Civilian'][d.role];a.goal=d.goal;a.enrolled=d.enrolled==='yes';if(d.mode==='blank')a.rate=0;page=d.mode==='blank'?1:0;window.scrollTo(0,0)
 },'Open plan')
 $('entry').elements.school.onchange=()=>{
 let f=$('entry').elements,a=state.plans[+f.school.value]
 f.role.value=['Choose later','Active duty','Veteran','Military family','Civilian'].indexOf(a.role)
 f.goal.value=a.goal;f.enrolled.value=a.enrolled?'yes':'no'
 }
}
function budget(){dialog('Planning assumptions',num('rate',k?'Tuition per six-month term ($)':'Tuition per credit ($)',p.rate,100000,0,.01)+num('aid','Total confirmed funding remaining ($)',p.aid,1000000,0,.01)+num('pace',unit+' per study period',p.pace,total,1)+(k?'':num('months','Months per study period',p.months,12,1))+'<label>Start month<input required type=month name=start min=2026-01 max=2100-12 value="'+p.start+'"></label>',d=>{for(let key of ['rate','aid','pace','months'])if(d[key])p[key]=+d[key];p.start=d.start})}
const periods=amount=>Math.ceil(amount/p.pace)
function funding(){
 let cost=n=>(k?periods(n):n)*p.rate, possible=Math.min(left,k?left:90-transfer,sum(review.filter(x=>x.options.length&&x.o!=='school'),x=>x.n)),tip=/Active|Military/.test(p.role)?'Check Tuition Assistance or family benefits with your education office.':p.role==='Veteran'?'Verify remaining education benefits with VA.':'Check grants and scholarships with financial aid.'
 return '<h2>Estimated remaining tuition</h2><p>'+left+' '+unit+' left · '+money(p.rate)+(k?' per term':' per credit')+' · '+money(p.aid)+' funding</p><button class=primary onclick="budget()">Edit costs and pace</button><div class=grid><article><small>Tuition before aid</small><div class=metric>'+(p.rate?money(cost(left)):'Set rate')+'</div></article><article><small>Estimated funding gap</small><div class=metric>'+(p.rate?money(Math.max(0,cost(left)-p.aid)):'Set rate')+'</div></article></div><article class=list><h2>What if transfers are accepted?</h2><p>'+(possible&&p.rate?'If '+possible+' pending '+unit+' apply, estimated tuition falls by '+money(cost(left)-cost(left-possible))+'.':'Mark completed transfers as awaiting review and enter a tuition rate to compare costs.')+'</p><small>'+tip+' Include only confirmed funding for the same period. Excludes provider costs, fees and living expenses. '+(k?'WGU savings depend on reducing the number of billed terms.':'Sample rates do not establish eligibility.')+'</small></article>'
}
function timeline(){
 let count=periods(left),[y,m]=p.start.split('-').map(Number),date=i=>new Date(y,m-1+i*p.months,0).toLocaleDateString('en-US',{year:'numeric',month:'short'})
 return '<h2>Estimated finish</h2><p>Based on '+p.pace+' '+unit+' every '+p.months+' months from '+p.start+'.</p><button class=primary onclick="budget()">Edit pace and dates</button><article class=list><div class=metric>'+(count?date(count):'Target reached')+'</div><p>'+count+' study periods remaining. Assumes steady progress with no breaks. Course availability, duty schedules and prerequisites can change this date.</p>'+Array.from({length:Math.min(count,6)},(_,j)=>'<div class=line><b>'+date(j+1)+'</b><span>'+Math.min(total,done+(j+1)*p.pace)+' of '+total+' '+unit+'</span></div>').join('')+(count>6?'<small>First six periods shown</small>':'')+'</article>'
}
draw()

