const CACHE_NAME='CYBERNET-CACHE-1';
const archivosfijos=[
'/login.html',
'/login.css',
'/login.js',
'/main.html',
'/main.css',
'/main.js',
'/clientes.html',
'/clientes.js',
'/historial.html',
'/boleta.html',
'/servicios.html',
'/manifest.json'
];
self.addEventListener('install', (event)=>{
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache)=>{
            console.log('[SW] Precargando archivos en cache');
            return cache.addAll(archivosfijos);
        })
    );
    self.skipWaiting();
});

    self.addEventListener('activate', (event)=>{
        event.waitUntil(
            caches.keys().then((keys)=>{
                return Promise.all(
                    keys
                    .filter((key)=>key!==CACHE_NAME)
                    .map((key)=>caches.delete(key))
                );
            })
        );
    });

    self.addEventListener('fetch', (event)=>{
        const url=new URL(event.request.url);
        if(url.pathname.startsWith('/api/')){
            event.respondWith(
                fetch(event.request).catch(()=>{
                    return new Response(JSON.stringify({error:'No hay conexión a internet'}),{
                        headers:{'Content-Type':'application/json'}, status:503}
                    );
                })
            );
            return;
        }
        event.respondWith(
            fetch(event.request).then((networkResponse)=>{
                if(networkResponse && networkResponse.status===200&&event.request.method==='GET'){
                    const responseClone=networkResponse.clone();
                    caches.open(CACHE_NAME).then((cache)=>{
                        cache.put(event.request, responseClone);
                    });
                }
                return networkResponse;
            }).catch(()=>{
                return caches.match(event.request);
            })
        );
    });