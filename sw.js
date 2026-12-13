var CACHE="shafa-a8445c265c",FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES);}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf("shafa-")===0&&n!==CACHE;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){
 var q=e.request;
 if(q.method!=="GET"||new URL(q.url).origin!==self.location.origin)return;
 e.respondWith(fetch(q).then(function(r){if(r.ok){var copy=r.clone();caches.open(CACHE).then(function(c){c.put(q,copy);});}return r;}).catch(function(){return caches.match(q,{ignoreSearch:true});}));
});
