// Žaidimas veikia ir be interneto: pirmiausia tinklas, jei jo nėra, išsaugota kopija
const C = 'mn-1', F = ['./', 'style.css', 'questions.js', 'flags.js', 'art.js', 'sound.js', 'stage.js', 'game.js', 'icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
