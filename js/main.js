import { initMenu } from "./menu.js";
import { initSlider } from "./slider.js";

function initListener() {
    initMenu();
    initSlider();
}

document.addEventListener('DOMContentLoaded', initListener);