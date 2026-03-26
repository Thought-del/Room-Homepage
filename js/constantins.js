export const SELECTORS = {
    MENU: {
        overlay: document.querySelector('[data-overlay]'),
        menu: document.querySelector('[data-menu]'),
        openMenu: document.querySelector('[data-open-menu]'),
        closeMenu: document.querySelector('[data-close-menu]')
    },

    SLIDER: {
        slides: document.querySelectorAll('[data-slide]'),
        prevBtn: document.querySelector('[data-slider-prev]'),
        nextBtn: document.querySelector('[data-slider-next]'),
        slidesWrapper: document.querySelector('[data-slides]')
    }
};