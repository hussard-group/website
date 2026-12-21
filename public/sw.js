const CACHE = 'hussard-group-v1';
const RUNTIME = 'hussard-group-runtime-v1';
const SHELL = '/';
const MAX_RUNTIME = 96;
const STATIC_ASSET_RE = /\.(?:avif|webp|png|svg|css|js|woff2)$/i;

const isHtml = (res) => res.headers.get('content-type')?.includes('text/html') === true;

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches
            .open(CACHE)
            .then((cache) => cache.add(SHELL).catch(() => {}))
            .then(() => self.skipWaiting()),
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        (async () => {
            for (const key of await caches.keys()) {
                if (key !== CACHE && key !== RUNTIME) await caches.delete(key);
            }
            if (self.registration.navigationPreload) {
                await self.registration.navigationPreload.enable();
            }
            await self.clients.claim();
        })(),
    );
});

self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    if (request.mode === 'navigate') {
        event.respondWith(
            (async () => {
                const cache = await caches.open(CACHE);
                try {
                    const preloaded = await event.preloadResponse;
                    const res = preloaded ?? (await fetch(request));
                    if (res.ok && res.type === 'basic' && isHtml(res)) {
                        await cache.put(request, res.clone());
                    }
                    return res;
                } catch {
                    return (
                        (await cache.match(request)) ??
                        (await cache.match(SHELL)) ??
                        Response.error()
                    );
                }
            })(),
        );
        return;
    }

    if (STATIC_ASSET_RE.test(url.pathname)) {
        event.respondWith(
            (async () => {
                const cache = await caches.open(RUNTIME);
                const hit = await cache.match(request);
                if (hit && !isHtml(hit)) return hit;
                const res = await fetch(request);
                if (res.ok && res.type === 'basic' && !isHtml(res)) {
                    await cache.put(request, res.clone());
                    const keys = await cache.keys();
                    for (let i = 0; i < keys.length - MAX_RUNTIME; i++) {
                        await cache.delete(keys[i]);
                    }
                }
                return res;
            })(),
        );
    }
});
