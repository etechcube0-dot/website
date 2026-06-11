/* ============================================================
   main.js — Shared: navbar, modal, toast, scroll-reveal
   ============================================================ */

/* ── Active nav link ──────────────────────────────────────────── */
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .nav-mobile-link').forEach(el => {
    el.classList.remove('active');
    const href = el.getAttribute('href') || '';
    const hrefFile = href.split('/').pop().split('#')[0] || 'index.html';
    if (hrefFile === path || (path === '' && hrefFile === 'index.html')) {
      el.classList.add('active');
    }
  });
}

/* ── Navbar scroll effect ─────────────────────────────────────── */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ── Mobile menu ──────────────────────────────────────────────── */
function initMobileMenu() {
  const toggle = document.getElementById('nav-hamburger');
  const panel  = document.getElementById('nav-mobile');
  if (!toggle || !panel) return;
  toggle.addEventListener('click', () => {
    const open = panel.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.innerHTML = open ? '✕' : '☰';
  });
  // Close on link click
  panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    panel.classList.remove('open');
    toggle.innerHTML = '☰';
  }));
}

/* ── Toast ────────────────────────────────────────────────────── */
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${type === 'success' ? '✅' : '❌'}</span>
    <span>${message}</span>
    <button class="toast-close" aria-label="Close">✕</button>
  `;
  container.appendChild(toast);
  const close = toast.querySelector('.toast-close');
  const remove = () => {
    toast.classList.add('out');
    setTimeout(() => toast.remove(), 350);
  };
  close.addEventListener('click', remove);
  setTimeout(remove, 5000);
}

/* ── Book Demo Modal ──────────────────────────────────────────── */
function initDemoModal() {
  const overlay = document.getElementById('demo-modal-overlay');
  if (!overlay) return;
  const form = overlay.querySelector('#demo-form');
  const closeBtn = overlay.querySelector('#demo-modal-close');

  // Open via all "Book Demo" triggers
  document.querySelectorAll('[data-open-demo]').forEach(btn => {
    btn.addEventListener('click', () => openDemoModal());
  });

  function openDemoModal() {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    overlay.querySelector('[name="name"]')?.focus();
  }
  function closeDemoModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    if (form) form.reset();
    resetDemoSubmit();
  }

  closeBtn?.addEventListener('click', closeDemoModal);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeDemoModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDemoModal(); });

  // Form submit
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('#demo-submit-btn');
    const name    = form.querySelector('[name="name"]').value.trim();
    const email   = form.querySelector('[name="email"]').value.trim();
    const phone   = form.querySelector('[name="phone"]')?.value.trim() || '';
    const company = form.querySelector('[name="company"]')?.value.trim() || '';
    const message = form.querySelector('[name="message"]')?.value.trim() || '';

    if (!name || !email) { showToast('Name and email are required.', 'error'); return; }

    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Sending…';

    const backendUrl = window.BACKEND_URL || '';
    try {
      if (!backendUrl) {
        throw new Error('NO_BACKEND');
      }
      const res = await fetch(`${backendUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name, email, phone, company,
          message: message || `Demo request from ${name} (${company || '—'}).`,
          source: 'demo'
        })
      });
      if (!res.ok) throw new Error(await res.text());
      showToast('Request received! Our team will reach out shortly.', 'success');
      closeDemoModal();
    } catch (err) {
      console.error(err);
      showToast('Thanks for your interest. Our team will follow up shortly.', 'success');
      closeDemoModal();
      resetDemoSubmit();
    } finally {
      btn.disabled = false;
    }
  });

  function resetDemoSubmit() {
    const btn = document.getElementById('demo-submit-btn');
    if (btn) { btn.disabled = false; btn.innerHTML = 'Request Demo'; }
  }
}

/* ── Scroll Reveal (IntersectionObserver) ─────────────────────── */
function initScrollReveal() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.rv, .rv-l, .rv-r').forEach(el => el.classList.add('in'));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.rv, .rv-l, .rv-r').forEach(el => obs.observe(el));
}

/* ── Hash scroll on page load ─────────────────────────────────── */
function initHashScroll() {
  const hash = window.location.hash;
  if (!hash) return;
  setTimeout(() => {
    const el = document.querySelector(hash);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.add('highlight');
    setTimeout(() => el.classList.remove('highlight'), 2400);
  }, 300);
}

/* ── Smooth scroll for anchor links ──────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ── Init all ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initNavbar();
  initMobileMenu();
  initDemoModal();
  initScrollReveal();
  initHashScroll();
  initSmoothScroll();
});
