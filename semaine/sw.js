/* Semaine à deux : ouverture hors ligne. Le réseau d'abord pour la page, la copie sinon. Les données ne passent jamais par ici. */
var CACHE='semaine-v6',BASE=['./','supabase.js','three.min.js','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(BASE)}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('semaine-')===0&&x!==CACHE}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  var same=u.origin===self.location.origin,font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!same&&!font)return;
  var save=function(q,res){if(res&&(res.ok||res.type==='opaque')){var c=res.clone();e.waitUntil(caches.open(CACHE).then(function(k){return k.put(q,c)}))}return res};
  if(r.mode==='navigate'){e.respondWith(fetch(new Request(u.origin+u.pathname,{cache:'no-cache'})).then(function(x){return save('./',x)}).catch(function(){return caches.match('./')}));return}
  e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(x){return save(r,x)})}));
});
