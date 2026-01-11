// Cleaned script - initialize page behaviors used by the site
// Navigation helpers
function initNavigation() {
  // Dropdown toggle handlers are bound inline in HTML via onclick="toggleMmDropdown(this)" in some cases
  // Provide toggle helpers and outside-click closing
  window.toggleMmDropdown = function (button) {
    const all = document.querySelectorAll('.mm-nb-dropdown-trigger');
    all.forEach(t => { if (t !== button) t.classList.remove('active'); });
    button.classList.toggle('active');
  };

  window.toggleMmMobileMenu = function (button) {
    button.classList.toggle('active');
    // If an element for mobile menu exists, toggle it here (optional)
    const mobileMenu = document.querySelector('.mm-nb-mobile-menu');
    if (mobileMenu) mobileMenu.classList.toggle('show');
  };

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.mm-nb-menu-item')) {
      document.querySelectorAll('.mm-nb-dropdown-trigger').forEach(btn => btn.classList.remove('active'));
    }
  });
}

// Slider / loan calculator
function initSlider() {
  const steps = [6, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
  const rate = 0.0239;
  const slider = document.getElementById('vn-slider');
  const amountLabel = document.getElementById('vn-amount-display');
  const monthlyLabel = document.getElementById('vn-monthly-val');
  const dailyLabel = document.getElementById('vn-daily-val');
  const termBtns = document.querySelectorAll('.vn-term-item');
  if (!slider || !amountLabel || !monthlyLabel || !dailyLabel) return;

  let currentLoan = 100000000;
  let currentTerm = 42;
  const f = v => new Intl.NumberFormat('vi-VN').format(v) + 'đ';

  function update() {
    const monthlyPrincipal = currentLoan / currentTerm;
    const monthlyInterest = currentLoan * rate;
    const totalMonth = Math.round(monthlyPrincipal + monthlyInterest);
    const totalDay = Math.round(totalMonth / 30);
    amountLabel.innerText = f(currentLoan);
    monthlyLabel.innerText = f(totalMonth);
    dailyLabel.innerText = new Intl.NumberFormat('vi-VN').format(totalDay);
  }

  slider.oninput = function () { currentLoan = steps[this.value] * 1000000; update(); };
  termBtns.forEach(btn => btn.addEventListener('click', function () { termBtns.forEach(b => b.classList.remove('vn-active')); this.classList.add('vn-active'); currentTerm = parseInt(this.dataset.month); update(); }));
  update();
}

// Small helper to set up simple term-button groups (kept for compatibility)
function initTermSelection() {
  const termButtons = document.querySelectorAll('.term-button');
  termButtons.forEach(button => button.addEventListener('click', function () { termButtons.forEach(b => b.classList.remove('active')); this.classList.add('active'); }));
}

// Tabs & Accordions
function initTabsAndAccordions() {
  const tabTriggers = document.querySelectorAll('.tab-trigger');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabTriggers.forEach((t, i) => t.addEventListener('click', () => { tabTriggers.forEach(x => x.setAttribute('data-state', 'inactive')); tabPanels.forEach(p => p.setAttribute('data-state', 'inactive')); t.setAttribute('data-state', 'active'); if (tabPanels[i]) tabPanels[i].setAttribute('data-state', 'active'); }));

  const accordionTriggers = document.querySelectorAll('.accordion-trigger');
  accordionTriggers.forEach(trigger => trigger.addEventListener('click', () => {
    const item = trigger.closest('.accordion-item'); if (!item) return; const content = item.querySelector('.accordion-content'); const isOpen = item.getAttribute('data-state') === 'open'; const newState = isOpen ? 'closed' : 'open'; item.setAttribute('data-state', newState); trigger.setAttribute('data-state', newState); if (content) content.setAttribute('data-state', newState);
  }));
}

// Marquee -> CSS float helper (only set stagger delays)
function initMarqueeAnimation() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cards = document.querySelectorAll('.testimonial-card');
  cards.forEach((card, idx) => card.style.animationDelay = `${(idx % 6) * 0.3}s`);
}

// Article features (view more + click handlers)
function initArticleFeatures() {
  const viewMoreBtn = document.querySelector('.finance-view-more .button') || document.querySelector('button[class*="button--outline-pink"]');
  const grid = document.querySelector('.article-grid');
  if (viewMoreBtn && grid) {
    let nextIndex = 6; const articlesPerLoad = 6; const allArticles = grid.querySelectorAll('.article-card');
    viewMoreBtn.addEventListener('click', () => { for (let i = nextIndex; i < nextIndex + articlesPerLoad && i < allArticles.length; i++) allArticles[i].style.display = 'flex'; nextIndex += articlesPerLoad; if (nextIndex >= allArticles.length) viewMoreBtn.style.display = 'none'; });
  }
  document.querySelectorAll('.article-card').forEach(card => card.addEventListener('click', (e) => { if (e.target.closest('.card-category')) { e.stopPropagation(); return; } const href = card.getAttribute('data-href'); if (href) window.location.href = href; }));
}

// Page collapse (loan-page)
function initPageCollapse() {
  const collapseButton = document.querySelector('.collapse-button');
  const loanPage = document.querySelector('.loan-page-container');
  if (!collapseButton || !loanPage) return;
  let collapsed = loanPage.classList.contains('collapsed');
  const updateUI = () => {
    const down = 'M19 9l-7 7-7-7'; const up = 'M5 15l7-7 7 7';
    if (collapsed) { loanPage.classList.add('collapsed'); collapseButton.setAttribute('aria-expanded', 'false'); collapseButton.innerHTML = `Xem thêm <svg class="collapse-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${down}"></path></svg>`; }
    else { loanPage.classList.remove('collapsed'); collapseButton.setAttribute('aria-expanded', 'true'); collapseButton.innerHTML = `Thu gọn <svg class="collapse-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${up}"></path></svg>`; }
  };
  updateUI();
  collapseButton.addEventListener('click', (e) => { collapsed = !collapsed; updateUI(); e.currentTarget.blur(); });
}

// Info tooltips
function initInfoTooltips() { document.querySelectorAll('.info-icon-button').forEach(btn => btn.addEventListener('click', () => btn.setAttribute('aria-expanded', btn.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'))); }

// Initialize everything once DOM ready
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initTermSelection();
  initSlider();
  initTabsAndAccordions();
  initMarqueeAnimation();
  initArticleFeatures();
  initPageCollapse();
  initInfoTooltips();
});