const CACHE_NAME = 'aultron-v2';
const urlsToCache = [
  '/',
  '/index.html',
  '/logo.svg',
  '/css/global.css',
  '/css/landing.css',
  '/css/chat.css',
  '/js/config.js',
  '/js/landing.js',
  '/pages/login.html',
  '/pages/signup.html',
  '/pages/chat.html'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache)));
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(res => res || fetch(event.request).catch(() => caches.match('/pages/chat.html')))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
  );
});
