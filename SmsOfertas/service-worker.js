const CACHE_NAME = "miapp-cache-v1";
const urlsToCache = [
  "/",
  "/index.html",
  "/offline.html",
  "/app.css",
  "/app.js",
  "/db.js",
  "/navbar.js",
  "/offcanvas.js",
  "/assets/bootstrap/bootstrap.min.css",
  "/assets/bootstrap/bootstrap.bundle.min.js",
  "/assets/jquery/jquery-3.6.0.js",
  "/assets/js/contactos.js",
  "/assets/js/productos.js",
  "/assets/js/propietario.js",
  "/views/contactos.html",
  "/views/productos.html",
  "/views/propietario.html",
  "/views/add_contacto.html",
  "/views/add_productos.html",
  "/assets/img/logo.png"
];

// Instalación
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

// Activación
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
});

// Fetch
self.addEventListener("fetch", event => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request).then(res => res || caches.match("/offline.html")))
  );
});
