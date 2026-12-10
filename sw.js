const CACHE = 'next3d-owner-v1';
const FILES = ['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
const IMAGE_LIB = 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES);
    try { const response = await fetch(IMAGE_LIB, {mode:'no-cors'}); if (response.ok || response.type === 'opaque') await cache.put(IMAGE_LIB,response); } catch(e) {}
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin && url.href !== IMAGE_LIB) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(event.request);
      if (response.ok || response.type === 'opaque') { try { await cache.put(event.request,response.clone()); } catch(e) {} }
      return response;
    } catch(e) {
      const cached = await cache.match(event.request);
      if (cached) return cached;
      if (event.request.mode === 'navigate') { const fallback=await cache.match('./index.html'); if(fallback) return fallback; }
      return Response.error();
    }
  })());
});
