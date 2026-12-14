const CACHE = "pmbp-pwa-a5ba92f0dba0467001c9";
const ASSETS = ["/pick-my-best-photos/assets/Page-UnPvR6oJ.js","/pick-my-best-photos/assets/PhotoDemo-DedbGQzI.js","/pick-my-best-photos/assets/UsePage-BVZ6FUuW.js","/pick-my-best-photos/assets/analysis.worker-DeH2zzGc.js","/pick-my-best-photos/assets/arrow-right-BH2XEhIC.js","/pick-my-best-photos/assets/availability-DHQnbyNM.js","/pick-my-best-photos/assets/childrens-yearbooks-B3bXZ-4H.js","/pick-my-best-photos/assets/demo-CHhcE2y_.js","/pick-my-best-photos/assets/family-albums-BONDVT80.js","/pick-my-best-photos/assets/faq-DxwkvcPM.js","/pick-my-best-photos/assets/how-it-works-CNXF_YTL.js","/pick-my-best-photos/assets/index-DXnC9BKr.js","/pick-my-best-photos/assets/pricing-C4AiT5ND.js","/pick-my-best-photos/assets/print-preparation-DmGTWT0v.js","/pick-my-best-photos/assets/privacy-and-learning-fD8UdGzn.js","/pick-my-best-photos/assets/privacy-jtAa82IZ.js","/pick-my-best-photos/assets/professional-DMjeTMvF.js","/pick-my-best-photos/assets/routes-BTBxdoba.js","/pick-my-best-photos/assets/rules-zIKHIZbQ.js","/pick-my-best-photos/assets/social-picks-DFgfsIqh.js","/pick-my-best-photos/assets/styles-zJYRlLxQ.css","/pick-my-best-photos/assets/support-BW5o38ls.js","/pick-my-best-photos/assets/terms-4Wh1QT8R.js","/pick-my-best-photos/assets/trips-Cz8G--Xu.js","/pick-my-best-photos/assets/types-DCh1S9D2.js","/pick-my-best-photos/assets/uses-DNASN86t.js","/pick-my-best-photos/pwa/icon-192.png","/pick-my-best-photos/pwa/icon-512.png","/pick-my-best-photos/pwa/manifest.webmanifest","/pick-my-best-photos/pwa/install.webmanifest"];
const ASSET_PATHS = new Set(ASSETS);
const DEMO = "/pick-my-best-photos/demo/";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      cache.addAll([DEMO, ...ASSETS].map((path) => new Request(path, { cache: "reload" }))),
    ),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(async (keys) => {
      await Promise.all(
        keys.filter((key) => key.startsWith("pmbp-pwa-") && key !== CACHE)
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    }),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  // Cache only the public demo document and prebuilt assets. User files use local blobs.
  if (request.mode === "navigate" && (url.pathname === DEMO || url.pathname === DEMO.replace(/\/$/, ""))) {
    event.respondWith(caches.open(CACHE).then(async (cache) => (await cache.match(DEMO)) ?? fetch(request)));
  } else if (ASSET_PATHS.has(url.pathname) && !url.search) {
    event.respondWith(caches.open(CACHE).then(async (cache) => (await cache.match(request)) ?? fetch(request)));
  }
});
