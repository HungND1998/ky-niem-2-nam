(function () {
    'use strict';

    // =========================================================
    // 1. Khởi tạo màn hình tải & Hiệu ứng tim theo chuột
    // =========================================================
    const loadingLove = document.querySelector('.loadingLove');
    const inputField = document.getElementById('inputField');
    const textToType = 'Em';
    const typingSpeed = 100;
    document.getElementById('certCrushName').textContent = textToType;

    let charIndex = 0;
    function typeText() {
        if (charIndex < textToType.length) {
            inputField.value += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(typeText, typingSpeed);
            return;
        }

        const buttonLove = document.querySelector('.buttonLove');
        const circleBtn = document.querySelector('.cricleBtn');
        const btn = document.querySelector('.button');

        setTimeout(() => {
            buttonLove.style.transform = 'translateY(0%)';
            circleBtn.style.transform = 'scale(0.1)';
        }, 1000);
        setTimeout(() => {
            circleBtn.style.transform = 'scale(1)';
            circleBtn.innerHTML = '💗';
        }, 2000);
        setTimeout(() => {
            buttonLove.style.width = '135px';
            btn.style.transform = 'translateX(25px)';
        }, 2500);
        setTimeout(() => {
            btn.style.width = 'calc(100% - 25px)';
            btn.style.height = '10px';
        }, 3000);
        setTimeout(() => {
            btn.style.height = '30px';
        }, 3500);
        setTimeout(() => {
            btn.innerHTML = 'Thư kỷ niệm';
        }, 4000);
    }

    function hideLoadingOverlay() {
        document.body.classList.remove('preloading');
        if (!loadingLove) return;
        setTimeout(() => {
            loadingLove.classList.add('fade-out');
            setTimeout(() => {
                loadingLove.style.display = 'none';
            }, 350);
        }, 900);
    }

    if (document.readyState === 'complete') {
        hideLoadingOverlay();
    } else {
        window.addEventListener('load', hideLoadingOverlay, { once: true });
    }
    setTimeout(typeText, 11500);

    let lastHeartTime = 0;
    function spawnCursorHeart(e) {
        if (document.hidden) return;
        const now = Date.now();
        if (now - lastHeartTime < 45) return;
        lastHeartTime = now;

        const ele = document.createElement('div');
        ele.className = 'element';
        ele.style.left = `${e.clientX}px`;
        ele.style.top = `${e.clientY - 10}px`;
        ele.style.zIndex = '100';
        ele.textContent = '💗';
        document.body.prepend(ele);

        requestAnimationFrame(() => {
            const directionX = Math.random() < 0.5 ? -1 : 1;
            const directionY = Math.random() < 0.5 ? -1 : 1;
            ele.style.left = `${e.clientX - directionX * (Math.random() * 100)}px`;
            ele.style.top = `${e.clientY - 10 - directionY * (Math.random() * 100)}px`;
            ele.style.opacity = '0';
            ele.style.transform = 'scale(0.4)';
        });

        setTimeout(() => ele.remove(), 1000);
    }

    document.addEventListener('mousemove', spawnCursorHeart, { passive: true });
    document.addEventListener('mousedown', spawnCursorHeart, { passive: true });

    document.addEventListener('click', (e) => {
        if (e.target.closest('.customModalOverlay, .endingOverlay, .wrapperLetterForm, .anniversaryDock, .musicDiscBtn, .themeToggleBtn')) {
            return;
        }
        const ele = document.createElement('div');
        ele.className = 'heartRain';
        ele.style.left = `${e.clientX - 10}px`;
        ele.style.top = `${e.clientY - 10}px`;
        ele.textContent = '💗';
        document.body.prepend(ele);

        setTimeout(() => { ele.style.top = 'calc(85% - 25px)'; }, 100);
        setTimeout(() => { ele.style.opacity = '0'; }, 3000);
        setTimeout(() => { ele.remove(); }, 4000);
    });

    // =========================================================
    // 2. Hoa rơi & Pháo hoa trái tim
    // =========================================================
    function spawnFloatingPetal() {
        if (document.hidden) return;
        const symbols = ['🌸', '💗', '✨', '🌷', '💕'];
        const petal = document.createElement('div');
        petal.className = 'floating-petal';
        petal.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        petal.style.left = `${Math.random() * 100}vw`;
        petal.style.fontSize = `${14 + Math.random() * 16}px`;
        const duration = 5 + Math.random() * 5;
        petal.style.animationDuration = `${duration}s`;
        document.body.appendChild(petal);
        setTimeout(() => petal.remove(), duration * 1000);
    }
    setInterval(spawnFloatingPetal, 500);

    function launchFireworks(x, y, count = 28) {
        const symbols = ['💖', '💘', '💝', '✨', '🌸', '💗'];
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'firework-particle';
            p.textContent = symbols[i % symbols.length];
            p.style.left = `${x}px`;
            p.style.top = `${y}px`;
            document.body.appendChild(p);

            const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
            const dist = 60 + Math.random() * 140;
            const tx = Math.cos(angle) * dist;
            const ty = Math.sin(angle) * dist;

            requestAnimationFrame(() => {
                p.style.transform = `translate(${tx}px, ${ty}px) scale(0.3) rotate(${Math.random() * 240}deg)`;
                p.style.opacity = '0';
            });
            setTimeout(() => p.remove(), 1000);
        }
    }

    // =========================================================
    // 3. Âm thanh tương tác (Web Audio API) & Nhạc nền MP3/WebM
    // =========================================================
    const musicDiscBtn = document.getElementById('musicDiscBtn');
    const bgMusicAudio = document.getElementById('bgMusicAudio');
    bgMusicAudio.volume = 0.75;

    let audioCtx = null;
    let isMusicPlaying = false;
    let noteIconInterval = null;

    function ensureAudioCtx() {
        if (!audioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (AudioContextClass) audioCtx = new AudioContextClass();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    }

    function playChime(freq, volume = 0.08, duration = 0.9) {
        ensureAudioCtx();
        if (!audioCtx) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

        gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(volume, audioCtx.currentTime + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    }

    function playSweetChord() {
        [523.25, 659.25, 783.99, 1046.50].forEach((f, idx) => {
            setTimeout(() => playChime(f, 0.1, 1.1), idx * 90);
        });
    }

    function spawnMusicNote() {
        if (!isMusicPlaying || document.hidden) return;
        const notes = ['🎵', '🎶', '💗'];
        const note = document.createElement('div');
        note.className = 'musicNoteParticle';
        note.textContent = notes[Math.floor(Math.random() * notes.length)];
        const rect = musicDiscBtn.getBoundingClientRect();
        note.style.left = `${rect.left + 10}px`;
        note.style.top = `${rect.top + 5}px`;
        document.body.appendChild(note);
        setTimeout(() => note.remove(), 2200);
    }

    function startMusicBox() {
        if (isMusicPlaying) return;
        isMusicPlaying = true;
        musicDiscBtn.classList.add('playing');

        const playPromise = bgMusicAudio.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {
                isMusicPlaying = false;
                musicDiscBtn.classList.remove('playing');
            });
        }

        clearInterval(noteIconInterval);
        noteIconInterval = setInterval(spawnMusicNote, 900);
    }

    function stopMusicBox() {
        isMusicPlaying = false;
        musicDiscBtn.classList.remove('playing');
        bgMusicAudio.pause();
        clearInterval(noteIconInterval);
    }

    musicDiscBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (isMusicPlaying) {
            stopMusicBox();
        } else {
            if (cinemaMusicAudio && !cinemaMusicAudio.paused) {
                cinemaMusicAudio.pause();
                updateCinemaMusicUI(false);
            }
            startMusicBox();
        }
    });

    startMusicBox();
    ['click', 'touchstart', 'keydown'].forEach((evtName) => {
        document.addEventListener(evtName, function autoStartAudio() {
            const videoModalEl = document.getElementById('videoCinemaModal');
            const filmModalEl = document.getElementById('filmReelModal');
            const isMediaModalOpen = (videoModalEl && videoModalEl.classList.contains('active')) ||
                (filmModalEl && filmModalEl.classList.contains('active'));
            if (!isMusicPlaying && !isMediaModalOpen) {
                startMusicBox();
            }
        }, { once: true, passive: true });
    });

    // =========================================================
    // 4. Bức thư kỷ niệm 2 năm & Nút chạy trốn hài hước
    // =========================================================
    const wrapperLetterForm = document.querySelector('.wrapperLetterForm');
    const textLetter = document.querySelector('.textLetter h2');
    const textLetterContent = document.querySelector('.contentLetter');
    const confessActions = document.getElementById('confessActions');
    const acceptMessage = document.getElementById('acceptMessage');
    const btnAccept = document.getElementById('btnAccept');
    const btnRunaway = document.getElementById('btnRunaway');

    const textLetterH2 = 'Kỷ niệm 2 năm quen nhau!';
    const textLetterP = '2 năm bên nhau (11/12/2024 – 11/12/2026) — 730 ngày, 17.520 giờ, hơn 1 triệu phút giây tràn ngập tiếng cười và hạnh phúc. Cảm ơn em đã đến và làm thế giới của anh rực rỡ hơn mỗi ngày. Mong hành trình của chúng mình sẽ còn nối dài đến 5 năm, 10 năm và cả cuộc đời sau này. Yêu và thương em rất nhiều!';
    const runawayTexts = [
        'Quà chính là anh đây rồi! 🎁',
        'Không bấm nút này được đâu 🙈',
        'Đi tiếp tới 5 năm, 10 năm cơ! 👉',
        'Thương anh thì bấm nút hồng đi 🥺',
        '2 năm rồi không trốn được đâu 😝',
        'Chỉ được chọn đi tiếp cùng anh thôi! 💖'
    ];

    let indexText = 0;
    let indexTextContent = 0;
    let timoutTextLetter = null;
    let timoutTextLetterContent = null;
    let letterDelayTimeout = null;
    let letterDropInterval = null;
    let runawayCount = 0;

    function stopLetterTimers() {
        clearInterval(timoutTextLetter);
        clearInterval(timoutTextLetterContent);
        clearTimeout(letterDelayTimeout);
        clearInterval(letterDropInterval);
        letterDropInterval = null;
    }

    function funcTimeoutLetterContent() {
        indexTextContent = 0;
        textLetterContent.textContent = '';
        textLetterContent.classList.add('typing-cursor');
        clearInterval(timoutTextLetterContent);
        timoutTextLetterContent = setInterval(() => {
            if (indexTextContent < textLetterP.length) {
                textLetterContent.textContent += textLetterP[indexTextContent];
                indexTextContent++;
            } else {
                clearInterval(timoutTextLetterContent);
                textLetterContent.classList.remove('typing-cursor');
                confessActions.classList.add('visible');
            }
        }, 70);
    }

    function funcTimeoutLetter() {
        indexText = 0;
        textLetter.textContent = '';
        textLetterContent.textContent = '';
        textLetter.classList.add('typing-cursor');
        textLetterContent.classList.remove('typing-cursor');
        confessActions.classList.remove('visible');
        acceptMessage.style.display = 'none';
        btnRunaway.style.transform = 'translate(0, 0)';
        btnRunaway.textContent = 'Đòi quà kỷ niệm đã 😝';
        runawayCount = 0;
        btnAccept.style.transform = 'scale(1)';

        clearInterval(timoutTextLetter);
        clearInterval(timoutTextLetterContent);
        clearTimeout(letterDelayTimeout);

        timoutTextLetter = setInterval(() => {
            if (indexText < textLetterH2.length) {
                textLetter.textContent += textLetterH2[indexText];
                indexText++;
            } else {
                clearInterval(timoutTextLetter);
                textLetter.classList.remove('typing-cursor');
                letterDelayTimeout = setTimeout(funcTimeoutLetterContent, 400);
            }
        }, 140);
    }

    function openLoveLetter(x, y) {
        playSweetChord();
        if (typeof x === 'number' && typeof y === 'number') {
            launchFireworks(x, y, 30);
        }
        confessActions.style.display = 'flex';
        wrapperLetterForm.classList.add('active');
        funcTimeoutLetter();
    }

    function closeLoveLetter() {
        stopLetterTimers();
        indexText = 0;
        indexTextContent = 0;
        textLetter.textContent = '';
        textLetterContent.textContent = '';
        textLetter.classList.remove('typing-cursor');
        textLetterContent.classList.remove('typing-cursor');
        confessActions.classList.remove('visible');
        wrapperLetterForm.classList.remove('active');
    }

    document.querySelector('.buttonLove').addEventListener('click', function (e) {
        e.stopPropagation();
        const rect = this.getBoundingClientRect();
        const clickX = e.clientX || (rect.left + rect.width / 2);
        const clickY = e.clientY || (rect.top + rect.height / 2);

        openLoveLetter(clickX, clickY);

        if (!letterDropInterval) {
            letterDropInterval = setInterval(() => {
                if (document.hidden) return;
                const letters = document.createElement('div');
                letters.className = 'letters';
                letters.innerHTML = '<img src="../image/letters.png" alt="">';
                document.body.prepend(letters);

                letters.style.left = `${Math.floor(Math.random() * 100)}%`;
                letters.style.top = '-10%';
                letters.style.transform = `rotate(${Math.floor(Math.random() * 360)}deg)`;

                setTimeout(() => { letters.style.top = '100%'; }, 1000);
                setTimeout(() => { letters.remove(); }, 11000);

                letters.addEventListener('click', (ev) => {
                    ev.stopPropagation();
                    clearInterval(letterDropInterval);
                    letterDropInterval = null;
                    openLoveLetter(ev.clientX, ev.clientY);
                });
            }, 600);
        }
    });

    document.getElementById('closeLetterBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        closeLoveLetter();
    });

    wrapperLetterForm.addEventListener('click', (e) => {
        if (e.target === wrapperLetterForm || e.target.classList.contains('boxLetter')) {
            closeLoveLetter();
        }
    });

    function dodgeRunawayButton(e) {
        if (e && e.type === 'touchstart') e.preventDefault();
        playChime(523.25, 0.12);
        const maxX = window.innerWidth < 768 ? 110 : 200;
        const maxY = window.innerWidth < 768 ? 65 : 100;
        const offsetX = (Math.random() - 0.5) * maxX;
        const offsetY = (Math.random() - 0.5) * maxY;
        btnRunaway.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        btnRunaway.textContent = runawayTexts[runawayCount % runawayTexts.length];
        runawayCount++;

        const acceptScale = Math.min(1 + runawayCount * 0.12, 1.5);
        btnAccept.style.transform = `scale(${acceptScale})`;
    }

    btnRunaway.addEventListener('mouseenter', dodgeRunawayButton);
    btnRunaway.addEventListener('touchstart', dodgeRunawayButton, { passive: false });
    btnRunaway.addEventListener('click', dodgeRunawayButton);

    // =========================================================
    // 5. Chứng Nhận 2 Năm, Bộ đếm thời gian & Hiệu ứng 3D Tilt
    // =========================================================
    const endingOverlay = document.getElementById('endingOverlay');
    const LOVE_START_DATE = new Date(2024, 11, 11, 0, 0, 0);
    let loveTimerInterval = null;

    function startLoveTimer() {
        clearInterval(loveTimerInterval);
        function updateTimer() {
            const totalSec = Math.max(0, Math.floor((Date.now() - LOVE_START_DATE.getTime()) / 1000));
            const days = Math.floor(totalSec / 86400);
            const hours = Math.floor((totalSec % 86400) / 3600);
            const mins = Math.floor((totalSec % 3600) / 60);
            const secs = totalSec % 60;

            document.getElementById('timerDays').textContent = String(days);
            document.getElementById('timerHours').textContent = String(hours).padStart(2, '0');
            document.getElementById('timerMins').textContent = String(mins).padStart(2, '0');
            document.getElementById('timerSecs').textContent = String(secs).padStart(2, '0');
        }
        updateTimer();
        loveTimerInterval = setInterval(updateTimer, 1000);
    }

    function openEndingOverlay() {
        endingOverlay.classList.add('active');
        startLoveTimer();
    }

    function closeEndingOverlay() {
        endingOverlay.classList.remove('active');
        clearInterval(loveTimerInterval);
        loveTimerInterval = null;
    }

    btnAccept.addEventListener('click', (e) => {
        e.stopPropagation();
        playSweetChord();
        confessActions.classList.remove('visible');
        setTimeout(() => {
            confessActions.style.display = 'none';
            acceptMessage.style.display = 'block';
        }, 200);

        launchFireworks(e.clientX, e.clientY, 36);
        setTimeout(() => launchFireworks(window.innerWidth * 0.35, window.innerHeight * 0.4, 30), 300);
        setTimeout(() => launchFireworks(window.innerWidth * 0.65, window.innerHeight * 0.4, 30), 600);

        setTimeout(() => {
            openEndingOverlay();
            launchFireworks(window.innerWidth * 0.5, window.innerHeight * 0.35, 36);
        }, 1300);
    });

    document.getElementById('endingCloseBtn').addEventListener('click', closeEndingOverlay);
    endingOverlay.addEventListener('click', (e) => {
        if (e.target === endingOverlay) closeEndingOverlay();
    });

    document.getElementById('openCertBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        playSweetChord();
        openEndingOverlay();
    });

    const replyInput = document.getElementById('replyInput');
    const btnSendReply = document.getElementById('btnSendReply');
    const savedReplyBox = document.getElementById('savedReplyBox');

    document.querySelectorAll('.replyChip').forEach((chip) => {
        chip.addEventListener('click', () => {
            replyInput.value = chip.textContent;
            replyInput.focus();
        });
    });

    let replySending = false;
    let lastReplyAt = 0;

    // Gui loi nhan ve Telegram (cau hinh trong telegram-config.js). Tra ve: 'off' | 'ok' | 'fail'
    async function sendReplyToTelegram(msg) {
        const cfg = window.TELEGRAM_CONFIG || {};
        if (!cfg.botToken || !cfg.chatId) return 'off';
        try {
            const res = await fetch(`https://api.telegram.org/bot${cfg.botToken}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chat_id: cfg.chatId, text: `💌 Lời nhắn kỷ niệm 2 năm:\n\n${msg}` })
            });
            return res.ok ? 'ok' : 'fail';
        } catch (err) {
            return 'fail';
        }
    }

    async function submitReply() {
        const msg = replyInput.value.trim().slice(0, 3500);
        if (!msg || replySending) return;
        if (Date.now() - lastReplyAt < 5000) {
            savedReplyBox.textContent = 'Từ từ thôi, đợi vài giây rồi gửi tiếp nhé 💗';
            savedReplyBox.style.display = 'block';
            return;
        }
        replySending = true;
        btnSendReply.disabled = true;
        playSweetChord();
        savedReplyBox.textContent = `💌 Lời nhắn của em: "${msg}"`;
        savedReplyBox.style.display = 'block';
        const rect = btnSendReply.getBoundingClientRect();
        launchFireworks(rect.left, rect.top, 28);

        const status = await sendReplyToTelegram(msg);
        if (status === 'ok') {
            lastReplyAt = Date.now();
            replyInput.value = '';
            savedReplyBox.textContent = `💌 Lời nhắn của em: "${msg}" — đã gửi đến anh rồi nhé 💖`;
        } else if (status === 'off') {
            replyInput.value = '';
        } else {
            savedReplyBox.textContent = `💌 Lời nhắn của em: "${msg}" — chưa gửi được (kiểm tra mạng rồi thử lại nhé) 🥺`;
        }
        replySending = false;
        btnSendReply.disabled = false;
    }

    btnSendReply.addEventListener('click', submitReply);
    replyInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) submitReply();
    });

    function attach3DTilt(cardEl) {
        if (!cardEl) return;
        const glare = cardEl.querySelector('.tilt-glare');
        cardEl.addEventListener('mousemove', (e) => {
            const rect = cardEl.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -8;
            const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 8;

            cardEl.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
            if (glare) {
                const percentX = (x / rect.width) * 100;
                const percentY = (y / rect.height) * 100;
                glare.style.background = `radial-gradient(circle at ${percentX}% ${percentY}%, rgba(255, 255, 255, 0.5), transparent 60%)`;
                glare.style.opacity = '1';
            }
        });
        cardEl.addEventListener('mouseleave', () => {
            cardEl.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
            if (glare) glare.style.opacity = '0';
        });
    }

    attach3DTilt(document.getElementById('formLetterCard'));
    attach3DTilt(document.getElementById('endingCard'));

    // =========================================================
    // 6. Chế độ Ngày / Đêm Đầy Sao & Đèn Lồng Bay
    // =========================================================
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeToggleIcon = document.getElementById('themeToggleIcon');
    const nightStarsContainer = document.getElementById('nightStarsContainer');
    let isNightMode = false;
    let lanternInterval = null;

    const starFragment = document.createDocumentFragment();
    for (let i = 0; i < 55; i++) {
        const star = document.createElement('div');
        star.className = 'night-star';
        const size = 2 + Math.random() * 3.5;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}vw`;
        star.style.top = `${Math.random() * 80}vh`;
        star.style.animationDelay = `${Math.random() * 3}s`;
        starFragment.appendChild(star);
    }
    nightStarsContainer.appendChild(starFragment);

    function spawnSkyLantern() {
        if (!isNightMode || document.hidden) return;
        const items = ['🏮', '✨', '🌟', '🏮', '💖'];
        const lantern = document.createElement('div');
        lantern.className = 'sky-lantern';
        lantern.textContent = items[Math.floor(Math.random() * items.length)];
        lantern.style.left = `${Math.random() * 95}vw`;
        lantern.style.fontSize = `${18 + Math.random() * 18}px`;
        const duration = 6 + Math.random() * 5;
        lantern.style.animationDuration = `${duration}s`;
        document.body.appendChild(lantern);
        setTimeout(() => lantern.remove(), duration * 1000);
    }

    themeToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        isNightMode = !isNightMode;
        document.body.classList.toggle('night-mode', isNightMode);
        themeToggleIcon.className = isNightMode ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        playChime(isNightMode ? 659.25 : 783.99, 0.1, 0.8);

        if (isNightMode) {
            spawnSkyLantern();
            clearInterval(lanternInterval);
            lanternInterval = setInterval(spawnSkyLantern, 750);
        } else {
            clearInterval(lanternInterval);
        }
    });

    // =========================================================
    // 7. Kho Dữ Liệu 36 Ảnh & 11 Video + Slider Chính
    // =========================================================
    const memoryChapters = window.MEMORY_CHAPTERS || [];
    const coupleMemories = window.COUPLE_MEMORIES || [];
    const coupleVideos = window.COUPLE_VIDEOS || [];

    function getChapterLabel(chapterId) {
        const found = memoryChapters.find((c) => c.id === chapterId);
        return found ? found.label : '💖 Kỷ Niệm 2 Năm';
    }

    function getFocusPosition(item) {
        const fx = (item && typeof item.focusX === 'number') ? Math.round(item.focusX * 100) : 50;
        const fy = (item && typeof item.focusY === 'number') ? Math.round(item.focusY * 100) : 35;
        return `${fx}% ${fy}%`;
    }

    function getFocusByImgSrc(imgSrc) {
        const found = coupleMemories.find((m) => m.img === imgSrc);
        return getFocusPosition(found);
    }

    function getMemoriesByChapter(chapterId) {
        return chapterId === 'all'
            ? coupleMemories
            : coupleMemories.filter((m) => m.chapter === chapterId);
    }

    function renderChapterTabs(container, activeId, onSelect) {
        container.innerHTML = '';
        const frag = document.createDocumentFragment();
        memoryChapters.forEach((ch) => {
            const count = getMemoriesByChapter(ch.id).length;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'chapterTabBtn' + (ch.id === activeId ? ' active' : '');
            btn.textContent = `${ch.label} (${count})`;
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                playChime(659.25, 0.08, 0.5);
                onSelect(ch.id);
            });
            frag.appendChild(btn);
        });
        container.appendChild(frag);
    }

    const listSlider = document.getElementById('mainListSlider');
    const sliderCounterPill = document.getElementById('sliderCounterPill');

    function updateSliderCounter() {
        const firstSlide = listSlider.querySelector('.slider');
        if (!firstSlide || !sliderCounterPill) return;
        const pos = Number(firstSlide.dataset.memIdx) + 1;
        sliderCounterPill.textContent = `${pos} / ${coupleMemories.length}`;
    }

    const sliderFrag = document.createDocumentFragment();
    coupleMemories.forEach((item, idx) => {
        const slideDiv = document.createElement('div');
        slideDiv.className = 'slider';
        slideDiv.dataset.memIdx = String(idx);
        const loadMode = (idx < 3 || idx === coupleMemories.length - 1) ? 'eager' : 'lazy';

        const bgImg = document.createElement('img');
        bgImg.src = item.img;
        bgImg.alt = '';
        bgImg.className = 'sliderBg';
        bgImg.loading = loadMode;
        bgImg.setAttribute('aria-hidden', 'true');

        const mainImg = document.createElement('img');
        mainImg.src = item.img;
        mainImg.alt = item.title;
        mainImg.className = 'sliderMainImg';
        mainImg.loading = loadMode;

        slideDiv.addEventListener('click', (e) => {
            e.stopPropagation();
            playChime(659.25, 0.1, 0.7);
            openLightboxAt(coupleMemories, idx);
        });

        slideDiv.appendChild(bgImg);
        slideDiv.appendChild(mainImg);
        sliderFrag.appendChild(slideDiv);
    });
    listSlider.appendChild(sliderFrag);
    updateSliderCounter();

    function slideNext() {
        const slides = listSlider.querySelectorAll('.slider');
        if (slides.length > 1) {
            listSlider.appendChild(slides[0]);
            updateSliderCounter();
        }
    }

    function slidePrev() {
        const slides = listSlider.querySelectorAll('.slider');
        if (slides.length > 1) {
            listSlider.prepend(slides[slides.length - 1]);
            updateSliderCounter();
        }
    }

    document.querySelector('.boxSlider .right').addEventListener('click', (e) => {
        e.stopPropagation();
        slideNext();
    });
    document.querySelector('.boxSlider .left').addEventListener('click', (e) => {
        e.stopPropagation();
        slidePrev();
    });

    let touchStartX = 0;
    listSlider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    listSlider.addEventListener('touchend', (e) => {
        const diffX = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diffX) > 35) {
            if (diffX < 0) slideNext();
            else slidePrev();
        }
    }, { passive: true });

    // =========================================================
    // 8. Polaroid Wings & Lightbox Điều Hướng
    // =========================================================
    const polaroidLightbox = document.getElementById('polaroidLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxStory = document.getElementById('lightboxStory');
    const lightboxChapterPill = document.getElementById('lightboxChapterPill');
    const lightboxCounterText = document.getElementById('lightboxCounterText');

    let lightboxList = coupleMemories;
    let lightboxIdx = 0;

    function renderLightboxSlide() {
        if (!lightboxList.length) return;
        lightboxIdx = (lightboxIdx + lightboxList.length) % lightboxList.length;
        const item = lightboxList[lightboxIdx];
        lightboxImg.src = item.img;
        lightboxTitle.textContent = item.title || `Khoảnh khắc kỷ niệm #${lightboxIdx + 1} 💖`;
        lightboxStory.textContent = item.story || '';
        lightboxChapterPill.textContent = getChapterLabel(item.chapter);
        lightboxCounterText.textContent = `${lightboxIdx + 1} / ${lightboxList.length}`;
    }

    function openLightboxAt(list, idx) {
        lightboxList = (list && list.length) ? list : coupleMemories;
        lightboxIdx = idx || 0;
        renderLightboxSlide();
        polaroidLightbox.classList.add('active');
    }

    document.getElementById('lightboxPrevBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        playChime(587.33, 0.08, 0.5);
        lightboxIdx--;
        renderLightboxSlide();
    });

    document.getElementById('lightboxNextBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        playChime(783.99, 0.08, 0.5);
        lightboxIdx++;
        renderLightboxSlide();
    });

    let lbTouchStartX = 0;
    polaroidLightbox.addEventListener('touchstart', (e) => {
        lbTouchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    polaroidLightbox.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - lbTouchStartX;
        if (Math.abs(diff) > 40) {
            if (diff < 0) lightboxIdx++;
            else lightboxIdx--;
            renderLightboxSlide();
        }
    }, { passive: true });

    document.querySelectorAll('.polaroidItem').forEach((item) => {
        const pImg = item.querySelector('img');
        if (pImg && item.dataset.img) {
            pImg.style.objectPosition = getFocusByImgSrc(item.dataset.img);
        }
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            playChime(659.25, 0.1, 0.7);
            const matchIdx = coupleMemories.findIndex((m) => m.img === item.dataset.img);
            if (matchIdx !== -1) {
                openLightboxAt(coupleMemories, matchIdx);
            } else {
                lightboxImg.src = item.dataset.img;
                lightboxTitle.textContent = item.dataset.title;
                lightboxStory.textContent = item.dataset.story;
                polaroidLightbox.classList.add('active');
            }
        });
    });

    document.getElementById('closeLightboxBtn').addEventListener('click', () => {
        polaroidLightbox.classList.remove('active');
    });

    // =========================================================
    // 9. Timeline & Hũ Sao Ước Nguyện
    // =========================================================
    const milestoneDesc = document.getElementById('milestoneDesc');
    document.querySelectorAll('.milestoneNode').forEach((node) => {
        node.addEventListener('click', (e) => {
            e.stopPropagation();
            playChime(783.99, 0.1, 0.6);
            document.querySelectorAll('.milestoneNode').forEach((n) => n.classList.remove('active'));
            node.classList.add('active');
            milestoneDesc.textContent = node.dataset.story;
            const rect = node.getBoundingClientRect();
            launchFireworks(rect.left + rect.width / 2, rect.top, 16);
        });
    });

    const wishJarModal = document.getElementById('wishJarModal');
    const wishNoteCard = document.getElementById('wishNoteCard');
    const sweetWishes = [
        '🌟 Điều ước #1: Ước rằng mỗi sáng thức dậy, người đầu tiên anh và em nghĩ đến vẫn luôn là nhau. 💕',
        '🌟 Điều ước #2: Mong chúng ta sẽ có thật nhiều chuyến đi xa và rất nhiều cái nắm tay thật chặt. ✈️🤝',
        '🌟 Điều ước #3: Chúc cho tình yêu của chúng mình luôn bình yên qua mọi giông bão của cuộc đời. 🌈💖',
        '🌟 Điều ước #4: Ước mong những giận hờn dẫu có tới, thì sau đó cái ôm sẽ lại càng chặt hơn. 🤗💗',
        '🌟 Điều ước #5: Mong tương lai sau này, trong mọi bức ảnh quan trọng nhất đều có sự hiện diện của đôi ta. 📸💍',
        '🌟 Điều ước #6: Mong em của anh mỗi ngày đều mỉm cười thật tươi và hạnh phúc!',
        '🌟 Điều ước #7: Hứa sẽ luôn lắng nghe, nhường nhịn và nắm chặt tay em qua mọi buồn vui!',
        '🌟 Điều ước #8: Từ 2 năm tiến tới 10 năm, 30 năm và cả cuộc đời vẫn vẹn nguyên như thuở ban đầu!',
        '🌟 Điều ước #9: Mọi dự định và ước mơ của hai đứa mình đều sẽ sớm trở thành hiện thực!',
        '🌟 Điều ước #10: Dù nắng hay mưa, anh vẫn luôn là chỗ dựa bình yên nhất của em 💖',
        '🌟 Điều ước #11: Sẽ cùng em đi ăn thật nhiều món ngon và chụp thật nhiều bức ảnh kỷ niệm!'
    ];
    let wishIndex = 0;

    document.getElementById('openWishJarBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        playChime(783.99, 0.1, 0.7);
        wishJarModal.classList.add('active');
    });
    document.getElementById('closeWishJarBtn').addEventListener('click', () => {
        wishJarModal.classList.remove('active');
    });
    document.getElementById('wishJarTrigger').addEventListener('click', (e) => {
        e.stopPropagation();
        playSweetChord();
        wishNoteCard.textContent = sweetWishes[wishIndex % sweetWishes.length];
        wishIndex++;
        wishNoteCard.style.display = 'none';
        requestAnimationFrame(() => { wishNoteCard.style.display = 'block'; });
        launchFireworks(e.clientX, e.clientY, 24);
    });

    // =========================================================
    // 10. Cuộn Phim Kỷ Niệm (Cinema Memory Reel — 36 Ảnh Chia Chương)
    // =========================================================
    const filmReelModal = document.getElementById('filmReelModal');
    const cinemaMainImg = document.getElementById('cinemaMainImg');
    const cinemaBackdropImg = document.getElementById('cinemaBackdropImg');
    const cinemaSubTitle = document.getElementById('cinemaSubTitle');
    const cinemaSubStory = document.getElementById('cinemaSubStory');
    const cinemaFrameCounter = document.getElementById('cinemaFrameCounter');
    const filmStripTrack = document.getElementById('filmStripTrack');
    const cinemaAutoPlayBtn = document.getElementById('cinemaAutoPlayBtn');
    const cinemaChapterTabs = document.getElementById('cinemaChapterTabs');
    const cinemaMusicAudio = document.getElementById('cinemaMusicAudio');
    const cinemaMusicBadge = document.getElementById('cinemaMusicBadge');
    const cinemaMusicToggleBtn = document.getElementById('cinemaMusicToggleBtn');

    if (cinemaMusicAudio) cinemaMusicAudio.volume = 0.85;

    let cinemaActiveChapter = 'all';
    let cinemaFilteredList = coupleMemories;
    let currentCinemaIdx = 0;
    let cinemaInterval = null;
    let cinemaInitialized = false;
    let musicPausedByCinema = false;

    function updateCinemaMusicUI(isPlaying) {
        if (cinemaMusicBadge) {
            cinemaMusicBadge.textContent = isPlaying
                ? '🎵 Đang phát nhạc cuộn phim (đã tắt nhạc nền)'
                : '🔇 Nhạc cuộn phim đang tạm dừng';
        }
        if (cinemaMusicToggleBtn) {
            cinemaMusicToggleBtn.textContent = isPlaying ? '🔊 Nhạc phim: Bật' : '🔇 Nhạc phim: Tắt';
        }
    }

    function startCinemaSoundtrack() {
        if (isMusicPlaying) {
            musicPausedByCinema = true;
            stopMusicBox();
        }
        if (!cinemaMusicAudio) return;
        cinemaMusicAudio.currentTime = 0;
        const p = cinemaMusicAudio.play();
        if (p !== undefined) {
            p.then(() => updateCinemaMusicUI(true))
                .catch(() => updateCinemaMusicUI(false));
        } else {
            updateCinemaMusicUI(true);
        }
    }

    function stopCinemaSoundtrack(restoreBg = true) {
        if (cinemaMusicAudio) {
            cinemaMusicAudio.pause();
            cinemaMusicAudio.currentTime = 0;
        }
        updateCinemaMusicUI(false);
        if (restoreBg && musicPausedByCinema) {
            musicPausedByCinema = false;
            startMusicBox();
        }
    }

    function closeFilmReelModal() {
        filmReelModal.classList.remove('active');
        stopCinemaAutoPlay();
        stopCinemaSoundtrack(true);
    }

    function buildCinemaChapterTabs() {
        renderChapterTabs(cinemaChapterTabs, cinemaActiveChapter, (chapterId) => {
            cinemaActiveChapter = chapterId;
            cinemaFilteredList = getMemoriesByChapter(chapterId);
            buildCinemaChapterTabs();
            buildCinemaFilmStrip();
            showCinemaSlide(0);
        });
    }

    function buildCinemaFilmStrip() {
        filmStripTrack.innerHTML = '';
        const frag = document.createDocumentFragment();
        cinemaFilteredList.forEach((item, idx) => {
            const cell = document.createElement('div');
            cell.className = 'filmCell' + (idx === 0 ? ' active' : '');
            cell.innerHTML = `<img src="${item.img}" alt="Frame ${idx + 1}" loading="lazy" style="object-position: ${getFocusPosition(item)};"><span>#${idx + 1}</span>`;
            cell.addEventListener('click', (e) => {
                e.stopPropagation();
                playChime(659.25, 0.08, 0.5);
                showCinemaSlide(idx);
            });
            frag.appendChild(cell);
        });
        filmStripTrack.appendChild(frag);
    }

    function showCinemaSlide(idx) {
        if (!cinemaFilteredList.length) return;
        currentCinemaIdx = (idx + cinemaFilteredList.length) % cinemaFilteredList.length;
        const item = cinemaFilteredList[currentCinemaIdx];
        cinemaMainImg.classList.remove('fade-slide', 'ken-burns');
        void cinemaMainImg.offsetWidth;
        cinemaMainImg.src = item.img;
        if (cinemaBackdropImg) cinemaBackdropImg.src = item.img;
        cinemaMainImg.classList.add('ken-burns');
        cinemaSubTitle.textContent = item.title;
        cinemaSubStory.textContent = item.story;
        cinemaFrameCounter.textContent = `Cảnh ${currentCinemaIdx + 1} / ${cinemaFilteredList.length}`;

        const cells = filmStripTrack.querySelectorAll('.filmCell');
        cells.forEach((c, i) => c.classList.toggle('active', i === currentCinemaIdx));
        if (cells[currentCinemaIdx]) {
            cells[currentCinemaIdx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
    }

    function startCinemaAutoPlay() {
        stopCinemaAutoPlay();
        cinemaAutoPlayBtn.textContent = '⏸ Đang tự chiếu';
        cinemaInterval = setInterval(() => {
            if (!document.hidden) showCinemaSlide(currentCinemaIdx + 1);
        }, 3800);
    }

    function stopCinemaAutoPlay() {
        if (cinemaInterval) {
            clearInterval(cinemaInterval);
            cinemaInterval = null;
        }
        cinemaAutoPlayBtn.textContent = '▶ Tự động chiếu';
    }

    document.getElementById('openFilmReelBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        if (!cinemaInitialized) {
            cinemaInitialized = true;
            buildCinemaChapterTabs();
            buildCinemaFilmStrip();
        }
        filmReelModal.classList.add('active');
        showCinemaSlide(currentCinemaIdx);
        startCinemaAutoPlay();
        startCinemaSoundtrack();
    });

    document.getElementById('closeFilmReelBtn').addEventListener('click', closeFilmReelModal);

    if (cinemaMusicToggleBtn) {
        cinemaMusicToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!cinemaMusicAudio) return;
            if (cinemaMusicAudio.paused) {
                if (isMusicPlaying) {
                    musicPausedByCinema = true;
                    stopMusicBox();
                }
                const p = cinemaMusicAudio.play();
                if (p !== undefined) {
                    p.then(() => updateCinemaMusicUI(true)).catch(() => updateCinemaMusicUI(false));
                } else {
                    updateCinemaMusicUI(true);
                }
            } else {
                cinemaMusicAudio.pause();
                updateCinemaMusicUI(false);
            }
        });
    }

    document.getElementById('cinemaPrevBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        playChime(587.33, 0.08, 0.5);
        showCinemaSlide(currentCinemaIdx - 1);
    });

    document.getElementById('cinemaNextBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        playChime(783.99, 0.08, 0.5);
        showCinemaSlide(currentCinemaIdx + 1);
    });

    cinemaAutoPlayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (cinemaInterval) stopCinemaAutoPlay();
        else startCinemaAutoPlay();
    });

    // =========================================================
    // 11. Photobooth Hàn Quốc 2 Năm (Canvas Generator & Tải HD)
    // =========================================================
    const photoboothModal = document.getElementById('photoboothModal');
    const pbCanvas = document.getElementById('photoboothCanvas');
    const pbCtx = pbCanvas.getContext('2d');
    const pbThumbSelector = document.getElementById('pbThumbSelector');

    const pbThemes = {
        pink: { bgStart: '#ffeef5', bgEnd: '#ffc2db', border: '#ea4c89', titleColor: '#c2185b', subColor: '#880e4f', badgeBg: '#ea4c89', badgeText: '#ffffff' },
        dark: { bgStart: '#231c28', bgEnd: '#120e16', border: '#ff80ab', titleColor: '#ff9ec4', subColor: '#f8bbd0', badgeBg: '#ff4d79', badgeText: '#ffffff' },
        cream: { bgStart: '#fffdf9', bgEnd: '#f7ebe1', border: '#c48b71', titleColor: '#8d493a', subColor: '#6d4c41', badgeBg: '#b76e79', badgeText: '#ffffff' },
        night: { bgStart: '#2c1648', bgEnd: '#120722', border: '#ffd54f', titleColor: '#ffd54f', subColor: '#e1bee7', badgeBg: '#ff80ab', badgeText: '#1a0b2e' }
    };

    let pbSelectedIndices = [0, 1, 5, 19];
    let pbCurrentLayout = 'grid';
    let pbCurrentTheme = 'pink';
    const pbLoadedImages = {};

    function loadSelectedPhotoboothImages(callback) {
        const uniqueIndices = [...new Set(pbSelectedIndices)];
        let pending = 0;
        uniqueIndices.forEach((idx) => {
            const mem = coupleMemories[idx];
            if (!mem) return;
            if (pbLoadedImages[idx] && pbLoadedImages[idx].complete && pbLoadedImages[idx].naturalWidth > 0) return;
            pending++;
            const img = new Image();
            img.onload = () => {
                pending--;
                if (pending <= 0 && callback) callback();
            };
            img.onerror = () => {
                pending--;
                if (pending <= 0 && callback) callback();
            };
            img.src = mem.img;
            pbLoadedImages[idx] = img;
        });
        if (pending === 0 && callback) callback();
    }

    function renderPbThumbSelector() {
        pbThumbSelector.innerHTML = '';
        const frag = document.createDocumentFragment();
        coupleMemories.forEach((item, idx) => {
            const orderIdx = pbSelectedIndices.indexOf(idx);
            const thumb = document.createElement('div');
            thumb.className = 'pbThumbItem' + (orderIdx !== -1 ? ' selected' : '');
            thumb.innerHTML = `
                <img src="${item.img}" alt="Ảnh ${idx + 1}" loading="lazy" style="object-position: ${getFocusPosition(item)};">
                ${orderIdx !== -1 ? `<span class="pbThumbOrder">${orderIdx + 1}</span>` : ''}
            `;
            thumb.addEventListener('click', (e) => {
                e.stopPropagation();
                playChime(659.25, 0.06, 0.4);
                const existingPos = pbSelectedIndices.indexOf(idx);
                if (existingPos !== -1) {
                    if (pbSelectedIndices.length > 1) pbSelectedIndices.splice(existingPos, 1);
                } else {
                    if (pbSelectedIndices.length >= 4) pbSelectedIndices.shift();
                    pbSelectedIndices.push(idx);
                }
                renderPbThumbSelector();
                loadSelectedPhotoboothImages(drawPhotoboothCanvas);
            });
            frag.appendChild(thumb);
        });
        pbThumbSelector.appendChild(frag);
    }

    function drawRoundedImageCover(ctx, img, x, y, w, h, radius, focusX = 0.5, focusY = 0.35) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, radius);
        ctx.clip();

        if (img && img.complete && img.naturalWidth > 0) {
            const imgRatio = img.naturalWidth / img.naturalHeight;
            const slotRatio = w / h;
            let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;

            if (imgRatio > slotRatio) {
                sw = img.naturalHeight * slotRatio;
                sx = Math.max(0, Math.min(img.naturalWidth - sw, (img.naturalWidth - sw) * focusX));
            } else {
                sh = img.naturalWidth / slotRatio;
                sy = Math.max(0, Math.min(img.naturalHeight - sh, (img.naturalHeight - sh) * focusY));
            }
            ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
        } else {
            ctx.fillStyle = '#ffdde8';
            ctx.fillRect(x, y, w, h);
        }
        ctx.restore();
    }

    function drawPhotoboothCanvas() {
        const theme = pbThemes[pbCurrentTheme] || pbThemes.pink;
        const slots = [0, 1, 2, 3].map((i) => pbSelectedIndices[i % pbSelectedIndices.length]);

        pbCanvas.width = pbCurrentLayout === 'grid' ? 900 : 560;
        pbCanvas.height = pbCurrentLayout === 'grid' ? 1380 : 1580;

        const W = pbCanvas.width;
        const H = pbCanvas.height;
        pbCanvas.style.aspectRatio = `${W} / ${H}`;

        const grad = pbCtx.createLinearGradient(0, 0, W, H);
        grad.addColorStop(0, theme.bgStart);
        grad.addColorStop(1, theme.bgEnd);
        pbCtx.fillStyle = grad;
        pbCtx.fillRect(0, 0, W, H);

        pbCtx.strokeStyle = theme.border;
        pbCtx.lineWidth = 6;
        pbCtx.beginPath();
        pbCtx.roundRect(18, 18, W - 36, H - 36, 28);
        pbCtx.stroke();

        pbCtx.fillStyle = theme.badgeBg;
        pbCtx.beginPath();
        pbCtx.roundRect(W / 2 - 150, 42, 300, 38, 19);
        pbCtx.fill();

        pbCtx.fillStyle = theme.badgeText;
        pbCtx.font = 'bold 18px Roboto, sans-serif';
        pbCtx.textAlign = 'center';
        pbCtx.fillText('✨ HAPPY 2 YEARS OF LOVE ✨', W / 2, 67, 280);

        pbCtx.fillStyle = theme.titleColor;
        pbCtx.font = 'bold 46px "Dancing Script", cursive, sans-serif';
        pbCtx.fillText('Anh 💗 Em', W / 2, 128, W - 80);

        if (pbCurrentLayout === 'grid') {
            const padX = 52;
            const gap = 24;
            const cellW = (W - padX * 2 - gap) / 2;
            const cellH = 510;
            const startY = 158;

            slots.forEach((imgIdx, slotPos) => {
                const col = slotPos % 2;
                const row = Math.floor(slotPos / 2);
                const x = padX + col * (cellW + gap);
                const y = startY + row * (cellH + gap);
                const mem = coupleMemories[imgIdx] || {};

                pbCtx.fillStyle = '#ffffff';
                pbCtx.beginPath();
                pbCtx.roundRect(x - 6, y - 6, cellW + 12, cellH + 12, 20);
                pbCtx.fill();

                drawRoundedImageCover(pbCtx, pbLoadedImages[imgIdx], x, y, cellW, cellH, 16, mem.focusX, mem.focusY);
            });

            const footerY = startY + cellH * 2 + gap + 66;
            pbCtx.fillStyle = theme.titleColor;
            pbCtx.font = 'bold 38px "Dancing Script", cursive, sans-serif';
            pbCtx.fillText('Kỷ Niệm 2 Năm Quen Nhau (11/12/2026)', W / 2, footerY, W - 80);

            pbCtx.fillStyle = theme.subColor;
            pbCtx.font = '500 22px Roboto, sans-serif';
            pbCtx.fillText('11/12/2024 – 11/12/2026 • 730 Ngày Bên Nhau 💍💖', W / 2, footerY + 42, W - 80);
        } else {
            const padX = 48;
            const gap = 20;
            const cellW = W - padX * 2;
            const cellH = 310;
            const startY = 156;

            slots.forEach((imgIdx, slotPos) => {
                const x = padX;
                const y = startY + slotPos * (cellH + gap);
                const mem = coupleMemories[imgIdx] || {};

                pbCtx.fillStyle = '#ffffff';
                pbCtx.beginPath();
                pbCtx.roundRect(x - 5, y - 5, cellW + 10, cellH + 10, 16);
                pbCtx.fill();

                drawRoundedImageCover(pbCtx, pbLoadedImages[imgIdx], x, y, cellW, cellH, 12, mem.focusX, mem.focusY);
            });

            const footerY = startY + cellH * 4 + gap * 3 + 50;
            pbCtx.fillStyle = theme.titleColor;
            pbCtx.font = 'bold 34px "Dancing Script", cursive, sans-serif';
            pbCtx.fillText('11.12.2026 — 2 Years 💖', W / 2, footerY, W - 72);

            pbCtx.fillStyle = theme.subColor;
            pbCtx.font = '500 18px Roboto, sans-serif';
            pbCtx.fillText('Mãi nắm chặt tay nhau em nhé! 💍', W / 2, footerY + 34, W - 72);
        }
    }

    document.getElementById('openPhotoboothBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        playSweetChord();
        photoboothModal.classList.add('active');
        renderPbThumbSelector();
        loadSelectedPhotoboothImages(drawPhotoboothCanvas);
    });

    document.getElementById('closePhotoboothBtn').addEventListener('click', () => {
        photoboothModal.classList.remove('active');
    });

    document.querySelectorAll('.pbLayoutBtn').forEach((btn) => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            playChime(659.25, 0.08, 0.5);
            document.querySelectorAll('.pbLayoutBtn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            pbCurrentLayout = btn.dataset.layout;
            drawPhotoboothCanvas();
        });
    });

    document.querySelectorAll('.pbSwatch').forEach((sw) => {
        sw.addEventListener('click', (e) => {
            e.stopPropagation();
            playChime(783.99, 0.08, 0.5);
            document.querySelectorAll('.pbSwatch').forEach((s) => s.classList.remove('active'));
            sw.classList.add('active');
            pbCurrentTheme = sw.dataset.theme;
            drawPhotoboothCanvas();
        });
    });

    document.getElementById('pbShufflePhotosBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        playChime(659.25, 0.08, 0.5);
        const allIdx = coupleMemories.map((_, i) => i).sort(() => Math.random() - 0.5);
        pbSelectedIndices = allIdx.slice(0, 4);
        renderPbThumbSelector();
        loadSelectedPhotoboothImages(drawPhotoboothCanvas);
    });

    document.getElementById('pbDownloadBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        playSweetChord();
        launchFireworks(e.clientX, e.clientY, 30);
        try {
            const link = document.createElement('a');
            link.download = `Photobooth-2-Nam-Anh-va-Em-${pbCurrentLayout}.png`;
            link.href = pbCanvas.toDataURL('image/png');
            link.click();
        } catch (err) {
            alert('Để tải ảnh Photobooth HD, hãy mở trang qua localhost hoặc GitHub Pages nhé!');
        }
    });

    // =========================================================
    // 13. Album Kỷ Niệm 36 Ảnh Chia Theo Chương
    // =========================================================
    const albumModal = document.getElementById('albumModal');
    const albumChapterTabs = document.getElementById('albumChapterTabs');
    const albumGrid = document.getElementById('albumGrid');
    const albumCountLabel = document.getElementById('albumCountLabel');
    let albumActiveChapter = 'all';
    let albumInitialized = false;

    function getAlbumFilteredList() {
        return getMemoriesByChapter(albumActiveChapter);
    }

    function renderAlbumModal() {
        renderChapterTabs(albumChapterTabs, albumActiveChapter, (chapterId) => {
            albumActiveChapter = chapterId;
            renderAlbumModal();
        });

        const list = getAlbumFilteredList();
        albumCountLabel.textContent = `${getChapterLabel(albumActiveChapter)} • ${list.length} khoảnh khắc`;
        albumGrid.innerHTML = '';

        const frag = document.createDocumentFragment();
        list.forEach((item, idx) => {
            const card = document.createElement('div');
            card.className = 'albumCard';
            card.innerHTML = `
                <div class="albumCardThumb">
                    <img src="${item.img}" alt="${item.title}" loading="lazy" style="object-position: ${getFocusPosition(item)};">
                    <span class="albumCardNum">#${idx + 1}</span>
                </div>
                <div class="albumCardCaption">${item.title}</div>
            `;
            card.addEventListener('click', (e) => {
                e.stopPropagation();
                playChime(783.99, 0.08, 0.6);
                openLightboxAt(list, idx);
            });
            frag.appendChild(card);
        });
        albumGrid.appendChild(frag);
    }

    document.getElementById('openAlbumBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        playSweetChord();
        albumModal.classList.add('active');
        if (!albumInitialized) {
            albumInitialized = true;
            renderAlbumModal();
        }
    });

    document.getElementById('closeAlbumBtn').addEventListener('click', () => {
        albumModal.classList.remove('active');
    });

    document.getElementById('albumRandomBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        playSweetChord();
        const list = getAlbumFilteredList();
        const randIdx = Math.floor(Math.random() * list.length);
        launchFireworks(e.clientX, e.clientY, 22);
        openLightboxAt(list, randIdx);
    });

    document.getElementById('albumToMosaicBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        albumModal.classList.remove('active');
        openHeartMosaicModal();
    });

    // =========================================================
    // 14. Trái Tim Ghép Từ 36 Bức Ảnh (Ma trận 9x7 = 36 ảnh + 1 lõi)
    // =========================================================
    const heartMosaicModal = document.getElementById('heartMosaicModal');
    const heartMosaicGrid = document.getElementById('heartMosaicGrid');
    const mosaicPreviewTitle = document.getElementById('mosaicPreviewTitle');
    const mosaicPreviewHint = document.getElementById('mosaicPreviewHint');
    const mosaicBeatToggleBtn = document.getElementById('mosaicBeatToggleBtn');

    const HEART_MATRIX = [
        [0, 1, 1, 0, 0, 0, 1, 1, 0],
        [1, 1, 1, 1, 0, 1, 1, 1, 1],
        [1, 1, 1, 1, 2, 1, 1, 1, 1],
        [0, 1, 1, 1, 1, 1, 1, 1, 0],
        [0, 0, 1, 1, 1, 1, 1, 0, 0],
        [0, 0, 0, 1, 1, 1, 0, 0, 0],
        [0, 0, 0, 0, 1, 0, 0, 0, 0]
    ];

    let mosaicOrder = coupleMemories.map((_, i) => i);
    let mosaicInitialized = false;
    let isMosaicBeating = true;

    function renderHeartMosaic() {
        heartMosaicGrid.innerHTML = '';
        const frag = document.createDocumentFragment();
        let photoCursor = 0;

        HEART_MATRIX.forEach((row) => {
            row.forEach((cellType) => {
                if (cellType === 0) {
                    const empty = document.createElement('div');
                    empty.className = 'mosaicEmpty';
                    frag.appendChild(empty);
                } else if (cellType === 2) {
                    const core = document.createElement('div');
                    core.className = 'mosaicCenterTile';
                    core.title = 'Bấm để bắn pháo hoa & xáo trộn trái tim!';
                    core.innerHTML = '<span>💖</span>2 Năm';
                    core.addEventListener('click', (e) => {
                        e.stopPropagation();
                        playSweetChord();
                        launchFireworks(e.clientX, e.clientY, 34);
                        mosaicOrder = [...mosaicOrder].sort(() => Math.random() - 0.5);
                        renderHeartMosaic();
                        mosaicPreviewTitle.textContent = '💖 Trái tim 36 mảnh ghép kỷ niệm của Anh & Em!';
                        mosaicPreviewHint.textContent = '11/12/2024 – 11/12/2026 • Đã xáo trộn vị trí 36 bức ảnh!';
                    });
                    frag.appendChild(core);
                } else {
                    const memIdx = mosaicOrder[photoCursor % mosaicOrder.length];
                    const item = coupleMemories[memIdx];
                    photoCursor++;

                    const tile = document.createElement('div');
                    tile.className = 'mosaicTile';
                    tile.innerHTML = `<img src="${item.img}" alt="${item.title}" loading="lazy" style="object-position: ${getFocusPosition(item)};">`;

                    const previewItem = () => {
                        mosaicPreviewTitle.textContent = item.title;
                        mosaicPreviewHint.textContent = `${getChapterLabel(item.chapter)} — ${item.story}`;
                    };

                    tile.addEventListener('mouseenter', previewItem);
                    tile.addEventListener('click', (e) => {
                        e.stopPropagation();
                        previewItem();
                        playChime(783.99, 0.08, 0.6);
                        openLightboxAt(coupleMemories, memIdx);
                    });
                    frag.appendChild(tile);
                }
            });
        });

        heartMosaicGrid.appendChild(frag);
    }

    function openHeartMosaicModal() {
        playSweetChord();
        heartMosaicModal.classList.add('active');
        if (!mosaicInitialized) {
            mosaicInitialized = true;
            renderHeartMosaic();
        }
    }

    document.getElementById('openHeartMosaicBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        openHeartMosaicModal();
    });

    document.getElementById('closeHeartMosaicBtn').addEventListener('click', () => {
        heartMosaicModal.classList.remove('active');
    });

    document.getElementById('mosaicShuffleBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        playChime(659.25, 0.08, 0.6);
        mosaicOrder = [...mosaicOrder].sort(() => Math.random() - 0.5);
        renderHeartMosaic();
        launchFireworks(e.clientX, e.clientY, 22);
    });

    mosaicBeatToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        playChime(783.99, 0.07, 0.5);
        isMosaicBeating = !isMosaicBeating;
        heartMosaicGrid.classList.toggle('heartbeat-on', isMosaicBeating);
        mosaicBeatToggleBtn.textContent = isMosaicBeating ? '💓 Tim đập: Bật' : '🤍 Tim đập: Tắt';
    });

    document.getElementById('mosaicToAlbumBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        heartMosaicModal.classList.remove('active');
        albumModal.classList.add('active');
        if (!albumInitialized) {
            albumInitialized = true;
            renderAlbumModal();
        }
    });

    // =========================================================
    // 15. Rạp Chiếu Video Kỷ Niệm (11 Clips & Tự Tạm Dừng Nhạc)
    // =========================================================
    const videoCinemaModal = document.getElementById('videoCinemaModal');
    const cinemaVideoPlayer = document.getElementById('cinemaVideoPlayer');
    const videoFrameCounter = document.getElementById('videoFrameCounter');
    const videoAudioHint = document.getElementById('videoAudioHint');
    const videoSubTitle = document.getElementById('videoSubTitle');
    const videoSubCaption = document.getElementById('videoSubCaption');
    const videoPlaylistTrack = document.getElementById('videoPlaylistTrack');
    const videoAutoNextBtn = document.getElementById('videoAutoNextBtn');
    const videoErrorBox = document.getElementById('videoErrorBox');
    const videoDirectLink = document.getElementById('videoDirectLink');

    let currentVideoIdx = 0;
    let videoAutoNext = true;
    let videoPlaylistBuilt = false;
    let musicPausedByVideo = false;

    function pauseBgMusicForVideo() {
        if (isMusicPlaying) {
            musicPausedByVideo = true;
            stopMusicBox();
            videoAudioHint.textContent = '🔇 Đã tạm dừng nhạc nền';
        }
    }

    function restoreBgMusicAfterVideo() {
        if (musicPausedByVideo) {
            musicPausedByVideo = false;
            startMusicBox();
        }
    }

    function buildVideoPlaylist() {
        videoPlaylistTrack.innerHTML = '';
        const frag = document.createDocumentFragment();
        coupleVideos.forEach((vid, idx) => {
            const card = document.createElement('div');
            card.className = 'videoThumbCard' + (idx === currentVideoIdx ? ' active' : '');
            card.innerHTML = `
                <img src="${vid.poster}" alt="${vid.title}" loading="lazy" style="object-position: ${getFocusByImgSrc(vid.poster)};">
                <div class="videoThumbPlayIcon"><i class="fa-solid fa-circle-play"></i></div>
                <span class="videoThumbNum">Clip ${idx + 1}</span>
            `;
            card.addEventListener('click', (e) => {
                e.stopPropagation();
                loadAndPlayVideo(idx, true);
            });
            frag.appendChild(card);
        });
        videoPlaylistTrack.appendChild(frag);
    }

    function loadAndPlayVideo(idx, shouldPlay = true) {
        if (!coupleVideos.length) return;
        currentVideoIdx = (idx + coupleVideos.length) % coupleVideos.length;
        const vid = coupleVideos[currentVideoIdx];

        videoErrorBox.style.display = 'none';
        videoDirectLink.href = vid.src;
        cinemaVideoPlayer.poster = vid.poster;
        cinemaVideoPlayer.src = vid.src;
        cinemaVideoPlayer.load();

        videoFrameCounter.textContent = `Clip ${currentVideoIdx + 1} / ${coupleVideos.length}`;
        videoSubTitle.textContent = vid.title;
        videoSubCaption.textContent = vid.caption;

        const cards = videoPlaylistTrack.querySelectorAll('.videoThumbCard');
        cards.forEach((c, i) => c.classList.toggle('active', i === currentVideoIdx));
        if (cards[currentVideoIdx]) {
            cards[currentVideoIdx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }

        if (shouldPlay) {
            pauseBgMusicForVideo();
            const p = cinemaVideoPlayer.play();
            if (p !== undefined) {
                p.catch(() => {});
            }
        }
    }

    function closeVideoCinemaModal() {
        cinemaVideoPlayer.pause();
        videoCinemaModal.classList.remove('active');
        restoreBgMusicAfterVideo();
    }

    cinemaVideoPlayer.addEventListener('play', pauseBgMusicForVideo);
    cinemaVideoPlayer.addEventListener('ended', () => {
        if (videoAutoNext && videoCinemaModal.classList.contains('active')) {
            loadAndPlayVideo(currentVideoIdx + 1, true);
        }
    });
    cinemaVideoPlayer.addEventListener('error', () => {
        if (videoCinemaModal.classList.contains('active')) {
            videoErrorBox.style.display = 'block';
        }
    });

    document.getElementById('openVideoCinemaBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        pauseBgMusicForVideo();
        videoCinemaModal.classList.add('active');
        if (!videoPlaylistBuilt) {
            videoPlaylistBuilt = true;
            buildVideoPlaylist();
        }
        loadAndPlayVideo(currentVideoIdx, true);
    });

    document.getElementById('closeVideoCinemaBtn').addEventListener('click', closeVideoCinemaModal);

    document.getElementById('videoPrevBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        loadAndPlayVideo(currentVideoIdx - 1, true);
    });

    document.getElementById('videoNextBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        loadAndPlayVideo(currentVideoIdx + 1, true);
    });

    videoAutoNextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        videoAutoNext = !videoAutoNext;
        videoAutoNextBtn.textContent = videoAutoNext ? '🔁 Tự chuyển clip: Bật' : '⏹ Tự chuyển clip: Tắt';
    });

    // =========================================================
    // 16. Đóng Modal khi bấm nền tối & Điều hướng bàn phím thống nhất
    // =========================================================
    [polaroidLightbox, wishJarModal, filmReelModal, photoboothModal, albumModal, heartMosaicModal, videoCinemaModal].forEach((modal) => {
        modal.addEventListener('click', (e) => {
            if (e.target !== modal) return;
            if (modal === videoCinemaModal) {
                closeVideoCinemaModal();
            } else if (modal === filmReelModal) {
                closeFilmReelModal();
            } else {
                modal.classList.remove('active');
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

        if (e.key === 'Escape') {
            if (polaroidLightbox.classList.contains('active')) {
                polaroidLightbox.classList.remove('active');
            } else if (endingOverlay.classList.contains('active')) {
                closeEndingOverlay();
            } else if (wrapperLetterForm.classList.contains('active')) {
                closeLoveLetter();
            } else if (videoCinemaModal.classList.contains('active')) {
                closeVideoCinemaModal();
            } else if (filmReelModal.classList.contains('active')) {
                closeFilmReelModal();
            } else {
                [albumModal, heartMosaicModal, photoboothModal, wishJarModal].forEach((m) => m.classList.remove('active'));
            }
            return;
        }

        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            const delta = e.key === 'ArrowRight' ? 1 : -1;
            if (polaroidLightbox.classList.contains('active')) {
                lightboxIdx += delta;
                renderLightboxSlide();
            } else if (filmReelModal.classList.contains('active')) {
                showCinemaSlide(currentCinemaIdx + delta);
            } else if (videoCinemaModal.classList.contains('active')) {
                loadAndPlayVideo(currentVideoIdx + delta, true);
            }
        }
    });
})();
