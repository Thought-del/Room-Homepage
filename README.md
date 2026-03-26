# 🪑 Room Homepage — Furniture Store Landing Page

![Preview](design/preview.jpg)

A responsive landing page for a furniture store featuring a full-screen slider, mobile menu, and comprehensive accessibility.  
This project demonstrates **modern frontend development practices**: modular SCSS, clean JavaScript, performance optimization, accessibility, and SEO.

[🔗 Live Demo](https://thought-del.github.io/Room-Homepage/) | [📄 Frontend Mentor Challenge](https://www.frontendmentor.io/challenges/room-homepage-BtdBY_ENq)

---

## ✨ Features

- ✅ **Responsive design** — mobile-first approach with desktop layout
- ✅ **Full-screen slider** — smooth `transform` transitions, keyboard and button controls
- ✅ **Mobile menu** — slide-in animation, scroll lock, close on outside click and Escape
- ✅ **Dark theme** — automatic via `prefers-color-scheme` with CSS variables
- ✅ **Accessibility (WCAG 2.1 AA)** — `sr-only`, `aria-label`, `aria-current`, `aria-live`, `aria-atomic`, `:focus-visible`
- ✅ **Performance** — `preload` with media queries, `loading="lazy"`, `decoding="async"`, `width/height` attributes, `will-change` on animated elements
- ✅ **SEO optimization** — canonical tags, Open Graph meta, `rel="me"`, structured meta tags
- ✅ **Modern stack** — SASS (SCSS), ES6 modules, data attributes for JavaScript
- ✅ **Inline SVG** — icons change color via `currentColor`, no extra HTTP requests
- ✅ **User experience** — `prefers-reduced-motion` for disabling animations

---

## 🛠 Technologies

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic markup, ARIA |
| **SCSS (SASS)** | Modular architecture, mixins, variables, `@use`/`@forward` |
| **JavaScript (ES6)** | Modules, slider, mobile menu, keyboard navigation |
| **Google Fonts** | League Spartan (500, 600, 700) |

---

## 🧩 Project Structure

```
room-homepage/
├── index.html
├── design/
│   └── preview.jpg
├── css/
│   ├── scss/
│   │   ├── abstracts/
│   │   │   ├── _variables.scss
│   │   │   ├── _mixins.scss
│   │   │   └── _index.scss
│   │   ├── base/
│   │   │   ├── _reset.scss
│   │   │   ├── _utilities.scss
│   │   │   └── _index.scss
│   │   ├── components/
│   │   │   ├── _slider.scss
│   │   │   ├── _menu.scss
│   │   │   ├── _slider-controls.scss
│   │   │   └── _index.scss
│   │   ├── layouts/
│   │   │   ├── _header.scss
│   │   │   ├── _main.scss
│   │   │   └── _index.scss
│   │   ├── themes/
│   │   │   ├── _dark.scss
│   │   │   └── _index.scss
│   │   ├── main.css
│   │   ├── main.css.map
│   │   └── main.scss
│   ├── main.css
│   └── main.css.map
├── js/
│   ├── main.js
│   ├── constants.js
│   ├── menu.js
│   └── slider.js
├── images/
│   ├── desktop/
│   ├── mobile/
│   └── icons/
└── README.md
```

---

## 🧠 Key Technical Solutions

### Slider
```javascript
// Transform-based slider without hidden slides
function updateTransform() {
    const offset = -currentIndex * 100;
    slidesWrapper.style.transform = `translateX(${offset}%)`;
}
```

### Mobile Menu
```javascript
// Animation using transform + requestAnimationFrame
function openMenu() {
    menu.hidden = false;
    requestAnimationFrame(() => {
        menu.style.transform = "translateY(0)";
    });
}
```

### Dark Theme
```scss
// Automatic via prefers-color-scheme
@media (prefers-color-scheme: dark) {
    :root {
        --bg-body: #0a0a0a;
        --text-primary: #ffffff;
        // ...
    }
}
```

### Accessibility
```html
<!-- Announce slide changes to screen readers -->
<div class="slider" aria-live="polite" aria-atomic="true">
```

### Performance
```html
<!-- Preload only the images needed for the current viewport -->
<link rel="preload" as="image" href="images/desktop-image-hero-1.jpg" media="(min-width: 64em)" fetchpriority="high">
<link rel="preload" as="image" href="images/mobile-image-hero-1.jpg" media="(max-width: 63.999em)">
```

---

## 📱 Responsive Design

| Device | Width | Layout |
|--------|-------|--------|
| Mobile | < 64em | Vertical slider, mobile hamburger menu |
| Desktop | ≥ 64em | Slider with image and text side by side, desktop navigation |

---

## ⌨️ Keyboard Navigation

| Key | Action |
|-----|--------|
| `→` | Next slide |
| `←` | Previous slide |
| `Escape` | Close mobile menu |
| `Tab` | Navigate through interactive elements |

---

## 🎨 SCSS Architecture

### Mixins
```scss
@mixin smoothTransition($properties: all, $duration: 0.3s, $easing: ease)
@mixin layoutFlexBase
@mixin desktopBreakpoint
@mixin font
```

### Variables
```scss
$color-black: hsl(0, 0%, 0%);
$color-white: hsl(0, 100%, 100%);
$color-text-grey: hsl(0, 0%, 63%);
$space-5: 1.5rem;
$font-weight-semibold: 600;
```

### Dark Theme (CSS Variables)
```css
:root {
    --bg-body: #ffffff;
    --text-primary: #000000;
}

@media (prefers-color-scheme: dark) {
    :root {
        --bg-body: #0a0a0a;
        --text-primary: #ffffff;
    }
}
```

### `prefers-reduced-motion`
```scss
@mixin reducedMotion {
    @media (prefers-reduced-motion: reduce) {
        transition: none;
        animation: none;
    }
}
```

---

## 🧪 Testing

- [x] Chrome, Firefox, Safari
- [x] Mobile devices (Android, iOS)
- [x] Keyboard navigation
- [x] Screen readers (NVDA, VoiceOver)
- [x] Various screen resolutions
- [x] Light and dark themes
- [x] Performance (Lighthouse 95+)

---

## 💬 Contact

- GitHub: [@Thought-del](https://github.com/Thought-del)
- Frontend Mentor: [@Thought-del](https://www.frontendmentor.io/profile/Thought-del)

---

**⭐ If you like this project — please give it a star!**