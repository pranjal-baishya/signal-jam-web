'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "fa61a0a0fa0281f8ce4740bbb887e65b",
"assets/AssetManifest.bin.json": "6f0310d7b213e9a84aec61a74c76fe34",
"assets/AssetManifest.json": "8320a1235c733901b6ac5f6ee1f3350b",
"assets/assets/app_icon.png": "d1b8654fa7ec3e5eeb70d0604e50788f",
"assets/assets/badge_01_tutorial.webp": "28914f6b44db95201cb371578bc2251a",
"assets/assets/badge_02_cryo.webp": "5b9bd4921618b74b5c6952f3c8268986",
"assets/assets/badge_03_fracture.webp": "9487d22fd095d2dde2445cde4d982e40",
"assets/assets/badge_04_warp.webp": "e3df00c40d6132352739f4cca35c1578",
"assets/assets/badge_05_vector.webp": "eea1416d1e3a092cdcb4b62e71c836bf",
"assets/assets/badge_06_ghost.webp": "904347d2e82d917263b5857e0a8be2c2",
"assets/assets/badge_07_pulse.webp": "f01b0f0a20bc734527f12c1712578bc1",
"assets/assets/badge_08_lockdown.webp": "ef1eea65b2c84c457f0d5b00e237d18e",
"assets/assets/badge_09_mirror.webp": "26734c2862ab8d7ef195f6ad81d3a3b2",
"assets/assets/badge_10_duality.webp": "129db2d42e017ae3e910fd0fc341062d",
"assets/assets/badge_11_splitter.webp": "a1abf17de01f5ce64cc2e1a07839e8b0",
"assets/assets/badge_12_temporal.webp": "19e64b918182c71b0530311407656245",
"assets/assets/badge_13_singularity.webp": "23ed2f0635a2834ddf5d44e250725d29",
"assets/assets/levels/levels.json": "908954ebb70304fdc827ef7e35eb02b0",
"assets/assets/sounds/coin.wav": "fac1eda7e1faea5d9e6c47a141ee9acc",
"assets/assets/sounds/error.wav": "21ff1a0d005e4bbb80891886fe021a33",
"assets/assets/sounds/hint.wav": "154fc299d78943eb95434bb4af160187",
"assets/assets/sounds/rotate.wav": "c89bac0231ae8c35ba49822a93966f77",
"assets/assets/sounds/star.wav": "4b2f8d2773fe60d524b26f71df0d32dd",
"assets/assets/sounds/tap.wav": "81282b1208e8d20582ad743067c76876",
"assets/assets/sounds/undo.wav": "d8385c043805a37b5924eed1f6c65684",
"assets/assets/sounds/win.wav": "eaf8efd0ac67da107adc990f25ee1c7f",
"assets/assets/story_intro_core.webp": "e28bb288775a5cab62b3f06d3b8062f1",
"assets/assets/story_intro_runner.webp": "52fd3895fbfd85c09621f92b6ec4b42a",
"assets/assets/story_intro_silence.webp": "91047865fb3591f9ca2cdc70a9c3fb00",
"assets/assets/world_01_tutorial.webp": "1dab3da77f9a17642d851696e43cdd5c",
"assets/assets/world_02_cryo.webp": "0ac82666c2ef4356a5ce695479e87088",
"assets/assets/world_03_fracture.webp": "f091198b1088666c2accea4cd2ad49c3",
"assets/assets/world_04_warp.webp": "12df73d907df02651f7e43a997c6a642",
"assets/assets/world_05_vector.webp": "ccc365211eab67d5330fb430d9439033",
"assets/assets/world_06_ghost.webp": "e47d31004488892b7cf29b49a7a68e69",
"assets/assets/world_07_pulse.webp": "ebe25cce2f8e7437aa43bff4815160d6",
"assets/assets/world_08_lockdown.webp": "c5f0b9113fd3fdb230de1d3416153c9e",
"assets/assets/world_09_mirror.webp": "0336f6d06660c89af68102a41848a84b",
"assets/assets/world_10_duality.webp": "12b04fc221ca9063770db1c0c9e39817",
"assets/assets/world_11_splitter.webp": "2d70c7338acfb3b07ce0825f02857183",
"assets/assets/world_12_temporal.webp": "83b1f9e3622b752d7f94b226adb0c2e3",
"assets/assets/world_13_singularity.webp": "e625afba5178238dddf9fe4c26f722b8",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "5ea923e437230abe12d419becee07d48",
"assets/NOTICES": "57bc4ffa7608ed4c5fb15ec78d7d3677",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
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
"favicon.png": "625000d814d761b196e6d48e0b95909e",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "8e90f6dab37c01a20c69df982d8775d4",
"icons/Icon-192.png": "a0d877201e83b3cbdb2d13b0604eb9e6",
"icons/Icon-512.png": "aad6519180efa3539d9e5100a8beb64e",
"icons/Icon-maskable-192.png": "a0d877201e83b3cbdb2d13b0604eb9e6",
"icons/Icon-maskable-512.png": "aad6519180efa3539d9e5100a8beb64e",
"index.html": "af5f663d7ee598c362cf213bcd89c448",
"/": "af5f663d7ee598c362cf213bcd89c448",
"main.dart.js": "8c64b184e3b8bf78ff5ff9773ad43124",
"manifest.json": "d73dca0589cb3e7ca5746f38acf20f49",
"version.json": "1cb8be87aca065cf8be09fea85f954cc"};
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
