/* שירות ליד: שומר את קבצי האפליקציה כדי שתיפתח בלי חיבור. אין שמירה של בקשות לשירותים חיצוניים. */
var V='lilypad-v10';
var FILES=['./','index.html','app.css','fonts.css','app.js','firebase-config.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png',
 'vendor/firebase-app-compat.js','vendor/firebase-auth-compat.js','vendor/firebase-firestore-compat.js'].concat(
 ['heebo-hebrew-400','heebo-hebrew-500','heebo-hebrew-700','heebo-hebrew-800','heebo-latin-400','heebo-latin-500','heebo-latin-700','heebo-latin-800','rubik-hebrew-500','rubik-hebrew-600','rubik-hebrew-700','rubik-latin-500','rubik-latin-600','rubik-latin-700'].map(function(n){return 'fonts/'+n+'-normal.woff2'}));
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(caches.open(V).then(function(c){
    return c.match(r,{ignoreSearch:true}).then(function(hit){
      var net=fetch(r).then(function(res){if(res&&res.ok)c.put(r,res.clone());return res}).catch(function(){return hit});
      return hit||net;
    });
  }));
});
