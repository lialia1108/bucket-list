// シンプルなオフラインキャッシュ用 service worker。
// file:// で開いている間は登録されません（ホスティングした場合のみ有効になります）。
// 「ネットワークを優先し、オフラインの時だけキャッシュを使う」方式。
// 更新があったらすぐ反映されるよう、起動時に古いキャッシュを削除する。
const CACHE_NAME = "bucket-list-cache-v2";
const ASSETS = ["./bucket_list_app.html", "./manifest.json", "./icon_simple_180.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
