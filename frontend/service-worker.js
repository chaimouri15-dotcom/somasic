/* ==========================================================================
   SOMASIC — Service Worker
   Permet à la vitrine de fonctionner comme une application installable
   (PWA) sur mobile, avec un chargement plus rapide et un usage hors-ligne
   partiel des pages déjà visitées.
   ========================================================================== */

const CACHE_NAME = 'somasic-cache-v1';
const PRECACHE_URLS = [
  './',
  './index.html',
  './assets/css/style.css',
  './assets/js/main.js',
  './assets/js/i18n.js',
  './assets/js/chatbot.js',
  './assets/img/favicon.svg',
  './manifest.json'
];

self.addEventListener('install', (event)=>{
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event)=>{
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Stratégie : "network first, fallback to cache" pour rester à jour
// tout en fonctionnant hors-ligne.
self.addEventListener('fetch', (event)=>{
  if(event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        return response;
      })
      .catch(()=> caches.match(event.request))
  );
});
