document.addEventListener('DOMContentLoaded', () => {
  initLuxuryTimeline();
});

// Support Shopify Customizer design block triggers
document.addEventListener('shopify:section:load', (e) => {
  if (e.target.querySelector('.story-timeline-section')) {
    initLuxuryTimeline();
  }
});

function initLuxuryTimeline() {
  const sections = document.querySelectorAll('.story-timeline-section');
  
  sections.forEach(section => {
    const buttons = section.querySelectorAll('.timeline__step-btn');
    const slides = section.querySelectorAll('.timeline__slide');

    buttons.forEach((btn, index) => {
      btn.addEventListener('click', () => {
        // Remove active class from buttons and slides
        buttons.forEach(b => b.classList.remove('active'));
        slides.forEach(s => s.classList.remove('active'));

        // Add active to selected item
        btn.classList.add('active');
        const targetSlide = section.querySelector(`.timeline__slide[data-index="${index}"]`);
        if (targetSlide) {
          targetSlide.classList.add('active');
        }
      });
    });
  });
}
