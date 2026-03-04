/* ─────────────────────────────────
   TERRA Premium Travel — script.js
───────────────────────────────── */

// Initialize Lucide Icons
lucide.createIcons();

// ── Hero image Ken Burns ──
const heroBg = document.getElementById('heroBg');
if (heroBg) {
    heroBg.addEventListener('load', () => heroBg.classList.add('loaded'));
    if (heroBg.complete) heroBg.classList.add('loaded');
}

// ── Navbar scroll effect ──
const navbar = document.getElementById('navbar');
const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ── Mobile Drawer ──
const hamburger = document.getElementById('hamburger');
const drawer = document.getElementById('drawer');
const drawerClose = document.getElementById('drawerClose');
const drawerOverlay = document.getElementById('drawerOverlay');

const openDrawer = () => {
    drawer.classList.add('open');
    drawerOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
};
const closeDrawer = () => {
    drawer.classList.remove('open');
    drawerOverlay.classList.remove('show');
    document.body.style.overflow = '';
};

hamburger?.addEventListener('click', openDrawer);
drawerClose?.addEventListener('click', closeDrawer);
drawerOverlay?.addEventListener('click', closeDrawer);
document.querySelectorAll('.drawer-link').forEach(l => l.addEventListener('click', closeDrawer));

// ── Scroll Reveal ──
const revealEls = document.querySelectorAll('.reveal');
const staggerEls = document.querySelectorAll('.stagger-reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
        setTimeout(() => el.classList.add('visible'), delay);
        revealObserver.unobserve(el);
    });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

const staggerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        staggerObserver.unobserve(entry.target);
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

staggerEls.forEach(el => staggerObserver.observe(el));

// ── Stats Counter ──
function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

function animateNum(el, target, duration = 1800) {
    const start = performance.now();
    const update = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = easeOut(progress);
        const val = target % 1 !== 0
            ? (eased * target).toFixed(1)
            : Math.round(eased * target).toLocaleString();
        el.textContent = val;
        if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
}

const statNums = document.querySelectorAll('.stat-num[data-count]');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        animateNum(el, parseFloat(el.dataset.count));
        counterObserver.unobserve(el);
    });
}, { threshold: 0.5 });

statNums.forEach(el => counterObserver.observe(el));

// ── Tour Filter ──
const pills = document.querySelectorAll('.pill');
const cards = document.querySelectorAll('.dest-card');

pills.forEach(pill => {
    pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        const filter = pill.dataset.filter;
        cards.forEach(card => {
            const cats = card.dataset.cat || '';
            const show = filter === 'all' || cats.includes(filter);
            card.classList.toggle('hide', !show);
            // re-trigger stagger
            if (show) card.style.display = '';
        });
    });
});

// ── Theme Toggle ──
const themeToggle = document.getElementById('themeToggle');
let isDark = true;

themeToggle?.addEventListener('click', () => {
    isDark = !isDark;
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeToggle.innerHTML = isDark
        ? '<i data-lucide="sun"></i>'
        : '<i data-lucide="moon"></i>';
    lucide.createIcons();
});

// ── CTA Form ──
const ctaForm = document.getElementById('ctaForm');
ctaForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = ctaForm.querySelector('button[type="submit"]');
    btn.textContent = '✓ So\'rovingiz qabul qilindi!';
    btn.style.background = '#2e7d32';
    btn.style.color = '#fff';
    setTimeout(() => {
        btn.innerHTML = 'Bepul maslahat olish <i data-lucide="arrow-right"></i>';
        btn.style.background = '';
        btn.style.color = '';
        lucide.createIcons();
        ctaForm.reset();
    }, 3500);
});

// End of script.js
