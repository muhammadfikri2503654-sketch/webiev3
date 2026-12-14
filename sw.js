// Service worker NgeGas Lab: simpan semua file supaya website tetap jalan tanpa internet.
// Naikkan VERSI setiap kali isi website diubah, supaya cache lama diganti.
const VERSI='ngegas-v19';
const FILE=[
  'img/tim-fikri.jpg','img/tim-malika.jpg','img/tim-salsabila.jpg','img/tim-azuka.jpg','img/tim-hilma.jpg',
  './',
  'index.html',
  'manifest.webmanifest',
  'img/1-molekul-gas-bergerak-acak.webp',
  'img/2-gaya-tarik-antarmolekul-gas-diabaikan.webp',
  'img/3-jumlah-molekul-sangat-banyak-ukuran-mo.webp',
  'img/4-tumbukan-lenting-sempurna-energi-tidak.webp',
  'img/bg-landing.webp',
  'img/bg-materi.webp',
  'img/maskot-1.webp',
  'img/maskot-2.webp',
  'img/maskot-prosedur.webp',
  'img/pernapasanmu-adalah-penerapan-hukum-boyl.webp',
  'img/tiga-balon.webp',
  'img/visualisasi-inspirasi-dan-ekspirasi.webp',
  'fonts/fonts.css',
  'fonts/jua-400-0.woff2',
  'fonts/jua-400-1.woff2',
  'fonts/jua-400-10.woff2',
  'fonts/jua-400-2.woff2',
  'fonts/jua-400-3.woff2',
  'fonts/jua-400-4.woff2',
  'fonts/jua-400-5.woff2',
  'fonts/jua-400-6.woff2',
  'fonts/jua-400-7.woff2',
  'fonts/jua-400-8.woff2',
  'fonts/jua-400-9.woff2',
  'fonts/lobster-two-700-italic-11.woff2',
  'fonts/mali-500-12.woff2',
  'fonts/mali-600-13.woff2',
  'fonts/mali-700-14.woff2',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png'
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSI).then(c=>c.addAll(FILE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSI).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 // halaman: coba ambil versi terbaru dulu, kalau offline pakai cache
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const salin=res.clone();caches.open(VERSI).then(c=>c.put('index.html',salin));return res}).catch(()=>caches.match('index.html')));return}
 // gambar, font, dll: pakai cache dulu (cepat), kalau belum ada ambil dari jaringan
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(c=>c||fetch(r).then(res=>{if(res.ok){const salin=res.clone();caches.open(VERSI).then(ca=>ca.put(r,salin))}return res})))});