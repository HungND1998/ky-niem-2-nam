// Service worker: giúp trang mở nhanh và xem lại được khi mất mạng.
// - HTML/JS/CSS: ưu tiên mạng (để cập nhật nội dung), mất mạng thì dùng bản đã lưu.
// - Ảnh/icon: ưu tiên bản đã lưu.
// - Video/nhạc: KHÔNG can thiệp (trình duyệt tự stream/cache), nên cần mạng để xem video.
// Khi sửa nội dung, tăng CACHE_VERSION để làm mới bộ nhớ.
const CACHE_VERSION = 'kyniem-v4';

const SHELL = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './lock.js',
    './manifest.webmanifest',
    './love/love.html',
    './love/love.css',
    './love/love.js',
    './love/memories-data.js',
    './love/telegram-config.js',
];

const IMAGES = ["./image/car.gif","./image/cursor.png","./image/giftbox.png","./image/handsCat.png","./image/heart.png","./image/heartAnimation.gif","./image/letters.png","./image/love1.webp","./image/love10.webp","./image/love11.webp","./image/love13.webp","./image/love14.webp","./image/love15.webp","./image/love17.webp","./image/love18.webp","./image/love19.webp","./image/love2.webp","./image/love20.webp","./image/love21.webp","./image/love24.webp","./image/love26.webp","./image/love27.webp","./image/love29.webp","./image/love3.webp","./image/love30.webp","./image/love31.webp","./image/love32.webp","./image/love33.webp","./image/love36.webp","./image/love37.webp","./image/love38.webp","./image/love39.webp","./image/love4.webp","./image/love41.webp","./image/love42.webp","./image/love43.webp","./image/love45.webp","./image/love47.webp","./image/love5.webp","./image/love6.webp","./image/love7.webp","./image/love8.webp","./image/love9.webp","./image/mewmew.gif","./image/icons/icon-192.png","./image/icons/icon-512.png"];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_VERSION).then(async (cache) => {
            await cache.addAll(SHELL);
            // Ảnh: lỗi một file không làm hỏng cả quá trình cài đặt
            await Promise.all(IMAGES.map((u) => cache.add(u).catch(() => { })));
        }).then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

const isMedia = (url) => /\.(mp4|webm|m4a|mp3)$/i.test(url.pathname);

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET' || req.headers.has('range')) return;
    const url = new URL(req.url);
    if (url.origin !== self.location.origin || isMedia(url)) return;

    const isImage = /\.(webp|jpe?g|png|gif)$/i.test(url.pathname);

    if (isImage) {
        event.respondWith(
            caches.match(req).then((hit) => hit || fetch(req).then((res) => {
                if (res.ok) { const copy = res.clone(); caches.open(CACHE_VERSION).then((c) => c.put(req, copy)); }
                return res;
            }))
        );
        return;
    }

    event.respondWith(
        fetch(req).then((res) => {
            if (res.ok) { const copy = res.clone(); caches.open(CACHE_VERSION).then((c) => c.put(req, copy)); }
            return res;
        }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match('./index.html')))
    );
});
