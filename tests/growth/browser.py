import os
os.chdir(__import__("pathlib").Path(__file__).resolve().parents[2])
from playwright.sync_api import sync_playwright
from pathlib import Path
import xml.etree.ElementTree as ET
base='http://127.0.0.1:8085/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'),args=['--no-sandbox'])
 p=b.new_page(viewport={'width':375,'height':812});p.set_default_timeout(2400)
 errors=[];events=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  if 'supabase.min.js' in r.request.url:r.fulfill(content_type='text/javascript',body="""window.supabase={createClient(){return {auth:{onAuthStateChange(){},async signUp(){return {data:{user:{identities:[{}]},session:{user:{id:'mock',email:'test@example.org',user_metadata:{}}}}}}},from(){return {select(){return this},eq(){return this},insert(x){window.saved=x;return this},async single(){return {data:{revision:1}}},async maybeSingle(){return {data:null}}}},rpc(){}}}}""")
  elif r.request.url.startswith(base):r.fulfill(path=''+r.request.url.split('/')[-1].split('?')[0])
  else:events.append(r.request.post_data);r.fulfill(status=200,body='{}')
 p.route('**/*',route)
 p.on('dialog',lambda d:(print(d.message),d.accept()))
 urls=[node.text.split('/')[-1] or 'index.html' for node in ET.parse('sitemap.xml').iter() if node.tag.endswith('}loc')]
 for f in map(Path,urls):
  p.goto(base+f.name)
  if p.evaluate('document.body.scrollWidth>innerWidth+1'):print('overflow',f)
  assert p.title and p.locator('h1').count()
 print('errors',errors,'events',events)
 p.goto(base+'credit-calculator.html')
 for name,v in [('college',30),('military',18),('sophia',27),('study',3)]:p.fill('[name='+name+']',str(v))
 assert '65%' in p.inner_text('#result') and '14 three' in p.inner_text('#result')
 p.fill('[name=cap]','50');assert '70 credits left' in p.inner_text('#result')
 p.fill('[name=cap]','150');assert not p.locator('#keep').count()
 p.fill('[name=cap]','90');p.select_option('[name=school]','UMGC')
 p.click('#keep');p.wait_for_timeout(250);print(p.url,errors,p.inner_text('#authMessage'))
 p.select_option('#ageRange','adult');p.click('#ageContinue')
 for i,v in [('signupFirst','Test'),('authEmail','test@example.org'),('authPassword','A12345!testing'),('authConfirm','A12345!testing')]:p.fill('#'+i,v)
 for i in ['signupTerms','signupPrivacy']:p.check('#'+i)
 p.click('#authSubmit');p.wait_for_timeout(950)
 print(p.inner_text('#authMessage'),errors,p.evaluate('window.saved?.plan.profile'))
 assert p.evaluate('window.saved.plan.courses[0].credits===78 && window.saved.plan.profile.base===0')
 assert not errors and not events
 p.evaluate("""()=>{let prev=JSON.stringify(state);sessionStorage.setItem('mgEstimate',JSON.stringify({degree:'associate',school:'AMU',total:60,minimum:15,here:5,transfer:10,expires:Date.now()+60000}));window.offerEstimate();if(JSON.stringify(state)!==prev)throw Error('overwritten')}""")
 p.set_viewport_size({'width':1366,'height':880})
 p.goto(base+'credit-calculator.html')
 p.get_by_text("Allow analytics",exact=True).click()
 p.select_option('[name=degree]','associate');p.fill('[name=here]','20');p.fill('[name=military]','45')
 assert '0 credits left' in p.inner_text('#result')
 p.fill('[name=military]','30')
 p.wait_for_timeout(120);print('consented',events)
 assert any('open' in e for e in events)
 assert not errors
