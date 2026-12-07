// Minimal service worker: lets the site be installed as an app. It does not cache anything, so updates show immediately.
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(){});
