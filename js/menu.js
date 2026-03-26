import { SELECTORS } from "./constantins.js";

function openMenu() {
    SELECTORS.MENU.menu.hidden = false;
    SELECTORS.MENU.overlay.hidden = false;
    document.querySelector('body').classList.add('no-scroll');
    requestAnimationFrame(() => {
        SELECTORS.MENU.menu.style.transform = "translateY(0)";
    });
}

function closeMenu() {
    SELECTORS.MENU.menu.style.transform = "translateY(-100%)";
    setTimeout(() => {
        SELECTORS.MENU.menu.hidden = true;
        SELECTORS.MENU.overlay.hidden = true;
    }, 300);
    document.querySelector('body').classList.remove('no-scroll');
}

export function initMenu() {
    SELECTORS.MENU.openMenu.addEventListener('click', openMenu);
    SELECTORS.MENU.closeMenu.addEventListener('click', closeMenu);
    SELECTORS.MENU.overlay.addEventListener('click', closeMenu);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !SELECTORS.MENU.menu.hidden) closeMenu();
    });
}