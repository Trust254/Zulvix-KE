const CACHE_NAME = "zulvix-ke-v4-smart-push";

self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", event => {
  // Do not intercept or cache requests.
  // This keeps the existing website behavior unchanged.
});

self.addEventListener("push", event => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (_) {
    payload = { body: event.data ? event.data.text() : "" };
  }

  const title = String(payload.title || "Zulvix-KE").slice(0, 120);
  const options = {
    body: String(payload.body || "You have a new account update.").slice(0, 240),
    icon: "./christmas-icon.svg",
    badge: "./christmas-icon.svg",
    tag: String(payload.tag || "zulvix-notification").slice(0, 100),
    renotify: false,
    requireInteraction: true,
    timestamp: Date.now(),
    vibrate: [120, 60, 120],
    actions: [{ action: "open", title: "Open Zulvix-KE" }],
    data: { url: String(payload.url || "./") }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener("notificationclick", event => {
  event.notification.close();

  let target = self.registration.scope;
  try {
    const requested = new URL(event.notification.data?.url || "./", self.registration.scope);
    if (requested.origin === self.location.origin) target = requested.href;
  } catch (_) {
    target = self.registration.scope;
  }

  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if ("focus" in client) {
        await client.focus();
        if ("navigate" in client) await client.navigate(target);
        return;
      }
    }
    if (self.clients.openWindow) await self.clients.openWindow(target);
  })());
});
