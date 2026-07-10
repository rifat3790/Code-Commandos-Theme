document.addEventListener('DOMContentLoaded', () => {
  initLuxuryRevealMenu();
});

document.addEventListener('shopify:section:load', (e) => {
  if (e.target.querySelector('.hover-reveal-menu-section')) {
    initLuxuryRevealMenu();
  }
});

function initLuxuryRevealMenu() {
  const sections = document.querySelectorAll('.hover-reveal-menu-section');

  sections.forEach(section => {
    const items = section.querySelectorAll('.reveal-menu__item');
    const images = section.querySelectorAll('.reveal-menu__preview-image');

    items.forEach(item => {
      item.addEventListener('mouseenter', () => {
        const targetId = item.getAttribute('data-index');

        // Remove active state from all preview images
        images.forEach(img => img.classList.remove('active'));

        // Find and activate the matched index image
        const targetImg = section.querySelector(`.reveal-menu__preview-image[data-index="${targetId}"]`);
        if (targetImg) {
          targetImg.classList.add('active');
        }
      });
    });
  });
}
