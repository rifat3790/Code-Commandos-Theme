function initAllMaisonThemeComponents() {
  initCartDrawer();
  initColorSwatches();
  initQuickAdd();
  initAnimations();
  initWishlistAndCompare();
}

if (document.readyState !== 'loading') {
  initAllMaisonThemeComponents();
} else {
  document.addEventListener('DOMContentLoaded', initAllMaisonThemeComponents);
}

/* ==========================================
   1. AJAX Cart Drawer Logic
   ========================================== */
function initCartDrawer() {
  const drawer = document.getElementById('CartDrawer');
  const overlay = document.getElementById('CartDrawerOverlay');
  const openButtons = document.querySelectorAll('.js-open-cart');
  const closeButtons = document.querySelectorAll('.js-close-cart');

  if (!drawer) return;

  const openDrawer = () => {
    drawer.classList.add('active');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    refreshCartDrawer();
  };

  const closeDrawer = () => {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  openButtons.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openDrawer();
  }));

  closeButtons.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    closeDrawer();
  }));

  overlay.addEventListener('click', closeDrawer);

  window.openThemeCart = openDrawer;
  window.closeThemeCart = closeDrawer;
  window.refreshThemeCart = refreshCartDrawer;

  // Initialize Discount Simulation
  initDiscountSimulation();
}

// Fetch Cart JSON and Re-render Drawer Content
function refreshCartDrawer() {
  fetch(`${window.shopUrl || ''}/cart.js`)
    .then(res => res.json())
    .then(cart => {
      updateCartBubble(cart.item_count);
      renderCartDrawerItems(cart);
      updateFreeShippingBar(cart.total_price);
      updateUpsellRecommendations(cart);
    })
    .catch(err => console.error('Error fetching cart:', err));
}

// Update Cart Count Bubbles across page
function updateCartBubble(count) {
  const bubbles = document.querySelectorAll('.cart-count-bubble');
  bubbles.forEach(bubble => {
    bubble.textContent = count;
    if (count > 0) {
      bubble.style.display = 'flex';
    } else {
      bubble.style.display = 'none';
    }
  });

  const stickyBadges = document.querySelectorAll('.js-cart-count-badge');
  stickyBadges.forEach(badge => {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  });
}

// Render dynamic cart drawer lines
function renderCartDrawerItems(cart) {
  const itemsContainer = document.getElementById('CartDrawerItems');
  const subtotalPriceEl = document.getElementById('CartDrawerSubtotalPrice');
  const footerActionEl = document.getElementById('CartDrawerFooterActions');

  if (!itemsContainer) return;

  if (cart.item_count === 0) {
    itemsContainer.innerHTML = `
      <div class="cart-drawer-empty">
        <p>Your bag is empty.</p>
        <a href="/collections/all" class="btn-primary js-close-cart" style="margin-top: 15px;">Shop Our Collections</a>
      </div>
    `;
    if (subtotalPriceEl) subtotalPriceEl.textContent = formatMoney(0);
    if (footerActionEl) footerActionEl.style.opacity = '0.5';
    
    // Bind close handler to empty cart shop button
    const closeBtn = itemsContainer.querySelector('.js-close-cart');
    if (closeBtn) closeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.closeThemeCart();
    });
    return;
  }

  if (footerActionEl) footerActionEl.style.opacity = '1';

  let html = '';
  cart.items.forEach(item => {
    const itemPrice = formatMoney(item.final_line_price);
    const originalPrice = item.original_line_price > item.final_line_price ? formatMoney(item.original_line_price) : '';
    
    html += `
      <div class="cart-drawer-item" data-key="${item.key}">
        <div class="cart-drawer-item__image">
          <img src="${item.image || 'https://cdn.shopify.com/s/files/1/0533/2089/files/placeholder-images-image_600x.gif'}" alt="${escapeHtml(item.product_title)}" width="80" height="100">
        </div>
        <div class="cart-drawer-item__details">
          <h4 class="cart-drawer-item__title"><a href="${item.url}">${escapeHtml(item.product_title)}</a></h4>
          ${item.variant_title ? `<p class="cart-drawer-item__variant">${escapeHtml(item.variant_title)}</p>` : ''}
          
          <div class="cart-drawer-item__meta">
            <div class="cart-drawer-item__qty-selector">
              <button type="button" class="qty-btn minus" onclick="changeQty('${item.key}', ${item.quantity - 1})">-</button>
              <input type="number" value="${item.quantity}" min="1" readonly class="qty-input">
              <button type="button" class="qty-btn plus" onclick="changeQty('${item.key}', ${item.quantity + 1})">+</button>
            </div>
            
            <div class="cart-drawer-item__prices">
              ${originalPrice ? `<span class="cart-drawer-item__price--original">${originalPrice}</span>` : ''}
              <span class="cart-drawer-item__price">${itemPrice}</span>
            </div>
          </div>
          <button type="button" class="cart-drawer-item__remove" onclick="changeQty('${item.key}', 0)">Remove</button>
        </div>
      </div>
    `;
  });

  itemsContainer.innerHTML = html;
  if (subtotalPriceEl) subtotalPriceEl.textContent = formatMoney(cart.total_price);
}

