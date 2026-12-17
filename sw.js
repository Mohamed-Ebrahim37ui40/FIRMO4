const V='firmo-pro-6',F=["./", "app.css", "app.js", "aurora.css", "apple-touch-icon.png", "apps-init.js", "favicon-32.png", "favicon-64.png", "i18n.js", "icon-192.png", "icon-512.png", "img1.png", "img2.webp", "index.html", "manifest.webmanifest", "polish.css", "pro.css", "tool-cal.js", "tool-density.js", "tool-fert.js", "tool-harvest.js", "tool-inspect.js", "tool-irrig.js", "tool-map.js", "tool-pivot.js", "tool-seed.js", "tool-sprout.js"];
// تنزيل ملف ملف مع إعادة المحاولة؛ ما نزل قبل كده لا يُنزَّل تاني
async function grab(c,u){
  if(await c.match(u))return;
  for(let i=0;;i++){
    try{
      const r=await fetch(u,{cache:'no-cache'});
      if(!r.ok)throw new Error(r.status+' '+u);
      await c.put(u,r);return;
    }catch(e){
      if(i>=3)throw e;
      await new Promise(f=>setTimeout(f,1000*2**i));
    }
  }
}
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(V);
  for(const u of F)await grab(c,u);
  await self.skipWaiting();
})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('firmo-pro-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith((async()=>{
    const c=await caches.open(V);
    const hit=await c.match(e.request,{ignoreSearch:true});
    if(hit)return hit;
    try{return await fetch(e.request)}
    catch(err){
      if(e.request.mode==='navigate'){const p=await c.match('index.html');if(p)return p}
      throw err;
    }
  })());
});
