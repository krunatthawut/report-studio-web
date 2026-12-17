/* สตูดิโอรายงาน: ตัวรับแจ้งเตือนของผู้ดูแล ไม่เก็บแคชหน้าเว็บ */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let m = {}; try { m = e.data ? e.data.json() : {}; } catch (x) { }
  const jobs = [self.registration.showNotification(m.t || 'มีรายการใหม่ในสตูดิโอรายงาน', { body: m.b || 'แตะเพื่อเปิดหน้าผู้ดูแล', icon: 'icon-192.png', badge: 'icon-192.png', lang: 'th', tag: 'n' + Date.now(), data: { go: m.go || 'sum' } })];
  if (m.n !== undefined && self.navigator.setAppBadge) jobs.push((m.n ? self.navigator.setAppBadge(m.n) : self.navigator.clearAppBadge()).catch(() => { }));
  e.waitUntil(Promise.all(jobs));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const go = e.notification.data.go;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async a => {
    const w = a.find(x => x.url.startsWith(self.registration.scope));
    if (w) { try { w.postMessage({ go }); await w.focus(); return; } catch (x) { } }
    return self.clients.openWindow('./?go=' + go);
  }));
});
