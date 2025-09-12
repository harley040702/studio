// Choose a cache name
const cacheName = 'cache-v1';

// List the files to precache
const precacheResources = ['/', '/offline.html'];

// When the service worker is installed, open a new cache and add the precache resources to it
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(precacheResources)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// When there's a fetch event, try to respond with a cached resource, otherwise fetch from the network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).catch(() => {
        // If the fetch fails (e.g., user is offline), return the offline page.
        return caches.match('/offline.html');
      });
    }),
  );
});
