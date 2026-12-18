(()=>{
const form=document.querySelector('#estimate'), fields=form.elements, out=document.querySelector('#result');
let draft, used=false;
function calculate(){
 draft=null;
 const [degree,school,total,minimum,cap,here,college,military,sophia,study]=Array.from(form.querySelectorAll('select,input'),e=>e.type==='number'?e.valueAsNumber:e.value);
 if(!form.checkValidity()||Math.max(minimum,cap,here)>total){
  out.textContent='Fill in all fields with whole credits. The minimum, transfer limit and credits earned here cannot exceed the degree total.';return;
 }
 const proposed=college+military+sophia+study;
 const transfer=Math.min(proposed,cap,total-Math.max(here,minimum));
 const done=here+transfer,left=total-done,pct=Math.floor(done*100/total);
 draft={degree,school,total,minimum,here,transfer,expires:Date.now()+3600000};
 out.innerHTML=`<small>Estimated progress</small><h2>${pct}%</h2><progress max="${total}" value="${done}"></progress>
 <p>${done} of ${total} credits could apply</p><hr><h3>${left} credits left</h3>
 <p>About ${Math.ceil(left/3)} three-credit classes. At least ${Math.max(0,minimum-here)} more credits at this school.</p>
 <p>${here} earned here + ${transfer} potential transfer credits. ${proposed-transfer} excluded by your limits.</p>
 <button type="button" id="keep">Save my degree plan →</button>
 <p style="font-size:14px">Sign in or register to save. Transfers stay pending. Your draft stays in this tab for up to an hour.</p>`;
 document.getElementById('keep').onclick=()=>{
  try{sessionStorage.setItem('mgEstimate',JSON.stringify(draft));location.href='index.html#estimate'}
  catch{out.append(' Allow tab storage to continue or print this estimate.')}
 };
}
form.oninput=e=>{
 if(!used){used=true;window.mgFunnel?.('calculate')}
 if(e.target===fields.degree){
  const bachelor=fields.degree.value==='bachelor';
  fields.total.value=bachelor?120:60;fields.minimum.value=bachelor?30:15;fields.cap.value=bachelor?90:45;
 }
 calculate();
};
form.onreset=()=>setTimeout(calculate);
form.onsubmit=e=>{e.preventDefault();calculate();out.focus()};
calculate();
})();
