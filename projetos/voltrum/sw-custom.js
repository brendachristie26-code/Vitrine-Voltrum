// Custom Service Worker for VOLTRUM Push Notifications
// This runs alongside the Workbox-generated SW

// Ativa a versão nova sem esperar todas as abas antigas fecharem.
self.skipWaiting();
self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Handle notification clicks - open the app
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  const urlToOpen = event.notification.data?.url || '/app';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      // If app is already open, focus it
      for (const client of clientList) {
        if (client.url.includes('/app') && 'focus' in client) {
          return client.focus();
        }
      }
      // Otherwise open a new window
      if (self.clients.openWindow) {
        return self.clients.openWindow(urlToOpen);
      }
    })
  );
});

// Handle push events (for future server-side push)
self.addEventListener('push', (event) => {
  if (!event.data) return;

  try {
    const data = event.data.json();
    const options = {
      body: data.body || '',
      icon: '/icon-512.png',
      badge: '/favicon.png',
      tag: data.tag || 'voltrum-notification',
      renotify: true,
      vibrate: [200, 100, 200],
      data: { url: data.url || '/app' },
    };

    event.waitUntil(
      self.registration.showNotification(data.title || 'VOLTRUM', options)
    );
  } catch (e) {
    console.error('Push event error:', e);
  }
});
