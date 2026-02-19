const IMAGE_CACHE = 'prop-os-images-v1';

// Activate immediately
self.addEventListener('install', (event) => {
    self.skipWaiting();
});

// Clean up old caches on activate
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames
                    .filter((cacheName) => {
                        return cacheName.startsWith('prop-os-') && 
                               cacheName !== IMAGE_CACHE;
                    })
                    .map((cacheName) => caches.delete(cacheName))
            );
        })
    );
    self.clients.claim();
});

// Fetch strategy: Cache only remote images
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);

    // Only cache remote images (http/https), skip local assets
    const isRemote = url.protocol === 'http:' || url.protocol === 'https:';
    const isImage = request.destination === 'image' || 
                    /\.(jpg|jpeg|png|gif|webp|svg|ico)$/i.test(url.pathname);
    
    if (isRemote && isImage) {
        event.respondWith(
            caches.open(IMAGE_CACHE).then((cache) => {
                return cache.match(request).then((cachedResponse) => {
                    if (cachedResponse) {
                        return cachedResponse;
                    }
                    
                    return fetch(request).then((networkResponse) => {
                        // Cache successful responses
                        if (networkResponse && networkResponse.status === 200) {
                            cache.put(request, networkResponse.clone());
                        }
                        return networkResponse;
                    }).catch(() => {
                        // Offline: return cached version if available
                        return cachedResponse;
                    });
                });
            })
        );
    }
});
