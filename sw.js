const CACHE = "pmbp-pwa-1e034e16e084ca1d2c17";
const ASSETS = ["/pick-my-best-photos/assets/Page-CspNjbec.js","/pick-my-best-photos/assets/PhotoDemo-CSZkI185.js","/pick-my-best-photos/assets/UsePage-CbyXXxfh.js","/pick-my-best-photos/assets/analysis.worker-DeH2zzGc.js","/pick-my-best-photos/assets/arrow-right-B6KHY5QH.js","/pick-my-best-photos/assets/availability-YQq3qi7F.js","/pick-my-best-photos/assets/childrens-yearbooks-D864sE8R.js","/pick-my-best-photos/assets/demo-D-SJUgZq.js","/pick-my-best-photos/assets/family-albums-De7oWJQt.js","/pick-my-best-photos/assets/faq-MgCldDUM.js","/pick-my-best-photos/assets/how-it-works-hrjUhnIN.js","/pick-my-best-photos/assets/index-BPM7Npa2.js","/pick-my-best-photos/assets/pricing-BCfCvTgh.js","/pick-my-best-photos/assets/print-preparation-DFBCzDJZ.js","/pick-my-best-photos/assets/privacy-D37WRlzR.js","/pick-my-best-photos/assets/privacy-and-learning-doZRB12p.js","/pick-my-best-photos/assets/professional-B1xrly9u.js","/pick-my-best-photos/assets/routes-JUwAd6s_.js","/pick-my-best-photos/assets/rules-zIKHIZbQ.js","/pick-my-best-photos/assets/social-picks-BcDss9OO.js","/pick-my-best-photos/assets/styles-03hU2q6z.css","/pick-my-best-photos/assets/support-B8RjXeqR.js","/pick-my-best-photos/assets/terms-D8opSuf3.js","/pick-my-best-photos/assets/trips-Cc6CDqVg.js","/pick-my-best-photos/assets/types-DCh1S9D2.js","/pick-my-best-photos/assets/uses-BbSEWqrM.js","/pick-my-best-photos/pwa/icon-192.png","/pick-my-best-photos/pwa/icon-512.png","/pick-my-best-photos/pwa/manifest.webmanifest","/pick-my-best-photos/pwa/install.webmanifest"];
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
