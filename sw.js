const CACHE = "pmbp-pwa-c9e0d2196f566b7b605a";
const ASSETS = ["/pick-my-best-photos/assets/Page-BCgEqjFL.js","/pick-my-best-photos/assets/PhotoDemo-CjFIQNp1.js","/pick-my-best-photos/assets/UsePage-fSB4-SEu.js","/pick-my-best-photos/assets/analysis.worker-BSlakZ3s.js","/pick-my-best-photos/assets/arrow-right-Dbxy0yaW.js","/pick-my-best-photos/assets/availability-ClXSb0-E.js","/pick-my-best-photos/assets/childrens-yearbooks-C11-FGTB.js","/pick-my-best-photos/assets/createLucideIcon-nT8mBvXi.js","/pick-my-best-photos/assets/demo-KN9AzCho.js","/pick-my-best-photos/assets/family-albums-D0Qd-Jas.js","/pick-my-best-photos/assets/faq-zDfOGCU1.js","/pick-my-best-photos/assets/heic-to-_Lb7lx0w.js","/pick-my-best-photos/assets/how-it-works-ahNYFzXn.js","/pick-my-best-photos/assets/index-CZ6uEdHH.js","/pick-my-best-photos/assets/pricing-DmmbjAyV.js","/pick-my-best-photos/assets/print-preparation-vv7PD_fX.js","/pick-my-best-photos/assets/privacy-B300XppA.js","/pick-my-best-photos/assets/privacy-and-learning-CPt2udhE.js","/pick-my-best-photos/assets/professional-BOXCKaoH.js","/pick-my-best-photos/assets/routes-CFEXCGt8.js","/pick-my-best-photos/assets/rules-Dy4nI_6z.js","/pick-my-best-photos/assets/social-picks-C-qZGV1V.js","/pick-my-best-photos/assets/styles-CbM9EZWV.css","/pick-my-best-photos/assets/support-DGpfCsIu.js","/pick-my-best-photos/assets/terms-BHRoErGy.js","/pick-my-best-photos/assets/trips-DcLjnrCn.js","/pick-my-best-photos/assets/types-DCh1S9D2.js","/pick-my-best-photos/assets/uses-DSyLqFqd.js","/pick-my-best-photos/pwa/icon-192.png","/pick-my-best-photos/pwa/icon-512.png","/pick-my-best-photos/pwa/manifest.webmanifest","/pick-my-best-photos/pwa/install.webmanifest"];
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
