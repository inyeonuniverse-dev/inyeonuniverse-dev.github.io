// 인연우주: 홈 화면 설치용. 화면은 항상 최신으로 받아요.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;e.respondWith(fetch(e.request).catch(()=>new Response('<meta charset=utf-8><body style="background:#0B1026;color:#fff;font-family:sans-serif;text-align:center;padding:40px">인터넷에 연결되면 내 우주가 다시 보여요 ✦</body>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));});
