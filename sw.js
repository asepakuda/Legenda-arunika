// Membuat game bisa dipasang sebagai aplikasi dan dibuka tanpa internet.
// Saat ada internet, versi terbaru selalu diambil dulu. Salinan hanya dipakai saat tidak ada internet.
const LACI = 'langkah-senja';
const BERKAS = ['./', './index.html', './manifest.json', './ikon-192.png', './ikon-512.png'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(LACI).then(c => Promise.all(BERKAS.map(b => c.add(b).catch(() => {})))));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const alamat = new URL(e.request.url);
  if (e.request.method !== 'GET' || alamat.origin !== location.origin) return;
  e.respondWith((async () => {
    const laci = await caches.open(LACI);
    try {
      const jawab = await fetch(e.request, { cache: 'no-cache' });
      if (jawab.ok) laci.put(e.request, jawab.clone()).catch(() => {});
      return jawab;
    } catch (galat) {
      const simpanan = await laci.match(e.request, { ignoreSearch: true });
      if (simpanan) return simpanan;
      if (e.request.mode === 'navigate') { const depan = await laci.match('./index.html'); if (depan) return depan; }
      throw galat;
    }
  })());
});
