// מאפשר התקנה כאפליקציה. לא שומר נתונים במטמון: הכול תמיד מהשרת.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
