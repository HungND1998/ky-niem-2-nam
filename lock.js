// Màn hình khóa bằng mật khẩu (kiểm tra phía trình duyệt).
// Mật khẩu KHÔNG lưu dạng chữ thường, chỉ lưu mã băm SHA-256 (đã kèm "muối").
// Đổi mật khẩu: tạo hash mới bằng
//   node -e "console.log(require('crypto').createHash('sha256').update('kyniem3nam|MATKHAU').digest('hex'))"
// rồi thay vào PASSWORD_HASH bên dưới (mật khẩu chỉ gồm chữ số; dấu / . - và khoảng trắng sẽ bị bỏ qua).
(function () {
    const PASSWORD_HASH = "daa784dbe0b81c01cc7531a15e7af74d929fe4947b9d5fedf87781b08438c6be";
    const SALT = "kyniem3nam|";
    const UNLOCK_KEY = "kyNiemUnlocked";
    const MAX_TRIES = 5;
    const COOLDOWN_SEC = 30;

    // ---------- SHA-256 thuần JS (chạy được cả trên http/file, không cần HTTPS) ----------
    function sha256(message) {
        const bytes = Array.from(new TextEncoder().encode(message));
        const K = [], H = [];
        const isPrime = (n) => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
        for (let n = 2, c = 0; c < 64; n++) {
            if (!isPrime(n)) continue;
            K.push((Math.cbrt(n) % 1 * 4294967296) | 0);
            if (c < 8) H.push((Math.sqrt(n) % 1 * 4294967296) | 0);
            c++;
        }
        const bitLen = bytes.length * 8;
        bytes.push(0x80);
        while (bytes.length % 64 !== 56) bytes.push(0);
        const hi = Math.floor(bitLen / 4294967296), lo = bitLen >>> 0;
        for (let i = 3; i >= 0; i--) bytes.push((hi >>> (i * 8)) & 255);
        for (let i = 3; i >= 0; i--) bytes.push((lo >>> (i * 8)) & 255);

        const rotr = (x, n) => (x >>> n) | (x << (32 - n));
        for (let off = 0; off < bytes.length; off += 64) {
            const w = new Array(64);
            for (let i = 0; i < 16; i++) {
                w[i] = (bytes[off + i * 4] << 24) | (bytes[off + i * 4 + 1] << 16) | (bytes[off + i * 4 + 2] << 8) | bytes[off + i * 4 + 3];
            }
            for (let i = 16; i < 64; i++) {
                const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
                const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
                w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
            }
            let [a, b, c, d, e, f, g, h] = H;
            for (let i = 0; i < 64; i++) {
                const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
                const ch = (e & f) ^ (~e & g);
                const t1 = (h + S1 + ch + K[i] + w[i]) | 0;
                const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
                const maj = (a & b) ^ (a & c) ^ (b & c);
                const t2 = (S0 + maj) | 0;
                h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
            }
            H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
            H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
        }
        return H.map((x) => (x >>> 0).toString(16).padStart(8, "0")).join("");
    }

    window.__kyNiemSha256 = sha256; // phục vụ kiểm thử

    const screen = document.getElementById("lockScreen");
    if (!screen) { if (window.startIntro) window.startIntro(); return; }

    let alreadyUnlocked = false;
    try { alreadyUnlocked = sessionStorage.getItem(UNLOCK_KEY) === "1"; } catch (err) { }

    function unlock(animated) {
        screen.classList.add("is-unlocked");
        document.body.classList.remove("is-locked");
        setTimeout(() => screen.remove(), animated ? 700 : 0);
        if (window.startIntro) window.startIntro();
    }

    if (alreadyUnlocked) { unlock(false); return; }

    document.body.classList.add("is-locked");
    const form = document.getElementById("lockForm");
    const input = document.getElementById("lockInput");
    const msg = document.getElementById("lockMsg");
    const card = screen.querySelector(".lock-card");
    let tries = 0, lockedUntil = 0, timer = null;

    input.focus({ preventScroll: true });

    function setMsg(text, isError) {
        msg.textContent = text;
        msg.classList.toggle("is-error", !!isError);
    }

    function startCooldown() {
        lockedUntil = Date.now() + COOLDOWN_SEC * 1000;
        input.disabled = true;
        clearInterval(timer);
        timer = setInterval(() => {
            const left = Math.ceil((lockedUntil - Date.now()) / 1000);
            if (left <= 0) {
                clearInterval(timer);
                input.disabled = false;
                tries = 0;
                setMsg("Thử lại nhé em 💗", false);
                input.focus();
            } else {
                setMsg(`Nhập sai nhiều lần rồi, chờ ${left}s nhé 🙈`, true);
            }
        }, 250);
    }

    form.addEventListener("submit", (ev) => {
        ev.preventDefault();
        if (Date.now() < lockedUntil) return;
        const digits = input.value.replace(/\D/g, "");
        if (sha256(SALT + digits) === PASSWORD_HASH) {
            try { sessionStorage.setItem(UNLOCK_KEY, "1"); } catch (err) { }
            setMsg("Đúng rồi! Mở khóa nè 💖", false);
            const r = card.getBoundingClientRect();
            if (window.triggerHeartBurst) window.triggerHeartBurst(r.left + r.width / 2, r.top + r.height / 2, 30);
            setTimeout(() => unlock(true), 450);
            return;
        }
        tries += 1;
        card.classList.remove("shake");
        void card.offsetWidth;
        card.classList.add("shake");
        input.select();
        if (tries >= MAX_TRIES) startCooldown();
        else setMsg(`Chưa đúng rồi 🙈 (còn ${MAX_TRIES - tries} lần thử)`, true);
    });
})();
