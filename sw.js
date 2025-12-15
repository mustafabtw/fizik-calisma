const CACHE_NAME = "fizik-app-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./character.png",
  "./hockey.png",
  "./marble.png",
  "./incline.png",
  "./xyplane.png",
  "./graph.png"
  // Buraya kullanılan tüm resimlerin adını eklediğinden emin ol
];

// Yükleme (Install) Olayı
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Yakalama (Fetch) Olayı - İnternet yoksa Cache'den ver
self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});