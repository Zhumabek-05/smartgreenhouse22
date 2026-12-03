// Желі бар кезде жаңа нұсқа, жоқ кезде кэш
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('gh').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
