const key='sprout-'+self.registration.scope+'-2'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','index.html','style.css','buddy.svg','app.js','data.js','course.js','fs.js','icons.js','excel.js','manifest.json'])))
self.onfetch=e=>{if(e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(key).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))}
