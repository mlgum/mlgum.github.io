// The site no longer uses a service worker (gatsby-plugin-offline was removed: it kept serving returning
// visitors an old copy after each deploy). Browsers that still have the old one fetch this file on their
// next visit: it takes over, deletes the old caches, unregisters itself and reloads open tabs, so they get
// the live site from then on.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const tabs = await self.clients.matchAll({ type: 'window' });
    tabs.forEach((tab) => tab.navigate(tab.url));
  })());
});
