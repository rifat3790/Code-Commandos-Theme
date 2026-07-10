function initMaisonFloatingCategories() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const cards = document.querySelectorAll('.floating-categories__card');

  cards.forEach(card => {
    // Interactive mouse parallax tilt inside categories cards
    card.addEventListener('mousemove', function(e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const xPercent = (x / rect.width) - 0.5;
      const yPercent = (y / rect.height) - 0.5;

      card.style.transform = `perspective(1000px) rotateX(${yPercent * -10}deg) rotateY(${xPercent * 10}deg) translateY(-5px)`;
      card.style.transition = 'transform 0.1s ease-out';
    });

    card.addEventListener('mouseleave', function() {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
      card.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    });
  });
}

if (document.readyState !== 'loading') {
  initMaisonFloatingCategories();
} else {
  document.addEventListener('DOMContentLoaded', initMaisonFloatingCategories);
}
document.addEventListener('shopify:section:load', initMaisonFloatingCategories);
