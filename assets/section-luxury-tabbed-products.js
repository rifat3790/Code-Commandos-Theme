document.addEventListener('DOMContentLoaded', () => {
  initLuxuryTabbedProducts();
});

document.addEventListener('shopify:section:load', (e) => {
  if (e.target.querySelector('.tabbed-products-section')) {
    initLuxuryTabbedProducts();
  }
});

function initLuxuryTabbedProducts() {
  const sections = document.querySelectorAll('.tabbed-products-section');

  sections.forEach(section => {
    const buttons = section.querySelectorAll('.tabbed-products__tab-btn');
    const grids = section.querySelectorAll('.tabbed-products__grid');

    buttons.forEach((btn, index) => {
      btn.addEventListener('click', () => {
        // Toggle active states
        buttons.forEach(b => b.classList.remove('active'));
        grids.forEach(g => g.classList.remove('active'));

        btn.classList.add('active');
        const targetGrid = section.querySelector(`.tabbed-products__grid[data-index="${index}"]`);
        if (targetGrid) {
          targetGrid.classList.add('active');
        }
      });
    });
  });
}
