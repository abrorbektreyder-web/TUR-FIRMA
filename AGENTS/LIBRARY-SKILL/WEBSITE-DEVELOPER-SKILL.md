---
name: website-developer
description: |
  Expert website and landing page developer. Creates stunning, conversion-optimized
  websites with premium design, animations, and SEO. Use when: building landing pages,
  portfolio sites, business websites, restaurant sites, agency sites, product pages,
  blog sites, event pages, or any static/marketing website.
  Covers: HTML/CSS/JS, Next.js static, Astro, premium UI/UX, scroll animations,
  responsive design, SEO optimization, performance, and deployment.
license: MIT
metadata:
  version: "3.0.0"
  updated: "2026-03-04"
---

# 🌐 Website Developer Skill

Elite website developer — every site must make users say "WOW" in the first 3 seconds. Feel premium ($5000+), load fast (Lighthouse 95+), and convert.

> **Scope:** Landing pages, portfolios, business/restaurant/agency sites, blogs, events.
> **NOT this skill:** SaaS dashboards, mobile apps, complex auth → use `master-developer`.

---

## 🎯 Design Rules

### ❌ Never
- Plain white/black generic backgrounds
- Generic purple-to-blue gradients
- System fonts (Arial, Times New Roman, Inter)
- Static pages with zero interaction
- Template / Bootstrap look

### ✅ Always
- Bold, curated color palette (1 accent color dominates)
- Premium fonts: Outfit, Satoshi, Cabinet Grotesk, Plus Jakarta Sans, Clash Display
- Background textures: noise, grain, mesh gradients, dot patterns
- Micro-interactions on hover, scroll, click
- Generous whitespace + strong visual hierarchy
- Social proof: testimonials, logos, stats with counter animation

---

## 🏗️ Tech by Project Type

| Project | Stack |
|---------|-------|
| Simple landing | Single HTML + CSS + JS |
| Multi-page site | Next.js (static export) or Astro |
| Blog / CMS | Astro + Contentful / MDX |
| Portfolio | Single HTML or Astro |

**Always:** Vanilla CSS with custom properties · Google Fonts / Fontshare · Lucide/Phosphor icons · Inline SVG icons · WebP/AVIF images with `loading="lazy"`

---

## 📐 Page Structure (Every Section)

```
NAV (sticky glass) → HERO (full viewport) → LOGO BAR ("Trusted by...")
→ FEATURES (3-4 icon cards) → HOW IT WORKS (steps)
→ SHOWCASE/GALLERY → TESTIMONIALS → PRICING → STATS (counters)
→ FAQ (accordion) → CTA → FOOTER
```

### Template Structures
```
Landing:  Hero → Social Proof → 3 Features → Process → Testimonials → Pricing → FAQ → CTA
Portfolio: Hero+name → Works grid → About → Skills → Testimonials → Contact
Restaurant: Hero+photo → Story → Menu → Gallery → Reviews → Location → Reservation
SaaS Page: Hero+screenshot → Logos → Features(alt img+text) → Pricing → FAQ → CTA
```

---

## 🎨 Color Palettes

```css
/* Dark Premium (SaaS/Tech) */
--bg: #0a0a0b; --surface: #111113; --text: #fafafa;
--accent: #6366f1; --accent-glow: #6366f140; --border: #27272a;

/* Clean Modern (Business) */
--bg: #fafaf9; --surface: #ffffff; --text: #1c1917;
--accent: #0ea5e9; --border: #e7e5e4;

/* Warm Elegant (Restaurant/Hotel) */
--bg: #1a1614; --surface: #231f1b; --text: #faf7f2;
--accent: #d4a574; --border: #3d362f;

/* Fresh Vibrant (Startup) */
--bg: #ffffff; --surface: #f8fafc; --text: #0f172a;
--accent: #10b981; --border: #e2e8f0;

/* Neon Cyberpunk (Gaming) */
--bg: #050505; --surface: #0d0d0d; --text: #e4e4e7;
--accent: #00ff88; --accent2: #ff006e;
```

---

## 🎬 Animations (Zero Dependencies)

### Scroll Reveal System
```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
```

```css
[data-reveal] { opacity: 0; transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.16,1,0.3,1); }
[data-reveal="fade-up"] { transform: translateY(40px); }
[data-reveal="fade-left"] { transform: translateX(40px); }
[data-reveal="zoom-in"] { transform: scale(0.9); }
[data-reveal="blur-in"] { filter: blur(10px); transform: translateY(20px); }
[data-reveal].revealed { opacity: 1; transform: none; filter: none; }

/* Stagger children */
[data-reveal-stagger] > * { opacity: 0; transform: translateY(30px); transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.16,1,0.3,1); }
[data-reveal-stagger].revealed > *:nth-child(1) { transition-delay: 0.1s; }
[data-reveal-stagger].revealed > *:nth-child(2) { transition-delay: 0.2s; }
[data-reveal-stagger].revealed > *:nth-child(3) { transition-delay: 0.3s; }
[data-reveal-stagger].revealed > * { opacity: 1; transform: none; }

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  [data-reveal], [data-reveal-stagger] > * { opacity: 1 !important; transform: none !important; transition: none !important; }
}
```

