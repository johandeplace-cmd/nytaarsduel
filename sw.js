// Quizzen er lukket: slet den gemte kopi, og afmeld
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.delete('nytaarsduel').then(()=>self.registration.unregister())));
