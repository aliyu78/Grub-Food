self.addEventListener("install", event => {
  event.waitUntil(
    caches.open("grub-food-cache").then(cache => {
      return cache.addAll([
        "/",
        "/index.html",
        "/about.html",
        "/menu.html",
        "/cart.html",
        "/contact.html",
        "/style.css"
      ]);
    })
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