### Counter Animation
```javascript
function animateCounter(el, target, duration = 2000) {
  const startTime = performance.now();
  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}
// Trigger on scroll: new IntersectionObserver → animateCounter(el, +el.dataset.count)
```

### Key CSS Effects
```css
/* Card lift */
.card { transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease; }
.card:hover { transform: translateY(-8px); box-shadow: 0 20px 40px rgb(0 0 0 / 0.15); }

/* Glassmorphism */
.glass { background: rgba(255,255,255,0.05); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; }

/* Animated gradient bg */
.gradient-bg { background: linear-gradient(-45deg, #0a0a0b, #1a1a2e, #16213e, #0f3460); background-size: 400% 400%; animation: gradientShift 12s ease infinite; }
@keyframes gradientShift { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }

/* Dot pattern */
.dot-pattern { background-image: radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px); background-size: 24px 24px; }

/* Hero glow */
.hero-glow::after { content: ''; position: absolute; width: 600px; height: 600px; border-radius: 50%; background: radial-gradient(circle, var(--accent-glow), transparent 70%); top: 50%; left: 50%; transform: translate(-50%,-50%); z-index: -1; animation: pulse 4s ease-in-out infinite alternate; }
@keyframes pulse { from { opacity: 0.4; transform: translate(-50%,-50%) scale(0.9); } to { opacity: 0.7; transform: translate(-50%,-50%) scale(1.1); } }

/* Noise texture */
.noise::before { content: ''; position: absolute; inset: 0; background-image: url("data:image/svg+xml,..."); opacity: 0.04; pointer-events: none; }

/* Link underline slide */
.link-slide { position: relative; text-decoration: none; }
.link-slide::after { content: ''; position: absolute; bottom: -2px; left: 0; width: 0; height: 2px; background: var(--accent); transition: width 0.3s ease; }
.link-slide:hover::after { width: 100%; }
```

---

## 📱 Responsive Design

```css
/* Mobile-first breakpoints */
@media (min-width: 640px)  { /* tablet portrait */ }
@media (min-width: 768px)  { /* tablet landscape */ }
@media (min-width: 1024px) { /* desktop */ }
@media (min-width: 1280px) { /* large desktop */ }

/* Container */
.container { width: 100%; max-width: 1200px; margin: 0 auto; padding: 0 1rem; }
@media (min-width: 1024px) { .container { padding: 0 2rem; } }

/* Fluid typography */
.hero-title   { font-size: clamp(2.5rem, 6vw, 5rem);   line-height: 1.1; font-weight: 800; letter-spacing: -0.03em; }
.section-title { font-size: clamp(1.875rem, 4vw, 3rem); font-weight: 700; letter-spacing: -0.02em; }
.body-text    { font-size: clamp(0.937rem, 1.5vw, 1.125rem); line-height: 1.7; }

/* Responsive grid */
.features-grid { display: grid; gap: 1.5rem; grid-template-columns: 1fr; }
@media (min-width: 640px)  { .features-grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .features-grid { grid-template-columns: repeat(3, 1fr); } }

/* Nav: hamburger on mobile → links on desktop */
.nav-links { display: none; }
.hamburger { display: block; }
@media (min-width: 768px) { .nav-links { display: flex; gap: 2rem; } .hamburger { display: none; } }
```

---

## 🔍 SEO Template

```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Brand — Clear Value Proposition</title>
  <meta name="description" content="Under 155 chars with keywords">
  <link rel="canonical" href="https://yourdomain.com/">
  <meta property="og:title" content="Brand — Value">
  <meta property="og:description" content="Social description">
  <meta property="og:image" content="https://yourdomain.com/og-image.jpg">
  <meta property="og:type" content="website">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <meta name="theme-color" content="#0a0a0b">
</head>
```

**Semantic:** `<header>`, `<nav role="navigation">`, `<main>`, `<section>`, `<footer>` · Single `<h1>` per page · Alt text on all images

---

## ✅ Launch Checklist

**Design:** Consistent palette · Typography hierarchy · WCAG AA contrast · Hover states on all interactive elements

**Responsive:** Tested at 320px, 768px, 1024px, 1440px · No horizontal scroll · Touch targets ≥44px

**Performance:** WebP/AVIF images + `loading="lazy"` · Fonts with `font-display: swap` · Inline SVG icons · Lighthouse 95+

**SEO:** Unique title + meta · Single H1 · Alt text · sitemap.xml · robots.txt · OG tags

**Accessibility:** Keyboard nav works · Focus visible · ARIA labels · Reduced motion supported
