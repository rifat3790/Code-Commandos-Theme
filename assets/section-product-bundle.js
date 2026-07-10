document.addEventListener('DOMContentLoaded', () => {
  initProductBundles();
});

function initProductBundles() {
  const sections = document.querySelectorAll('.product-bundle-section');
  
  sections.forEach(section => {
    const cards = section.querySelectorAll('.bundle-item-card');
    const addBtn = section.querySelector('.js-add-bundle-to-cart');
    const discountPercent = parseInt(section.getAttribute('data-discount-percent')) || 15; // fallback
    
    if (cards.length === 0) return;

    // Recalculate bundle summaries
    const calculatePrices = () => {
      let subtotal = 0;
      
      cards.forEach(card => {
        const checkbox = card.querySelector('.js-bundle-checkbox');
        if (checkbox && checkbox.checked) {
          // Find selected variant price
          const select = card.querySelector('.js-bundle-variant-select');
          const hiddenInput = card.querySelector('.js-bundle-variant-select-hidden');
          
          let price = 0;
          if (select) {
            const selectedOption = select.options[select.selectedIndex];
            price = parseInt(selectedOption.getAttribute('data-price')) || 0;
          } else if (hiddenInput) {
            price = parseInt(hiddenInput.getAttribute('data-price')) || 0;
          } else {
            price = parseInt(card.getAttribute('data-price')) || 0;
          }
          subtotal += price;
        }
      });

      const discountAmt = Math.round((subtotal * discountPercent) / 100);
      const total = subtotal - discountAmt;

      // Update values in UI
      const subtotalEl = section.querySelector('.js-bundle-subtotal');
      const discountEl = section.querySelector('.js-bundle-discount');
      const totalEl = section.querySelector('.js-bundle-total');

      if (subtotalEl) subtotalEl.textContent = formatMoney(subtotal);
      if (discountEl) discountEl.textContent = `-${formatMoney(discountAmt)}`;
      if (totalEl) totalEl.textContent = formatMoney(total);

      // Disable add button if nothing is checked
      if (addBtn) {
        if (subtotal === 0) {
          addBtn.setAttribute('disabled', 'disabled');
          addBtn.textContent = 'Select items to add';
        } else {
          addBtn.removeAttribute('disabled');
          addBtn.textContent = 'Add Bundle to Bag';
        }
      }
    };

    // Add event listeners
    cards.forEach(card => {
      const checkbox = card.querySelector('.js-bundle-checkbox');
      const select = card.querySelector('.js-bundle-variant-select');

      if (checkbox) {
        checkbox.addEventListener('change', () => {
          if (select) {
            select.disabled = !checkbox.checked;
          }
          calculatePrices();
        });
      }

      if (select) {
        select.addEventListener('change', calculatePrices);
      }
    });

    // Bulk AJAX add-to-cart listener
    if (addBtn) {
      addBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        const originalText = addBtn.innerHTML;
        addBtn.innerHTML = 'Adding Bundle...';
        
        const items = [];
        cards.forEach(card => {
          const checkbox = card.querySelector('.js-bundle-checkbox');
          if (checkbox && checkbox.checked) {
            const select = card.querySelector('.js-bundle-variant-select');
            const hiddenInput = card.querySelector('.js-bundle-variant-select-hidden');
            
            let variantId = '';
            if (select) {
              variantId = select.value;
            } else if (hiddenInput) {
              variantId = hiddenInput.value;
            }

            if (variantId) {
              items.push({
                id: parseInt(variantId),
                quantity: 1
              });
            }
          }
        });

        if (items.length === 0) {
          addBtn.innerHTML = originalText;
          return;
        }

        // Send multi-item add to cart
        fetch(`${window.shopUrl || ''}/cart/add.js`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({ items: items })
        })
        .then(res => res.json())
        .then(data => {
          addBtn.innerHTML = originalText;
          window.openThemeCart(); // Trigger Drawer open
        })
        .catch(err => {
          console.error('Error adding bundle:', err);
          addBtn.innerHTML = originalText;
        });
      });
    }

    // Initial calculation
    calculatePrices();
  });
}

function formatMoney(cents) {
  const dollars = cents / 100;
  return '$' + dollars.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
}
