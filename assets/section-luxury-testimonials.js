document.addEventListener('DOMContentLoaded', () => {
  initLuxuryTestimonials();
});

document.addEventListener('shopify:section:load', (e) => {
  if (e.target.querySelector('.luxury-testimonials-section')) {
    initLuxuryTestimonials();
  }
});

function initLuxuryTestimonials() {
  const sections = document.querySelectorAll('.luxury-testimonials-section');
  
  sections.forEach(section => {
    const slides = section.querySelectorAll('.luxury-testimonials__slide');
    const prevBtn = section.querySelector('.js-testimonial-prev');
    const nextBtn = section.querySelector('.js-testimonial-next');
    
    if (slides.length <= 1) return;
    
    let currentSlide = 0;
    
    function showSlide(index) {
      slides[currentSlide].classList.remove('active');
      currentSlide = (index + slides.length) % slides.length;
      slides[currentSlide].classList.add('active');
    }
    
    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
      nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    }
  });
}