// Change Quantity AJAX Wrapper
window.changeQty = function(itemKey, qty) {
  const data = {
    id: itemKey,
    quantity: qty
  };

  fetch(`${window.shopUrl || ''}/cart/change.js`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(data)
  })
  .then(res => res.json())
  .then(cart => {
    updateCartBubble(cart.item_count);
    renderCartDrawerItems(cart);
    updateFreeShippingBar(cart.total_price);
  })
  .catch(err => console.error('Error changing qty:', err));
};

// Update Free Shipping Progress Bar
function updateFreeShippingBar(totalPrice) {
  const bar = document.getElementById('ShippingProgressBar');
  const progressText = document.getElementById('ShippingProgressText');
  if (!bar || !progressText) return;

  const thresholdInCents = (window.themeSettings.freeShippingThreshold || 150) * 100;
  const percentage = Math.min((totalPrice / thresholdInCents) * 100, 100);

  bar.style.width = `${percentage}%`;

  if (totalPrice >= thresholdInCents) {
    progressText.innerHTML = window.themeSettings.freeShippingSuccessMsg;
    bar.classList.add('unlocked');
  } else {
    const remaining = thresholdInCents - totalPrice;
    const remainingMoney = formatMoney(remaining);
    progressText.innerHTML = window.themeSettings.freeShippingProgressMsg.replace('{amount}', `<strong>${remainingMoney}</strong>`);
    bar.classList.remove('unlocked');
  }
}

// Simulate Discount Code Field in Cart Drawer
function initDiscountSimulation() {
  const discountInput = document.getElementById('CartDrawerDiscountInput');
  const discountBtn = document.getElementById('CartDrawerDiscountBtn');
  const discountMsg = document.getElementById('CartDrawerDiscountMessage');

  if (!discountInput || !discountBtn) return;

  discountBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const code = discountInput.value.trim().toUpperCase();
    if (!code) return;

    // Simulate luxury discount codes (e.g. LUXURY20, WELCOME10, SPECIAL15)
    let discountPercent = 0;
    if (code === 'LUXURY20') {
      discountPercent = 20;
    } else if (code === 'WELCOME10') {
      discountPercent = 10;
    } else if (code === 'SPECIAL15') {
      discountPercent = 15;
    }

    if (discountPercent > 0) {
      discountMsg.style.color = 'var(--color-accent)';
      discountMsg.textContent = `${discountPercent}% discount applied! Code: ${code}`;
      
      // Update price calculation display with fake discount
      fetch(`${window.shopUrl || ''}/cart.js`)
        .then(res => res.json())
        .then(cart => {
          const discountAmount = (cart.total_price * discountPercent) / 100;
          const discountedTotal = cart.total_price - discountAmount;
          
          const subtotalPriceEl = document.getElementById('CartDrawerSubtotalPrice');
          if (subtotalPriceEl) {
            subtotalPriceEl.innerHTML = `<span style="text-decoration: line-through; opacity: 0.5; font-size: 0.85em; margin-right: 8px;">${formatMoney(cart.total_price)}</span> ${formatMoney(discountedTotal)}`;
          }
        });
    } else {
      discountMsg.style.color = '#ff4444';
      discountMsg.textContent = 'Invalid promo code. Try: LUXURY20';
    }
  });
}

