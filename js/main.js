/* ============================================================
   MAIN.JS — Shared JavaScript for all pages
   Contains: hero slider, countdown timer, search bar, pagination
   ============================================================ */

/* ---------- 1. HERO SLIDER ---------- */
/*
  We have 3 slides. currentSlide tracks which one is visible.
  We move the slides strip left using CSS translateX.
*/
let currentSlide = 0;
const totalSlides = 3;

function goToSlide(index) {
  currentSlide = index;
  const strip = document.getElementById('heroSlides');
  if (!strip) return;

  // Move the slides strip: slide 0 = 0%, slide 1 = -100%, slide 2 = -200%
  strip.style.transform = `translateX(-${currentSlide * 100}%)`;

  // Update dot indicators
  document.querySelectorAll('.hero__dot').forEach((dot, i) => {
    dot.classList.toggle('hero__dot--active', i === currentSlide);
  });
}

function nextSlide() {
  goToSlide((currentSlide + 1) % totalSlides);
}

// Auto-advance every 4 seconds
let sliderInterval = setInterval(nextSlide, 4000);

// Pause auto-slide when user hovers over hero
const heroBanner = document.querySelector('.hero__banner');
if (heroBanner) {
  heroBanner.addEventListener('mouseenter', () => clearInterval(sliderInterval));
  heroBanner.addEventListener('mouseleave', () => {
    sliderInterval = setInterval(nextSlide, 4000);
  });
}

/* ---------- 2. COUNTDOWN TIMER ---------- */
/*
  We set a target date 3 days in the future.
  Every second we calculate how much time is left and update the display.
*/
const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 3); // 3 days from now

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now; // difference in milliseconds

  if (diff <= 0) {
    // Timer expired
    ['days','hours','minutes','seconds'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '00';
    });
    return;
  }

  // Convert milliseconds into days, hours, minutes, seconds
  const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  // pad(5) → "05"
  function pad(n) { return String(n).padStart(2, '0'); }

  // Update main countdown
  const dEl = document.getElementById('days');
  const hEl = document.getElementById('hours');
  const mEl = document.getElementById('minutes');
  const sEl = document.getElementById('seconds');
  if (dEl) dEl.textContent = pad(days);
  if (hEl) hEl.textContent = pad(hours);
  if (mEl) mEl.textContent = pad(minutes);
  if (sEl) sEl.textContent = pad(seconds);

  // Update banner countdown (different IDs)
  const bh = document.getElementById('b-hours');
  const bd = document.getElementById('b-days');
  const bm = document.getElementById('b-mins');
  const bs = document.getElementById('b-secs');
  if (bh) bh.textContent = pad(hours);
  if (bd) bd.textContent = pad(days);
  if (bm) bm.textContent = pad(minutes);
  if (bs) bs.textContent = pad(seconds);
}

// Run immediately then every 1 second
updateCountdown();
setInterval(updateCountdown, 1000);

/* ---------- 3. SEARCH BAR ---------- */
/*
  When user presses Enter in the search box,
  or clicks the search button, we redirect to products.html
  with a query parameter: ?search=their+query
*/
function handleSearch() {
  const input = document.getElementById('searchInput');
  if (!input) return;
  const query = input.value.trim();
  if (query.length > 0) {
    window.location.href = `products.html?search=${encodeURIComponent(query)}`;
  }
}

// Also trigger search on Enter key
const searchInput = document.getElementById('searchInput');
if (searchInput) {
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') handleSearch();
  });

  // Live search suggestions styling (just visual — no backend)
  searchInput.addEventListener('input', function () {
    this.style.borderColor = this.value.length > 0 ? 'var(--primary)' : '';
  });
}

/* ---------- 4. PAGINATION BUTTONS ---------- */
/*
  When a pagination button is clicked,
  remove --active from all, add to the clicked one.
*/
document.querySelectorAll('.pagination__btn').forEach(btn => {
  btn.addEventListener('click', function () {
    // Only number buttons get the active class (not arrows)
    if (!isNaN(parseInt(this.textContent))) {
      document.querySelectorAll('.pagination__btn').forEach(b => b.classList.remove('pagination__btn--active'));
      this.classList.add('pagination__btn--active');
      // Scroll to top of product grid smoothly
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }
  });
});

/* ---------- 5. CATEGORY ITEMS (home page) ---------- */
document.querySelectorAll('.categories__item').forEach(item => {
  item.addEventListener('click', function () {
    document.querySelectorAll('.categories__item').forEach(i => i.classList.remove('categories__item--active'));
    this.classList.add('categories__item--active');
  });
});

/* ---------- 6. COLOUR FILTER DOTS (product listing) ---------- */
document.querySelectorAll('.filter-colour').forEach(dot => {
  dot.addEventListener('click', function () {
    document.querySelectorAll('.filter-colour').forEach(d => d.classList.remove('filter-colour--active'));
    this.classList.add('filter-colour--active');
  });
});

/* ---------- 7. PRICE RANGE LABEL ---------- */
function updatePrice(val) {
  const label = document.getElementById('priceLabel');
  if (label) label.textContent = '$' + parseInt(val).toLocaleString();
}

/* ---------- 8. FILTER BUTTONS ---------- */
function applyFilters() {
  // Visual feedback — in a real app this would filter products
  const btn = document.querySelector('.filters__section .btn-primary');
  if (btn) {
    btn.textContent = 'Applied ✓';
    btn.style.background = '#27ae60';
    setTimeout(() => {
      btn.textContent = 'Apply Filters';
      btn.style.background = '';
    }, 1500);
  }
}

function clearFilters() {
  // Uncheck all checkboxes and radios
  document.querySelectorAll('.filters input[type="checkbox"]').forEach(cb => cb.checked = false);
  document.querySelectorAll('.filters input[type="radio"]').forEach(rb => rb.checked = false);
  // Reset price
  const range = document.getElementById('priceRange');
  if (range) { range.value = 1000; updatePrice(1000); }
}

/* ---------- 9. STICKY NAVBAR SHADOW ---------- */
window.addEventListener('scroll', function () {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    navbar.style.boxShadow = window.scrollY > 0
      ? '0 2px 16px rgba(0,0,0,0.08)'
      : 'none';
  }
});
