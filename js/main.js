// ── Mobile nav ────────────────────────────────
const toggle = document.querySelector('.nav-toggle');
const nav    = document.querySelector('.site-nav');

if (toggle && nav) {
  toggle.setAttribute('aria-expanded', 'false');

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    // Keep the whole menu reachable on short phone screens: it scrolls inside itself
    if (open) nav.style.maxHeight = Math.max(200, window.innerHeight - nav.getBoundingClientRect().top) + 'px';
  });

  // Close on link click
  nav.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!toggle.contains(e.target) && !nav.contains(e.target)) {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// ── Active nav link ───────────────────────────
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.site-nav a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  }
});

// ── Scroll-triggered fade-up ──────────────────
const REVEAL_SELECTORS = [
  '.why-card', '.step', '.humans-section .card',
  '.pricing-card', '.session-time-card', '.reactive-callout',
  '.faq-item', '.why-intro', '.acres-content', '.who-content',
  '.about-inner', '.location-content', '.contact-details',
  '.contact-form-wrap', '.gallery-coming-soon', '.insta-grid',
  '.parking-card', '.session-length-banner', '.bring-card',
  '.testimonial-card', '.review-card',
].join(', ');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

document.querySelectorAll(REVEAL_SELECTORS).forEach((el, i) => {
  el.classList.add('fade-up');
  const siblings = el.parentElement ? [...el.parentElement.children] : [];
  const idx = siblings.indexOf(el);
  if (idx > 0 && idx <= 4) el.classList.add(`delay-${idx}`);
  observer.observe(el);
});

// Also observe elements that already carry fade-up in their HTML
document.querySelectorAll('.fade-up:not(.visible)').forEach(el => observer.observe(el));

// ── More dropdown ──────────────────────────────
const moreItem = document.querySelector('.nav-more');
const moreBtn  = document.querySelector('.nav-more-btn');

if (moreBtn && moreItem) {
  moreBtn.addEventListener('click', e => {
    e.stopPropagation();
    const open = moreItem.classList.toggle('open');
    moreBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  document.addEventListener('click', () => {
    moreItem.classList.remove('open');
    moreBtn.setAttribute('aria-expanded', 'false');
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && moreItem.classList.contains('open')) {
      moreItem.classList.remove('open');
      moreBtn.setAttribute('aria-expanded', 'false');
      moreBtn.focus();
    }
  });

  // Highlight More button when current page is inside the dropdown
  if (moreItem.querySelector('a.active')) {
    moreItem.classList.add('has-active');
  }
}


// ── Gallery: show the first 30, then "Show more" ──
(function () {
  var grid = document.querySelector('.gallery-grid--mosaic');
  if (!grid) return;
  var STEP = 30;
  var items = Array.prototype.slice.call(grid.querySelectorAll('.gallery-item'));
  if (items.length <= STEP) return;
  var shown = STEP;
  items.forEach(function (it, i) { if (i >= shown) it.classList.add('gi-more'); });
  var wrap = document.createElement('div');
  wrap.className = 'gallery-more-wrap';
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn btn-outline';
  function label() { btn.textContent = 'Show more (' + (items.length - shown) + ' more)'; }
  label();
  btn.addEventListener('click', function () {
    var first = items[shown];
    shown += STEP;
    items.forEach(function (it, i) { if (i < shown) it.classList.remove('gi-more'); });
    if (shown >= items.length) wrap.remove(); else label();
    if (first) { var img = first.querySelector('img'); (img || first).setAttribute('tabindex', '-1'); first.focus && first.focus({ preventScroll: true }); }
  });
  wrap.appendChild(btn);
  grid.parentNode.insertBefore(wrap, grid.nextSibling);
})();
