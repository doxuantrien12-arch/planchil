from playwright.sync_api import sync_playwright
import json,time,os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 store={}
 errors=[]
 def device(uid):
  ctx=b.new_context(service_workers='block',viewport={'width':390,'height':850})
  t=ctx.new_page()
  t.on('pageerror',lambda e: errors.append(str(e)))
  t.on('dialog',lambda dialog:dialog.accept())
  t.set_default_timeout(20000)
  def api(r):
   req=r.request
   headers={'access-control-allow-origin':'*','access-control-allow-methods':'GET,POST,PATCH,OPTIONS','access-control-allow-headers':req.headers.get('access-control-request-headers','*')}
   if req.method=='OPTIONS':return r.fulfill(status=200,headers=headers)
   row=store.get(uid)
   if req.method in ['PATCH','POST']:
    data=req.post_data_json
    if uid=="race" and req.method=="POST":
     assert "resolution=ignore-duplicates" in req.headers["prefer"]
     data["progress"]["level"]="B1"
     store[uid]=data
     return r.fulfill(status=200,json=[],headers=headers)
    if row and data['revision']!=row['revision']+1:row=None
    else:store[uid]=row=data
   r.fulfill(status=200,json=[row] if row else [],headers=headers)
  t.route('**/config.js',lambda r:r.fulfill(content_type="application/javascript",body='const sproutConfig={url:"https://test.supabase.co",publishableKey:"sb_publishable_example"}'))
  t.route('https://test.supabase.co/**',api)
  if uid:
   session={'access_token':'test-token','refresh_token':'test-refresh','expires_at':int(time.time())+3000,'user':{'id':uid,'email':uid+'@test.invalid'}}
   t.add_init_script('localStorage.setItem("sprout-ielts-auth",JSON.stringify('+json.dumps(session)+'))')
  t.goto(os.getenv('SPROUT_TEST_URL','http://127.0.0.1:8146/'))
  print(t.locator('body').inner_text()[:180],errors)
  t.wait_for_selector('article')
  return t
 g=device(None)
 assert g.get_by_text("Đăng nhập / Đăng ký").is_visible()
 assert g.evaluate("oxford.length === examples.length && oxford.every((c,i)=>usage(d.cards[i],i).includes('<mark>'+examples[i][0].match(new RegExp('\\\\b'+c[1]+'\\\\b','i'))?.[0]+'</mark>'))")
 g.evaluate("begin([0]);reveal()")
 assert "con chó nhỏ" in g.locator(".usage").inner_text()
 race=device("race")
 race.wait_for_function("document.body.innerText.includes('Đã đồng bộ')")
 assert race.evaluate('d.level==="B1"')
 a=device("student1")
 a.wait_for_function("document.body.innerText.includes('Đã đồng bộ')")
 a.evaluate('begin([1]);reveal();rate(3)')
 a.wait_for_function("document.body.innerText.includes('Hoàn thành')")
 a.wait_for_function("async()=>{await cloud.sync(true);return true}")
 print('rows',list(store))
 c=device('student1')
 assert c.evaluate('d.logs.length===1&&d.cards[1].state.reps===1')
 other=device("student2")
 assert other.evaluate('!d.logs.length&&!d.cards[1].state')
 c.evaluate('d.level="B1";save()')
 c.wait_for_function("document.body.innerText.includes('Đã đồng bộ')")
 a.evaluate('d.level="B2";save();cloud.sync()')
 a.wait_for_selector('text=Chọn bản tiến độ để giữ')
 a.get_by_text("Dùng bản đám mây").click()
 assert a.evaluate('d.level==="B1"')
 assert not errors,errors
 print("PASS")
