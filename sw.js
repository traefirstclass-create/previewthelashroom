/* TheLashRoom Academy service worker.
   Only handles notifications. It has no fetch handler, so pages are never cached
   and every visit loads the latest version of the site. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

/* Server-sent Web Push (used by the live build). The payload is JSON:
   {title, body, tag, url} */
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'TheLashRoom Academy', {
    body: d.body || '',
    tag: d.tag,
    icon: '/assets/icon-192.png',
    badge: '/assets/icon-192.png',
    data: { url: d.url || '/#admin' }
  }));
});

/* Tapping a notification opens (or focuses) the admin. */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/#admin';
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) {
      if ('focus' in c) { await c.focus(); c.postMessage({ type: 'open-notification', url }); return; }
    }
    await self.clients.openWindow(url);
  })());
});
