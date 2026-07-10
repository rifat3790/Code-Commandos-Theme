document.addEventListener('DOMContentLoaded', () => {
  initLuxurySplitSlideshow();
});

document.addEventListener('shopify:section:load', (e) => {
  if (e.target.querySelector('.split-slideshow-section')) {
    initLuxurySplitSlideshow();
  }
});

function initLuxurySplitSlideshow() {
  const sections = document.querySelectorAll('.split-slideshow-section');
  
  sections.forEach(section => {
    const slides = section.querySelectorAll('.split-slideshow__slide');
    if (slides.length <= 1) return;

    let currentSlide = 0;
    const intervalTime = parseInt(section.getAttribute('data-interval') || '4000');

    setInterval(() => {
      // Deactivate current slide
      slides[currentSlide].classList.remove('active');
      
      // Select next index
      currentSlide = (currentSlide + 1) % slides.length;
      
      // Activate next slide
      slides[currentSlide].classList.add('active');
    }, intervalTime);
  });
}
