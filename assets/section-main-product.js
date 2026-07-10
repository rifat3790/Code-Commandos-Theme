document.addEventListener('DOMContentLoaded', () => {
  initProductAccordions();
  initVariantSelection();
  initThumbnailSwapping();
});

// Quantity controls
window.adjustProductQty = function(val) {
  const qtyInput = document.getElementById('ProductQtyInput');
  if (!qtyInput) return;
  let currentVal = parseInt(qtyInput.value) || 1;
  currentVal += val;
  if (currentVal < 1) currentVal = 1;
  qtyInput.value = currentVal;
};

// Accordion trigger
function initProductAccordions() {
  const triggers = document.querySelectorAll('.js-accordion-trigger');
  
  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const parent = trigger.closest('.accordion-item');
      if (parent) {
        parent.classList.toggle('active');
        const icon = trigger.querySelector('.accordion-icon');
        if (icon) {
          icon.textContent = parent.classList.contains('active') ? '-' : '+';
        }
      }
    });
  });
}

// Option selector interaction
function initVariantSelection() {
  const swatches = document.querySelectorAll('.js-option-swatch');
  const buttons = document.querySelectorAll('.js-option-btn');

  // Handle swatches (colors)
  swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      const container = swatch.closest('.product-option-row');
      if (!container) return;

      // Update active states
      container.querySelectorAll('.js-option-swatch').forEach(s => s.classList.remove('active'));
      swatch.classList.add('active');

      // Update text label
      const valLabel = container.querySelector('.js-option-value-label');
      if (valLabel) {
        valLabel.textContent = swatch.getAttribute('data-value');
      }

      // Update prices & inputs
      const variantId = swatch.getAttribute('data-variant-id');
      const variantPrice = parseInt(swatch.getAttribute('data-variant-price')) || 0;
      const comparePrice = parseInt(swatch.getAttribute('data-variant-compare-price')) || 0;

      updateProductPricing(variantId, variantPrice, comparePrice);

      // Update active main gallery image
      const variantImage = swatch.getAttribute('data-variant-image');
      const mainImage = document.getElementById('ActiveProductImage');
      if (mainImage && variantImage && variantImage.trim() !== '') {
        mainImage.src = variantImage;
      }
    });
  });

  // Handle standard buttons (sizes)
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const container = btn.closest('.product-option-row');
      if (!container) return;

      // Update active states
      container.querySelectorAll('.js-option-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update text label
      const valLabel = container.querySelector('.js-option-value-label');
      if (valLabel) {
        valLabel.textContent = btn.getAttribute('data-value');
      }

      // Update inputs (Since sizes don't contain unique variants directly on click in our simple mock, in a real theme this is matched via a variants lookup matrix. We will update variant inputs if matched)
      // For this luxury template, we allow visual switches.
    });
  });
}

// Helper to update visual prices and variant forms
function updateProductPricing(variantId, price, comparePrice) {
  const priceLabel = document.querySelector('.js-product-price');
  const compareLabel = document.querySelector('.js-product-compare-price');
  const variantInput = document.querySelector('input[name="id"]');

  if (variantInput && variantId) {
    variantInput.value = variantId;
  }

  if (priceLabel && price > 0) {
    priceLabel.textContent = formatMoney(price);
  }

  if (compareLabel) {
    if (comparePrice > price) {
      compareLabel.style.display = 'inline-block';
      compareLabel.textContent = formatMoney(comparePrice);
    } else {
      compareLabel.style.display = 'none';
    }
  }
}

function formatMoney(cents) {
  const dollars = cents / 100;
  return '$' + dollars.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
}

function initThumbnailSwapping() {
  const thumbs = document.querySelectorAll('.js-gallery-thumbnail');
  const mainImage = document.getElementById('ActiveProductImage');
  if (!mainImage || thumbs.length === 0) return;

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      // Toggle active states
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');

      // Set main active media url
      const newUrl = thumb.getAttribute('data-media-url');
      if (newUrl) {
        mainImage.src = newUrl;
      }
    });
  });
}

window.buyProductNow = function(btn) {
  const form = btn.closest('form');
  if (!form) return;

  const submitBtn = form.querySelector('.js-quick-add-submit');
  const buyBtn = form.querySelector('.product-buy-now-btn');
  
  if (submitBtn) {
    submitBtn.disabled = true;
  }
  if (buyBtn) {
    buyBtn.disabled = true;
    buyBtn.textContent = 'Redirecting to Checkout...';
  }

  const formData = new FormData(form);

  fetch(`${window.shopUrl || ''}/cart/add.js`, {
    method: 'POST',
    body: formData
  })
  .then(res => {
    window.location.href = '/checkout';
  })
  .catch(err => {
    console.error('Buy Now checkout redirect failed:', err);
    window.location.href = '/checkout';
  });
};
