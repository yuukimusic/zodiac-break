// Zodiac Break：オフラインで遊べるように、全部のファイルを端末に保存する
const CACHE='zodiac-break-v1';
const FILES=["./", "index.html", "manifest-ball.webmanifest", "manifest-aries.webmanifest", "manifest-taurus.webmanifest", "manifest-gemini.webmanifest", "manifest-cancer.webmanifest", "manifest-leo.webmanifest", "manifest-virgo.webmanifest", "manifest-libra.webmanifest", "manifest-scorpio.webmanifest", "manifest-sagittarius.webmanifest", "manifest-capricorn.webmanifest", "manifest-aquarius.webmanifest", "manifest-pisces.webmanifest", "icons/ball-180.png", "icons/ball-192.png", "icons/ball-512.png", "icons/aries-180.png", "icons/aries-192.png", "icons/aries-512.png", "icons/taurus-180.png", "icons/taurus-192.png", "icons/taurus-512.png", "icons/gemini-180.png", "icons/gemini-192.png", "icons/gemini-512.png", "icons/cancer-180.png", "icons/cancer-192.png", "icons/cancer-512.png", "icons/leo-180.png", "icons/leo-192.png", "icons/leo-512.png", "icons/virgo-180.png", "icons/virgo-192.png", "icons/virgo-512.png", "icons/libra-180.png", "icons/libra-192.png", "icons/libra-512.png", "icons/scorpio-180.png", "icons/scorpio-192.png", "icons/scorpio-512.png", "icons/sagittarius-180.png", "icons/sagittarius-192.png", "icons/sagittarius-512.png", "icons/capricorn-180.png", "icons/capricorn-192.png", "icons/capricorn-512.png", "icons/aquarius-180.png", "icons/aquarius-192.png", "icons/aquarius-512.png", "icons/pisces-180.png", "icons/pisces-192.png", "icons/pisces-512.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// 保存済みならそれを使い、なければ通信。ページ本体は通信できたら最新に差し替える
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const nav=e.request.mode==='navigate';
  e.respondWith(caches.match(nav?'index.html':e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin)caches.open(CACHE).then(c=>c.put(nav?'index.html':e.request,r.clone()));return r}).catch(()=>hit);
    return hit||net;
  }));
});
