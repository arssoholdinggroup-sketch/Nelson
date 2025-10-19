// sw.js

const CACHE_NAME = 'belleza-ia-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/index.tsx',
  '/metadata.json',
  '/App.tsx',
  '/types.ts',
  '/constants.ts',
  '/services/geminiService.ts',
  '/components/Icons.tsx',
  '/components/shared/Card.tsx',
  '/components/shared/ProgressChart.tsx',
  '/components/AiAdvisor.tsx',
  '/components/PatientDashboard.tsx',
  '/components/AdminDashboard.tsx',
  '/components/LoginScreen.tsx',
  '/components/ProductManagement.tsx',
  '/components/ProductCatalog.tsx',
  'https://cdn.tailwindcss.com',
  'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400..700&family=Quicksand:wght@300..700&display=swap',
  'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=2560&auto=format&fit=crop',
  // Added app icons for robust caching
  'https://img.icons8.com/fluency/96/flower.png',
  'https://img.icons8.com/fluency/192/flower.png',
  'https://img.icons8.com/fluency/512/flower.png'
];

self.addEventListener('install', event => {
  // Perform install steps
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache hit - return response
        if (response) {
          return response;
        }

        return fetch(event.request).then(
          response => {
            // Check if we received a valid response
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // IMPORTANT: Clone the response. A response is a stream
            // and because we want the browser to consume the response
            // as well as the cache consuming the response, we need
            // to clone it so we have two streams.
            const responseToCache = response.clone();

            caches.open(CACHE_NAME)
              .then(cache => {
                cache.put(event.request, responseToCache);
              });

            return response;
          }
        );
      })
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});