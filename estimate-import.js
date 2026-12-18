(()=>{
function readDraft(){
 try{
  const d=JSON.parse(sessionStorage.getItem('mgEstimate'));
  if(d?.expires>Date.now()&&['associate','bachelor'].includes(d.degree)&&['UMGC','AMU','ASU Online',''].includes(d.school)&&
  [d.total,d.minimum,d.here,d.transfer].every(n=>Number.isInteger(n)&&n>=0&&n<=300)&&d.total>0&&Math.max(d.here,d.minimum)+d.transfer<=d.total)return d;
 }catch{}
}
window.offerEstimate=()=>{
 const d=readDraft();
 if(!d||mode!=='account'||recovery)return;
 sessionStorage.removeItem('mgEstimate');
 if(stored){alert('Your existing plan is unchanged. Review your calculator estimate separately before editing your plan.');return}
 if(!confirm('Start a new '+(d.school||'college')+' plan for '+d.total+' credits with '+d.here+' earned here and '+d.transfer+' pending transfer credits? Replace the pending estimate with individual courses when you get your evaluation.'))return;
 Object.assign(state.profile,{school:d.school,degreeType:d.degree,target:d.total,base:d.here,resTarget:d.minimum,resBase:d.here,requirementSource:'estimate'});
 for(let n=d.transfer;n>0;n-=100)state.courses.push({id:crypto.randomUUID(),code:'EST',title:'Pending transfer estimate • replace after evaluation',level:'unknown',source:'transfer',status:'planned',credits:Math.min(100,n)});
 launch('profile');save();
};
if(location.hash==='#estimate'&&readDraft()){
 history.replaceState(null,'',location.pathname);
 if(mode==='account')window.offerEstimate();
 else if(!loading&&!recovery)document.getElementById('start').click();
}
})();
