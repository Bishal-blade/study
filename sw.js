self.addEventListener("install",e=>e.waitUntil(caches.open("studyscout-v1").then(c=>c.addAll(["./","./index.html","./styles.css","./app.js","./manifest.webmanifest"]))));
self.addEventListener("fetch",e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.openWindow("./"));});
