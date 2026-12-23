// Lets the site be installed as an app. Always asks the server for the latest files, so the link never needs ?v=.
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var q=e.request;
  if(q.method!=='GET'||q.headers.has('range')||new URL(q.url).origin!==self.location.origin)return;
  e.respondWith(
    fetch(q.url,{cache:'no-cache',credentials:'same-origin'})
      .then(function(r){return r.redirected&&q.mode==='navigate'?Response.redirect(r.url):r})
      .catch(function(){return fetch(q)})
  );
});
