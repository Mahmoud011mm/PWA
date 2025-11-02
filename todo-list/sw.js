const cacheName = "Mahmoud-PWA";
const cachesFiles = ["/", "/index.html", "/index.js", "/index.css"];

self.addEventListener("install", (event) => {
  console.log("installed");
  self.skipWaiting();
  event.waitUntil(
    caches.open(cacheName).then((cache) => {
      cache.addAll(cachesFiles);
    })
  );
});

self.addEventListener("activate", () => {
  console.log("Done");
});

self.addEventListener("fetch", (event) => {
  console.log("request send to:", event.request.url);
  event.respondWith(
    caches
      .match(event.request.url)
      .then((res) => res || fetch(event.request.url))
    
  );
});
