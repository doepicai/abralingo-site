'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "829f7ddd7d70aa32b5c789c2f033be9b",
"assets/AssetManifest.bin.json": "97bbfd2b81394d1e9817fb26867ec4ae",
"assets/AssetManifest.json": "0ee42e5d9cbc7f0cdce75309729bda41",
"assets/assets/fonts/NotoNaskhArabic-Variable.ttf": "3a7ec93ba2306756b72cc0ef938c78bc",
"assets/assets/fonts/NotoSansArabicUI-Variable.ttf": "15b31018b141afc9c02dc9085a3dd2ab",
"assets/assets/fonts/OFL-NotoNaskhArabic.txt": "a4210c2321ece9b0b65c097610e4fb71",
"assets/assets/fonts/OFL-NotoSansArabicUI.txt": "6536de90aa507e8786e54037026bbc81",
"assets/assets/images/abra_logo.webp": "07a5cd0a40f9f9062b8478f4356b4e39",
"assets/assets/images/atlas_tools.webp": "a411f08a60c024976cc4417bf92abd07",
"assets/assets/images/coffee_pot.webp": "6de7a772b7beea048b801d160dbb6580",
"assets/assets/images/creek_now.webp": "5520bc93878e904552851bc87510c20b",
"assets/assets/images/harbor.webp": "026cd5d94101f696eea794b748b2154b",
"assets/assets/images/harbor_gouache_v2.webp": "1d81cc6336503507a0fecd01c63c1113",
"assets/assets/images/merchant_portrait.webp": "a7aaf4a484417afcade8c9c1177754b4",
"assets/assets/images/navigator.webp": "9ea72c19f66df5949341d4121817733b",
"assets/assets/images/souk.webp": "4056c4aae7eb246f407d750cd8e61dbe",
"assets/assets/images/trim_panel.webp": "bc71e4f6955614015247c7ebbdc3f20b",
"assets/assets/images/trim_paper.webp": "60ba75ab9f01cbd56ed9413c0a9e43c9",
"assets/assets/speech/0f33a73e90ae4b17a4d1.mp3": "ec29051bb4c673ee1070d503ecfc8228",
"assets/assets/speech/174ea83ee9b8c617e469.mp3": "0d91e63f836dc75493a15834899a7e2c",
"assets/assets/speech/29cd31c07409d8fd84eb.mp3": "203c516b6eb5914752a80bb983d97666",
"assets/assets/speech/5b81718d14f20f31a489.mp3": "3c7be277fcf9bea003d19375dc4729d4",
"assets/assets/speech/68ef98fc457bcafd7d96.mp3": "f1ed09e4bbe7ab24c23fdd9fe740aa94",
"assets/assets/speech/84bfc0717b2a155c260b.mp3": "bd45e1a7840a7edc93c126add669a0df",
"assets/assets/speech/c93f65cc866fc1be627c.mp3": "350e4a8193ee2f6ead531537d4092dc7",
"assets/assets/speech/da629f0b3da9bef9581a.mp3": "a6c2f2d114937534c8d89c9a93046a4b",
"assets/assets/speech/dee7d6eba82b0be7fb3f.mp3": "0b0d8bf676223ef294af859ae01933d4",
"assets/FontManifest.json": "dc5bbaeae15bc74624576da5ad114ba9",
"assets/fonts/MaterialIcons-Regular.otf": "28b18e99ea240842582b746a30ef82bf",
"assets/NOTICES": "ed435e5117ba93d7c769d01f28dbc18f",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "86e461cf471c1640fd2b461ece4589df",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/chromium/canvaskit.js": "34beda9f39eb7d992d46125ca868dc61",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"favicon.png": "d81da2b8a55195a1b6ca0a98f8284269",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "48791e0f8790f23e4ab0484b57dbc6e3",
"icons/Icon-192.png": "d81da2b8a55195a1b6ca0a98f8284269",
"index.html": "9b29d49e61b2b68d88c9690fd2405cf4",
"/": "9b29d49e61b2b68d88c9690fd2405cf4",
"main.dart.js": "4312eddbe350499af584291b57ba3557",
"manifest.json": "351943c30721aa8190e81c63c2427ba0",
"version.json": "d9b25cb57e3ab7cef7729399a4e9871f"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
