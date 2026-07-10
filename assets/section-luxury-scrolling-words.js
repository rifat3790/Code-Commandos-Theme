function initMaisonScrollingWords() {
  const container = document.querySelector('.scrolling-words');
  if (!container) return;

  const track = container.querySelector('.scrolling-words__track');
  const backdrop = container.querySelector('.scrolling-words__backdrop');
  const backdropImg = container.querySelector('.scrolling-words__backdrop-img');
  const words = container.querySelectorAll('.scrolling-words__word');

  if (!track || !backdrop || !backdropImg) return;

  // Track cursor position to glide the backdrop preview
  container.addEventListener('mousemove', function(e) {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    backdrop.style.left = `${x}px`;
    backdrop.style.top = `${y}px`;
  });

  words.forEach(word => {
    word.addEventListener('mouseenter', function() {
      const imgUrl = word.getAttribute('data-image');
      if (imgUrl) {
        backdropImg.src = imgUrl;
        backdrop.classList.add('active');
      }
    });

    word.addEventListener('mouseleave', function() {
      backdrop.classList.remove('active');
    });
  });
}

if (document.readyState !== 'loading') {
  initMaisonScrollingWords();
} else {
  document.addEventListener('DOMContentLoaded', initMaisonScrollingWords);
}
document.addEventListener('shopify:section:load', initMaisonScrollingWords);
