document.getElementById('year').textContent = new Date().getFullYear();

// ===== ترمینال =====
const term = document.getElementById('terminal');
if (term) {
    const lines = [
        { text: '&gt; booting umbrella_core.sys ...', ok: false },
        { text: '&gt; developer: Armin', ok: true },
        { text: '&gt; skills: frontend, data, algo, ui/ux, devops, consulting', ok: true },
        { text: '&gt; status: <span class="cursor"></span>', ok: true }
    ];
    lines.forEach((l, i) => {
        const div = document.createElement('div');
        div.className = 'line' + (l.ok ? ' ok' : '');
        div.style.animationDelay = (i * 0.55) + 's';
        div.innerHTML = l.text;
        term.appendChild(div);
    });
}

// ===== منوی واکنش‌گرا =====
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

if (menuBtn && nav) {
    const closeMenu = () => {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'باز کردن منو');
    };

    const openMenu = () => {
        nav.classList.add('open');
        menuBtn.setAttribute('aria-expanded', 'true');
        menuBtn.setAttribute('aria-label', 'بستن منو');
    };

    menuBtn.addEventListener('click', () => {
        nav.classList.contains('open') ? closeMenu() : openMenu();
    });

    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', event => {
        if (nav.classList.contains('open') &&
            !nav.contains(event.target) &&
            !menuBtn.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && nav.classList.contains('open')) {
            closeMenu();
            menuBtn.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 940) closeMenu();
    });
}

// ===== افکت محو =====
const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.15 });
document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));

// ===== پخش‌کننده موسیقی =====
(function() {
    const audio = document.getElementById('audioPlayer');
    const btn = document.getElementById('playBtn');
    if (!audio || !btn) return;

    const icon = btn.querySelector('i');
    if (!icon) return;

    function updatePlayer() {
        const playing = !audio.paused && !audio.ended;
        icon.className = playing ? 'fas fa-pause' : 'fas fa-play';
        btn.setAttribute('aria-label', playing ? 'توقف موسیقی' : 'پخش موسیقی');
        btn.setAttribute('aria-pressed', String(playing));
        btn.title = playing ? 'توقف موسیقی' : 'پخش موسیقی';
    }

    async function tryPlay() {
        try {
            await audio.play();
            updatePlayer();
            return true;
        } catch (error) {
            updatePlayer();
            return false;
        }
    }

    // تلاش برای پخش خودکار؛ ممکن است مرورگر به‌دلیل سیاست autoplay آن را مسدود کند.
    tryPlay();

    // اگر autoplay مسدود شد، اولین تعامل واقعی کاربر پخش را آغاز می‌کند.
    const resumeOnInteraction = async () => {
        if (audio.paused) {
            const started = await tryPlay();
            if (started) removeResumeListeners();
        } else {
            removeResumeListeners();
        }
    };

    const removeResumeListeners = () => {
        document.removeEventListener('pointerdown', resumeOnInteraction, true);
        document.removeEventListener('keydown', resumeOnInteraction, true);
        document.removeEventListener('touchstart', resumeOnInteraction, true);
    };

    document.addEventListener('pointerdown', resumeOnInteraction, true);
    document.addEventListener('keydown', resumeOnInteraction, true);
    document.addEventListener('touchstart', resumeOnInteraction, true);

    btn.addEventListener('click', async () => {
        if (audio.paused) {
            await tryPlay();
        } else {
            audio.pause();
        }
    });

    audio.addEventListener('play', updatePlayer);
    audio.addEventListener('pause', updatePlayer);
    audio.addEventListener('ended', updatePlayer);
    audio.addEventListener('error', () => {
        console.warn('فایل music.mp3 بارگذاری نشد؛ مسیر و نام فایل را بررسی کنید.');
        updatePlayer();
    });

    updatePlayer();
})();

// ===== باران ماتریکسی =====
const canvas = document.getElementById('matrixRain');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d');
    let w, h, cols, drops;
    const fontSize = 15;

    function setup() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
        cols = Math.floor(w / fontSize);
        drops = new Array(cols).fill(0).map(() => Math.random() * -100);
    }
    setup();
    window.addEventListener('resize', setup);

    function draw() {
        ctx.fillStyle = 'rgba(35,31,32,0.14)';
        ctx.fillRect(0, 0, w, h);
        ctx.font = fontSize + 'px "Chakra Petch", monospace';
        for (let i = 0; i < cols; i++) {
            const char = Math.random() > 0.5 ? '1' : '0';
            const x = i * fontSize;
            const y = drops[i] * fontSize;
            const leading = Math.random() > 0.93;
            ctx.fillStyle = leading ? 'rgba(226,226,226,0.9)' : 'rgba(196,196,196,0.45)';
            ctx.fillText(char, x, y);
            if (y > h && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
        requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
}