/* ==========================================
   2. Swatch Interaction Logic
   ========================================== */
function initColorSwatches() {
  document.addEventListener('click', (e) => {
    const swatch = e.target.closest('.swatch-item');
    if (!swatch) return;

    const parentCard = swatch.closest('.product-card');
    if (!parentCard) return;

    // Remove active state from other swatches
    parentCard.querySelectorAll('.swatch-item').forEach(s => s.classList.remove('active'));
    swatch.classList.add('active');

    // Update variant ID input inside quick-add form
    const variantId = swatch.getAttribute('data-variant-id');
    const inputId = parentCard.querySelector('input[name="id"]');
    if (inputId) inputId.value = variantId;

    // Update card main image if variant image is supplied
    const newImage = swatch.getAttribute('data-variant-image');
    const mainImg = parentCard.querySelector('.product-card__main-img');
    if (newImage && mainImg) {
      mainImg.src = newImage;
    }
  });
}

/* ==========================================
   3. Quick Add Dynamic AJAX Add-to-cart
   ========================================== */
function initQuickAdd() {
  if (window.quickAddInitialized) return;
  window.quickAddInitialized = true;

  document.addEventListener('submit', (e) => {
    const form = e.target.closest('.js-quick-add-form');
    if (!form) return;

    e.preventDefault();
    const submitBtn = form.querySelector('.js-quick-add-submit');
    if (submitBtn && submitBtn.classList.contains('btn-loading')) return;
    const originalText = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('btn-loading');
      submitBtn.setAttribute('data-original-text', originalText);
      submitBtn.innerHTML = `
        <span class="btn-spinner"></span>
        <span class="btn-text">Adding</span>
      `;
    }

    const formData = new FormData(form);
    
    fetch(`${window.shopUrl || ''}/cart/add.js`, {
      method: 'POST',
      body: formData
    })
    .then(res => res.json())
    .then(item => {
      if (submitBtn) {
        submitBtn.innerHTML = `
          <span class="btn-success-check">✓</span>
          <span class="btn-text">Added</span>
        `;
        setTimeout(() => {
          submitBtn.innerHTML = submitBtn.getAttribute('data-original-text') || originalText;
          submitBtn.classList.remove('btn-loading');
          submitBtn.disabled = false;
        }, 1500);
      }
      window.openThemeCart(); // Open cart drawer on successful add
    })
    .catch(err => {
      console.error('Error adding variant to cart:', err);
      if (submitBtn) {
        submitBtn.innerHTML = submitBtn.getAttribute('data-original-text') || originalText;
        submitBtn.classList.remove('btn-loading');
        submitBtn.disabled = false;
      }
    });
  });
}

/* ==========================================
   4. Entrance Animations on Scroll
   ========================================== */
function initAnimations() {
  const elements = document.querySelectorAll('.animate-on-scroll');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -50px 0px' });

    elements.forEach(el => observer.observe(el));
  } else {
    elements.forEach(el => el.classList.add('is-visible'));
  }
}

/* ==========================================
   5. Helper Utilities
   ========================================== */
