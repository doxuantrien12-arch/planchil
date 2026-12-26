const prefix = "sprout-" + self.registration.scope + "-",
  key = prefix + "7";
self.oninstall = (e) =>
  e.waitUntil(
    caches
      .open(key)
      .then((c) =>
        c.addAll(
          [
            "./",
            "index.html",
            "style.css",
            "buddy.svg",
            "app.js",
            "sync.js",
            "config.js",
            "supabase.min.js",
            "words.js",
            "examples.js",
            "credits.txt",
            "legacy.js",
            "fs.js",
            "icons.js",
            "excel.js",
            "manifest.json",
          ].map(
            (path) =>
              new Request(new URL(path, self.registration.scope), {
                cache: "reload",
              }),
          ),
        ),
      )
      .then(() => self.skipWaiting()),
  );
self.onactivate = (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith(prefix) && k !== key)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
self.onfetch = (e) => {
  if (e.request.url.startsWith(self.registration.scope))
    e.respondWith(
      caches
        .open(key)
        .then((c) => c.match(e.request))
        .then((r) => r || fetch(e.request)),
    );
};
