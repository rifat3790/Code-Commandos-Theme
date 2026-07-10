function initMaisonSearchPopup() {
  const popup = document.getElementById('SearchPopup');
  const openButtons = document.querySelectorAll('.js-search-trigger');
  const closeButtons = document.querySelectorAll('.js-search-close');

  if (!popup) return;

  const openPopup = (e) => {
    if (e) e.preventDefault();
    popup.classList.add('active');
    document.body.style.overflow = 'hidden';
    const input = popup.querySelector('.search-popup__input');
    if (input) input.focus();
  };

  const closePopup = (e) => {
    if (e) e.preventDefault();
    popup.classList.remove('active');
    document.body.style.overflow = '';
  };

  openButtons.forEach(btn => {
    btn.removeEventListener('click', openPopup);
    btn.addEventListener('click', openPopup);
  });

  closeButtons.forEach(btn => {
    btn.removeEventListener('click', closePopup);
    btn.addEventListener('click', closePopup);
  });

  // Close popup if Esc key pressed
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('active')) {
      closePopup();
    }
  });
}

if (document.readyState !== 'loading') {
  initMaisonSearchPopup();
} else {
  document.addEventListener('DOMContentLoaded', initMaisonSearchPopup);
}
document.addEventListener('shopify:section:load', initMaisonSearchPopup);