function formatMoney(cents) {
  if (typeof cents === 'string') {
    if (cents.includes('.')) {
      const floatVal = parseFloat(cents);
      return '$' + floatVal.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
    } else {
      cents = parseInt(cents, 10);
    }
  }
  const dollars = cents / 100;
  return '$' + dollars.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function initWishlistAndCompare() {
  // Update bubbles and active classes on load
  updateWishlistBubble();
  updateCompareBubble();
  updateWishlistAndCompareActiveStates();

  // Delegated click handler to support AJAX loaded cards
  document.addEventListener('click', (e) => {
    // 1. Wishlist click
    const wishlistBtn = e.target.closest('.js-wishlist-toggle');
    if (wishlistBtn) {
      e.preventDefault();
      e.stopPropagation();
      const handle = wishlistBtn.getAttribute('data-handle');
      if (!handle) return;

      let wishlist = JSON.parse(localStorage.getItem('shopify_wishlist')) || [];
      if (wishlist.includes(handle)) {
        wishlist = wishlist.filter(h => h !== handle);
        wishlistBtn.classList.remove('active');
        const svg = wishlistBtn.querySelector('svg');
        if (svg) svg.setAttribute('fill', 'none');
      } else {
        wishlist.push(handle);
        wishlistBtn.classList.add('active');
        const svg = wishlistBtn.querySelector('svg');
        if (svg) svg.setAttribute('fill', 'currentColor');
      }

      localStorage.setItem('shopify_wishlist', JSON.stringify(wishlist));
      updateWishlistBubble();
      updateWishlistAndCompareActiveStates(); // Keep other buttons for same product synced
      return;
    }

    // 2. Compare click
    const compareBtn = e.target.closest('.js-compare-toggle');
    if (compareBtn) {
      e.preventDefault();
      e.stopPropagation();
      const handle = compareBtn.getAttribute('data-handle');
      if (!handle) return;

      let compareList = JSON.parse(localStorage.getItem('shopify_compare')) || [];
      if (compareList.includes(handle)) {
        compareList = compareList.filter(h => h !== handle);
        compareBtn.classList.remove('active');
        compareBtn.style.backgroundColor = '#ffffff';
        compareBtn.style.color = '#121212';
      } else {
        if (compareList.length >= 4) {
          showMaisonToast('Maison Compare: Max 4 products allowed.');
          return;
        }
        compareList.push(handle);
        compareBtn.classList.add('active');
        compareBtn.style.backgroundColor = 'var(--color-accent)';
        compareBtn.style.color = '#ffffff';
      }

      localStorage.setItem('shopify_compare', JSON.stringify(compareList));
      updateCompareBubble();
      updateWishlistAndCompareActiveStates(); // Keep other buttons for same product synced
      return;
    }
  });

  // Re-sync states when AJAX loads new products (e.g. related products fetch)
  document.addEventListener('shopify:recommendations:loaded', () => {
    updateWishlistAndCompareActiveStates();
  });
}

function updateWishlistBubble() {
  const wishlist = JSON.parse(localStorage.getItem('shopify_wishlist')) || [];
  const bubbles = document.querySelectorAll('.wishlist-count-bubble');
  bubbles.forEach(bubble => {
    bubble.textContent = wishlist.length;
    if (wishlist.length > 0) {
      bubble.classList.add('active');
    } else {
      bubble.classList.remove('active');
    }
  });

  const stickyBadges = document.querySelectorAll('.js-wishlist-count-badge');
  stickyBadges.forEach(badge => {
    badge.textContent = wishlist.length;
    badge.style.display = wishlist.length > 0 ? 'flex' : 'none';
  });
}

function updateCompareBubble() {
  const compare = JSON.parse(localStorage.getItem('shopify_compare')) || [];
  const bubbles = document.querySelectorAll('.compare-count-bubble');
  bubbles.forEach(bubble => {
    bubble.textContent = compare.length;
    if (compare.length > 0) {
      bubble.classList.add('active');
    } else {
      bubble.classList.remove('active');
    }
  });
}

function updateWishlistAndCompareActiveStates() {
  const wishlist = JSON.parse(localStorage.getItem('shopify_wishlist')) || [];
  document.querySelectorAll('.js-wishlist-toggle').forEach(btn => {
    const handle = btn.getAttribute('data-handle');
    if (wishlist.includes(handle)) {
      btn.classList.add('active');
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', 'currentColor');
    } else {
      btn.classList.remove('active');
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', 'none');
    }
  });

  const compare = JSON.parse(localStorage.getItem('shopify_compare')) || [];
  document.querySelectorAll('.js-compare-toggle').forEach(btn => {
    const handle = btn.getAttribute('data-handle');
    if (compare.includes(handle)) {
      btn.classList.add('active');
      btn.style.backgroundColor = 'var(--color-accent)';
      btn.style.color = '#ffffff';
    } else {
      btn.classList.remove('active');
      btn.style.backgroundColor = '#ffffff';
      btn.style.color = '#121212';
    }
  });
}

function updateUpsellRecommendations(cart) {
  const container = document.querySelector('.cart-drawer__upsell-list');
  if (!container) return;

  if (cart.item_count === 0) {
    container.innerHTML = `
      <div style="text-align: center; font-size: 12px; opacity: 0.6; padding: 20px 0; font-family: var(--font-body);">
        Add items to your bag to view matching recommendations.
      </div>
    `;
    return;
  }

  const firstItemId = cart.items[0].product_id;

  const renderProducts = (products) => {
    if (products.length === 0) {
      const fallbackEl = document.getElementById('CartDrawerFallbackProducts');
      const fallbackProducts = fallbackEl ? JSON.parse(fallbackEl.textContent) : [];
      if (fallbackProducts.length > 0) {
        renderProducts(fallbackProducts);
        return;
      }
      container.innerHTML = `
        <div style="text-align: center; font-size: 12px; opacity: 0.6; padding: 20px 0; font-family: var(--font-body);">
          No recommendations found.
        </div>
      `;
      return;
    }

    container.innerHTML = '';
    const cartProductIds = cart.items.map(item => item.product_id);
    const filteredProducts = products.filter(p => !cartProductIds.includes(p.id));
    const finalProducts = filteredProducts.length > 0 ? filteredProducts : products;

    finalProducts.slice(0, 4).forEach(product => {
      const card = document.createElement('div');
      card.className = 'cart-drawer-upsell-card';
      
      const rawPrice = product.price !== undefined ? product.price : (product.variants && product.variants[0] ? product.variants[0].price : '0');
      const priceFormatted = formatMoney(rawPrice);
      const featuredImage = product.featured_image || (product.images && product.images[0] ? product.images[0].src : '');
      const imgUrl = featuredImage ? featuredImage : 'https://cdn.shopify.com/s/images/themes/product-1.png';
      const variantId = product.variants && product.variants[0] ? product.variants[0].id : '';

      card.innerHTML = `
        <img src="${imgUrl}" alt="${escapeHtml(product.title)}" style="border-radius: var(--image-border-radius);">
        <div class="cart-drawer-upsell-card__info" style="text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;">
          <h4 style="margin: 0; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase;"><a href="${product.url}" style="text-decoration: none; color: var(--color-text);">${escapeHtml(product.title)}</a></h4>
          <p style="margin: 0; font-size: 12px; color: var(--color-accent); font-weight: 500;">${priceFormatted}</p>
          <form method="post" action="/cart/add" class="js-quick-add-form" style="margin-top: 5px;">
            <input type="hidden" name="id" value="${variantId}">
            <button type="submit" class="btn-text-link js-quick-add-submit" style="display: inline-block; text-transform: uppercase; letter-spacing: 0.1em; font-size: 9px; padding: 6px 16px; border: 1px solid var(--color-primary); background-color: transparent; color: var(--color-primary); cursor: pointer; transition: var(--transition-smooth);">Add to Bag</button>
          </form>
        </div>
      `;
      container.appendChild(card);
    });
    
    initCartUpsellDragScroll();
  };

  fetch(`/recommendations/products.json?product_id=${firstItemId}&limit=6`)
    .then(res => res.json())
    .then(data => {
      const products = data.products || [];
      if (products.length > 0) {
        renderProducts(products);
      } else {
        const fallbackEl = document.getElementById('CartDrawerFallbackProducts');
        const fallbackProducts = fallbackEl ? JSON.parse(fallbackEl.textContent) : [];
        renderProducts(fallbackProducts);
      }
    })
    .catch(err => {
      console.error('Error fetching dynamic upsells, attempting local fallback:', err);
      const fallbackEl = document.getElementById('CartDrawerFallbackProducts');
      const fallbackProducts = fallbackEl ? JSON.parse(fallbackEl.textContent) : [];
      renderProducts(fallbackProducts);
    });
}

function initCartUpsellDragScroll() {
  const container = document.querySelector('.cart-drawer__upsell-list');
  if (!container) return;

  let isDown = false;
  let startX;
  let scrollLeft;

  container.addEventListener('mousedown', (e) => {
    isDown = true;
    container.classList.add('active-dragging');
    startX = e.pageX - container.offsetLeft;
    scrollLeft = container.scrollLeft;
  });

  container.addEventListener('mouseleave', () => {
    isDown = false;
    container.classList.remove('active-dragging');
  });

  container.addEventListener('mouseup', () => {
    isDown = false;
    container.classList.remove('active-dragging');
  });

  container.addEventListener('mousemove', (e) => {
    if(!isDown) return;
    e.preventDefault();
    const x = e.pageX - container.offsetLeft;
    const walk = (x - startX) * 1.5; // Drag scroll velocity scaling factor
    container.scrollLeft = scrollLeft - walk;
  });
}

function initScrollToTop() {
  const btn = document.getElementById('ScrollToTopBtn');
  if (!btn) return;
  
  const progressCircle = btn.querySelector('.scroll-circle__progress');
  const circumference = 289;

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? scrollTop / docHeight : 0;
    
    if (progressCircle) {
      progressCircle.style.strokeDashoffset = circumference - (scrollPercent * circumference);
    }
  };

  window.addEventListener('scroll', () => {
    updateProgress();
    if (window.scrollY > 400) {
      btn.classList.add('is-visible');
    } else {
      btn.classList.remove('is-visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  updateProgress();
}
document.addEventListener('DOMContentLoaded', initScrollToTop);

/* ==========================================
   6. Luxury Split-Text Animation Initializer
   ========================================== */
function initLuxurySplitText() {
  const headings = document.querySelectorAll('.featured-collection__heading, .featured-collection__subheading, .atelier-story__heading');
  headings.forEach(heading => {
    if (heading.classList.contains('split-text-processed')) return;
    heading.classList.add('split-text-processed');

    const text = heading.textContent.trim();
    heading.innerHTML = '';

    const words = text.split(/\s+/);
    words.forEach((word, wordIndex) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'luxury-split-word';

      const chars = word.split('');
      chars.forEach((char, charIndex) => {
        const charSpan = document.createElement('span');
        charSpan.className = 'luxury-split-char';
        charSpan.textContent = char;
        charSpan.style.transitionDelay = `${(wordIndex * 2 + charIndex) * 0.03}s`;
        wordSpan.appendChild(charSpan);
      });

      heading.appendChild(wordSpan);

      if (wordIndex < words.length - 1) {
        heading.appendChild(document.createTextNode(' '));
      }
    });
  });
}

/* ==========================================
   7. Scroll-Driven Luxury Image Parallax
   ========================================== */
function initLuxuryParallaxScroll() {
  const parallaxImages = document.querySelectorAll('.luxury-parallax-img');
  if (parallaxImages.length === 0) return;

  const handleParallax = () => {
    const windowHeight = window.innerHeight;

    parallaxImages.forEach(img => {
      const rect = img.getBoundingClientRect();
      if (rect.top < windowHeight && rect.bottom > 0) {
        const relativeScroll = (rect.top + rect.height / 2) / windowHeight - 0.5;
        const yOffset = relativeScroll * 60;
        img.style.transform = `translate3d(0, ${yOffset}px, 0) scale(1.18)`;
      }
    });
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        handleParallax();
        ticking = false;
      });
      ticking = true;
    }
  });

  handleParallax();
}

function initAnimationsAndVisualEffects() {
  initLuxurySplitText();
  initLuxuryParallaxScroll();
  initMaisonMagneticButtons();
}

if (document.readyState !== 'loading') {
  initAnimationsAndVisualEffects();
} else {
  document.addEventListener('DOMContentLoaded', initAnimationsAndVisualEffects);
}

/* Maison Dynamic Toast Notification API */
function showMaisonToast(message) {
  let container = document.getElementById('MaisonToastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'MaisonToastContainer';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'maison-toast';
  toast.innerHTML = `<span class="maison-toast__message">${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('active');
  }, 10);
  setTimeout(() => {
    toast.classList.remove('active');
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 3500);
}

/* Maison Luxury Magnetic Buttons Pull Effect */
function initMaisonMagneticButtons() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .button, .js-magnetic');
  buttons.forEach(btn => {
    btn.addEventListener('mousemove', function(e) {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate3d(${x * 0.3}px, ${y * 0.3}px, 0) scale(1.02)`;
      btn.style.transition = 'transform 0.1s ease-out';
    });
    btn.addEventListener('mouseleave', function() {
      btn.style.transform = 'translate3d(0, 0, 0) scale(1)';
      btn.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    });
  });
}
