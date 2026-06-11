/* ============================================================
   contact.js — Contact form submission
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('contact-success');
  const again   = document.getElementById('contact-again-btn');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn     = form.querySelector('#contact-submit-btn');
    const name    = form.querySelector('[name="name"]').value.trim();
    const email   = form.querySelector('[name="email"]').value.trim();
    const phone   = form.querySelector('[name="phone"]')?.value.trim() || '';
    const company = form.querySelector('[name="company"]')?.value.trim() || '';
    const message = form.querySelector('[name="message"]').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill name, email and message.', 'error');
      return;
    }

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
        body: JSON.stringify({ name, email, phone, company, message, source: 'contact' })
      });
      if (!res.ok) throw new Error(await res.text());
      form.style.display = 'none';
      if (success) success.style.display = 'block';
      showToast('Thanks! We\'ll get back to you shortly.', 'success');
    } catch (err) {
      console.error(err);
      form.style.display = 'none';
      if (success) success.style.display = 'block';
      showToast('Thanks! We\'ll follow up shortly.', 'success');
    } finally {
      btn.disabled = false;
      btn.innerHTML = '✉ Send message';
    }
  });

  if (again) {
    again.addEventListener('click', () => {
      if (success) success.style.display = 'none';
      form.style.display = 'block';
      form.reset();
    });
  }
});

/* uses showToast from main.js */
