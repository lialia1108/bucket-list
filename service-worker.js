// シンプルなオフラインキャッシュ用 service worker。
// file:// で開いている間は登録されません（ホスティングした場合のみ有効になります）。
const CACHE_NAME = "bucket-list-cache-v1";
const ASSETS = ["./bucket_list_app.html", "./manifest.json", "./icon_simple_180.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
