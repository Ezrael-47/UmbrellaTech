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
const revealTargets = document.querySelectorAll('[data-reveal]');
const mobileLayout = window.matchMedia('(max-width: 768px)').matches;
if (mobileLayout) {
    // On compact screens keep content visible in normal document flow.
    revealTargets.forEach(el => el.classList.add('in'));
} else {
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px 40px 0px' });
    revealTargets.forEach(el => io.observe(el));
}

// ===== پخش‌کننده موسیقی: فقط با اقدام مستقیم کاربر =====
(function() {
    const audio = document.getElementById('audioPlayer');
    const btn = document.getElementById('playBtn');
    if (!audio || !btn) return;
    audio.autoplay = false;
    audio.pause();
    const icon = btn.querySelector('i');
    if (!icon) return;
    function updatePlayer() {
        const playing = !audio.paused && !audio.ended;
        icon.className = playing ? 'fas fa-pause' : 'fas fa-play';
        btn.setAttribute('aria-label', playing ? 'توقف موسیقی' : 'پخش موسیقی');
        btn.setAttribute('aria-pressed', String(playing));
        btn.title = playing ? 'توقف موسیقی' : 'پخش موسیقی';
    }
    btn.addEventListener('click', async () => {
        if (audio.paused) {
            try { await audio.play(); } catch (error) { console.warn('پخش موسیقی آغاز نشد:', error); }
        } else { audio.pause(); }
        updatePlayer();
    });
    audio.addEventListener('play', updatePlayer);
    audio.addEventListener('pause', updatePlayer);
    audio.addEventListener('ended', updatePlayer);
    audio.addEventListener('error', updatePlayer);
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

// ===== فیلتر پروژه‌ها =====
(function(){
 const buttons=[...document.querySelectorAll('.project-filters .filter-chip')];
 const cards=[...document.querySelectorAll('.projects-grid .project-card')];
 const count=document.getElementById('filterCount');
 if(!buttons.length||!cards.length)return;
 function apply(filter){let visible=0;cards.forEach(card=>{const show=filter==='all'||card.dataset.category===filter;card.hidden=!show;if(show)visible++;});buttons.forEach(b=>{const active=b.dataset.filter===filter;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});if(count)count.textContent=`نمایش ${visible.toLocaleString('fa-IR')} پروژه`; }
 buttons.forEach(b=>b.addEventListener('click',()=>apply(b.dataset.filter)));
 apply('all');
})();



// ===== مقایسه رویکردهای طراحی =====
(function(){
 const preview=document.getElementById('designPreview');
 const caption=document.getElementById('compareCaption');
 const buttons=[...document.querySelectorAll('[data-design]')];
 if(!preview||!caption||!buttons.length)return;
 const modes={minimal:{className:'minimal-preview',caption:'رویکرد مینیمال: فضای خالی بیشتر، سلسله‌مراتب روشن و تمرکز بر محتوا.',overline:'A CLEARER WAY TO WORK',title:'Less noise.',emphasis:'More focus.',copy:'یک رابط ساده و منظم برای برجسته‌کردن محتوا و اقدام اصلی.'},expressive:{className:'expressive-preview',caption:'رویکرد نمایشی: تایپوگرافی پرقدرت، کنتراست بیشتر و تأکید بصری جسورانه.',overline:'MAKE IT MEMORABLE',title:'Build bold.',emphasis:'Think bigger.',copy:'یک زبان بصری پرانرژی برای جلب توجه و ایجاد هویت متمایز.'}};
 buttons.forEach(button=>button.addEventListener('click',()=>{
  const mode=modes[button.dataset.design]; if(!mode)return;
  preview.classList.remove('minimal-preview','expressive-preview');preview.classList.add(mode.className);
  preview.querySelector('.preview-overline').textContent=mode.overline;
  preview.querySelector('.preview-body h3').innerHTML=mode.title+'<br><em>'+mode.emphasis+'</em>';
  preview.querySelector('.preview-body p').textContent=mode.copy;
  caption.textContent=mode.caption;
  buttons.forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
 }));
})();

// ===== نمونه تعاملات زنده =====
(function(){
 const counter=document.getElementById('labCounter'),count=document.getElementById('labCount');
 if(counter&&count){let value=0;counter.addEventListener('click',()=>{value++;count.textContent=value.toLocaleString('fa-IR');counter.classList.add('is-clicked');setTimeout(()=>counter.classList.remove('is-clicked'),220);});}
 const state=document.getElementById('labState'),choices=[...document.querySelectorAll('[data-lab-state]')];
 choices.forEach(button=>button.addEventListener('click',()=>{const ready=button.dataset.labState==='ready';if(state)state.textContent='وضعیت انتخاب‌شده: '+(ready?'آماده':'در بررسی');choices.forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});}));
})();
