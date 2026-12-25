from playwright.sync_api import sync_playwright
import os, secrets
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 t=b.new_page(viewport={'width':390,'height':850},service_workers='block')
 t.set_default_timeout(20000)
 errors=[]
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.on('dialog',lambda d:d.accept())
 email='student@example.invalid'
 password=secrets.token_urlsafe(12)
 url=os.getenv('SPROUT_TEST_URL','http://127.0.0.1:8146/')
 events=[]
 def api(r):
  headers={'access-control-allow-origin':'*','access-control-allow-methods':'GET,POST,PATCH,OPTIONS,PUT','access-control-allow-headers':r.request.headers.get('access-control-request-headers','*')}
  if r.request.method=='OPTIONS':return r.fulfill(status=200,headers=headers)
  path=r.request.url.split('?')[0].split('/')[-1]
  events.append(path)
  session=dict(user=dict(id='1',email=email),access_token="example",refresh_token="example",expires_in=3600,token_type='bearer')
  if path=='signup' and events.count('signup')==1:
   return r.fulfill(status=500,json={'error_code':'unexpected_failure','message':'Error sending confirmation email'},headers=headers)
  if path=='token' and 'grant_type=password' in r.request.url and r.request.post_data_json.get('password')!=password:
   return r.fulfill(status=400,json={'error_code':'invalid_credentials','message':'invalid'},headers=headers)
  body={'signup':session['user'],'recover':{},'user':session['user'],'token':session,'sprout_progress':([{'revision':1}] if r.request.method=='POST' else []),'logout':{}}[path]
  r.fulfill(status=200,headers=headers,json=body)
 t.route('https://*.supabase.co/**',api)
 t.goto(url)
 click=lambda x:t.get_by_text(x,exact=True).click()
 click('Đăng nhập / Đăng ký')
 click('Chưa có tài khoản? Đăng ký')
 assert t.evaluate('document.body.scrollWidth')==390
 t.fill('#mail',email)
 t.fill('#pass',password)
 t.fill('#again','different')
 t.click('#accountForm [type=submit]')
 t.wait_for_selector('text=Hai mật khẩu chưa khớp')
 t.fill('#again',password)
 t.check('.showPass input')
 t.click('#accountForm [type=submit]')
 t.wait_for_selector('text=Không gửi được email xác nhận')
 assert not t.is_checked('.showPass input')
 assert all(t.get_attribute(field,'type')=='password' for field in ('#pass','#again'))
 t.click('#accountForm [type=submit]')
 t.wait_for_selector('text=Kiểm tra hộp thư')
 t.fill('#pass','invalid')
 t.click('#accountForm [type=submit]')
 t.wait_for_selector('text=Email hoặc mật khẩu chưa đúng')
 click('Quên mật khẩu?')
 click('Gửi liên kết đặt lại')
 t.wait_for_selector('text=Nếu email đã đăng ký')
 t.goto(url+'?code=mock')
 t.fill('#pass',password)
 t.fill('#again',password)
 t.click('#accountForm [type=submit]')
 t.wait_for_selector('article')
 assert 'user' in events
 t.wait_for_selector('text=Đã đồng bộ')
 click('Cài đặt')
 click('Đăng xuất')
 click('Đăng nhập / Đăng ký')
 t.fill('#mail',email)
 t.fill('#pass',password)
 t.click('#accountForm [type=submit]')
 t.wait_for_selector('article')
 assert t.evaluate("document.querySelector('.sync-label')!==null")
 assert not errors,errors
 print('PASS',events)
