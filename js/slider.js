import { SELECTORS } from "./constantins.js";

const slides = SELECTORS.SLIDER.slides;
let currentIndex = 0;

function updateTransform() {
  const offset = -currentIndex * 100;
  SELECTORS.SLIDER.slidesWrapper.style.transform = `translateX(${offset}%)`;
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  updateTransform();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateTransform();
}

export function initSlider() {
    updateTransform();
    
    SELECTORS.SLIDER.nextBtn.addEventListener('click', nextSlide);
    SELECTORS.SLIDER.prevBtn.addEventListener('click', prevSlide);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') nextSlide();
        else if (e.key === 'ArrowLeft') prevSlide();
    });
}