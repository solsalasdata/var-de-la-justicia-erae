self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) =>
    cache.addAll([...paths].map((path) => new Request(path, { cache: 'reload' }))),
  ))
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter((key) => key.startsWith('erae-offline-') && key !== cacheName)
      .map((key) => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin || !paths.has(url.pathname)) return

  const key = request.mode === 'navigate' ? url.pathname : url.href
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    const saved = await cache.match(key)
    // Las páginas se piden primero a la red para no mostrar una versión anterior del sitio.
    if (saved && request.mode === 'navigate') return fetch(request).catch(() => saved)
    return saved ?? fetch(request)
  })())
})
