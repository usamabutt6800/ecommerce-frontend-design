/* ============================================================
   PRODUCT.JS — Product detail page interactivity
   Contains: image gallery, size selector, colour selector,
             quantity control, add to cart, wishlist toggle
   ============================================================ */

/* ---------- 1. IMAGE GALLERY ---------- */
/*
  When a thumbnail is clicked:
  1. Update the big main image src to match the thumbnail
  2. Move the --active border to the clicked thumbnail
*/
function changeImage(src, thumbEl) {
  const mainImg = document.getElementById('mainImage');
  if (mainImg) {
    // Fade effect: reduce opacity, swap image, restore
    mainImg.style.opacity = '0';
    setTimeout(() => {
      mainImg.src = src;
      mainImg.style.opacity = '1';
    }, 150);
  }

  // Update active thumbnail border
  document.querySelectorAll('.gallery__thumb').forEach(t => t.classList.remove('gallery__thumb--active'));
  if (thumbEl) thumbEl.classList.add('gallery__thumb--active');
}

// Smooth transition on the main image
const mainImage = document.getElementById('mainImage');
if (mainImage) {
  mainImage.style.transition = 'opacity 0.15s ease';
}

/* ---------- 2. SIZE SELECTOR ---------- */
/*
  Only one size can be active at a time.
  Clicking a size button adds --active class to it.
*/
function selectSize(btn) {
  document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('size-btn--active'));
  btn.classList.add('size-btn--active');
}

/* ---------- 3. COLOUR SELECTOR ---------- */
/*
  Same logic as size — only one colour active at a time.
*/
function selectColour(dot) {
  document.querySelectorAll('.colour-dot').forEach(d => d.classList.remove('colour-dot--active'));
  dot.classList.add('colour-dot--active');
}

/* ---------- 4. QUANTITY CONTROL ---------- */
/*
  + button increases qty, - button decreases (min 1).
  The input is readonly so user can only use the buttons.
*/
function changeQty(delta) {
  const input = document.getElementById('qtyInput');
  if (!input) return;
  let val = parseInt(input.value) + delta;
  if (val < 1) val = 1;   // minimum 1
  if (val > 99) val = 99; // maximum 99
  input.value = val;
}

/* ---------- 5. ADD TO CART ---------- */
/*
  Get the selected size, colour, and quantity.
  Show a toast notification to the user.
*/
function addToCart() {
  const qty      = document.getElementById('qtyInput')?.value || 1;
  const size     = document.querySelector('.size-btn--active')?.textContent || 'S';
  const colourEl = document.querySelector('.colour-dot--active');
  const colour   = colourEl?.getAttribute('title') || 'Default';

  showToast(`Added to cart: Size ${size}, Colour ${colour}, Qty ${qty}`);

  // Update cart badge count
  const badge = document.querySelector('.navbar__badge');
  if (badge) {
    const current = parseInt(badge.textContent) || 0;
    badge.textContent = current + parseInt(qty);
    // Brief scale animation
    badge.style.transform = 'scale(1.4)';
    setTimeout(() => badge.style.transform = '', 200);
  }
}

/* ---------- 6. WISHLIST TOGGLE ---------- */
/*
  Clicking the heart toggles it between outline (♡) and filled (♥).
*/
function toggleWishlist(btn) {
  const isFilled = btn.textContent === '♥';
  btn.textContent = isFilled ? '♡' : '♥';
  btn.style.color  = isFilled ? '' : 'var(--primary)';
  btn.style.background = isFilled ? '' : '#fdecea';

  showToast(isFilled ? 'Removed from wishlist' : 'Added to wishlist ♥');
}

/* ---------- 7. TOAST NOTIFICATION ---------- */
/*
  Creates a small pop-up message at the bottom of the screen.
  It appears, then fades out after 2.5 seconds automatically.
*/
function showToast(message) {
  // Remove any existing toast first
  const existing = document.getElementById('toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.textContent = message;

  // Inline styles so it works without needing extra CSS
  Object.assign(toast.style, {
    position:     'fixed',
    bottom:       '32px',
    left:         '50%',
    transform:    'translateX(-50%) translateY(20px)',
    background:   '#333',
    color:        '#fff',
    padding:      '12px 24px',
    borderRadius: '8px',
    fontSize:     '14px',
    fontFamily:   'var(--font)',
    boxShadow:    '0 4px 16px rgba(0,0,0,0.2)',
    zIndex:       '9999',
    opacity:      '0',
    transition:   'all 0.3s ease',
    whiteSpace:   'nowrap'
  });

  document.body.appendChild(toast);

  // Trigger animation: slide up + fade in
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  // Auto-remove after 2.5 seconds
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}
