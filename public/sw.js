// Kill-switch service worker to unregister any stale SW previously cached on localhost:3000
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    self.registration.unregister().then(() => self.clients.matchAll()).then((clients) => {
      for (const client of clients) {
        if ("navigate" in client) {
          client.navigate(client.url);
        }
      }
    })
  );
});
