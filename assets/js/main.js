document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const navToggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => nav.classList.toggle('open'));
  }

  const filterButtons = document.querySelectorAll('[data-filter]');
  const items = document.querySelectorAll('.product-item');
  if (filterButtons.length && items.length) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const value = button.dataset.filter;
        filterButtons.forEach((b) => b.classList.remove('active'));
        button.classList.add('active');
        items.forEach((item) => {
          const show = value === 'all' || item.dataset.category === value;
          item.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  const form = document.querySelector('[data-contact-form]');
  const notice = document.querySelector('[data-form-notice]');
  if (form && notice) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      notice.classList.remove('is-error', 'is-success');
      notice.textContent = 'Sending your enquiry...';

      const button = form.querySelector('button[type="submit"]');
      const originalText = button ? button.textContent : '';
      if (button) {
        button.disabled = true;
        button.textContent = 'Sending...';
      }

      try {
        const payload = Object.fromEntries(new FormData(form).entries());
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const result = await response.json();
        if (!response.ok || !result.ok) {
          throw new Error(result.message || 'The enquiry could not be sent.');
        }

        notice.textContent = result.message || 'Thank you. Your enquiry has been sent successfully.';
        notice.classList.add('is-success');
        form.reset();
      } catch (error) {
        notice.textContent = error.message || 'The enquiry could not be sent. Please email admin26@1toklab.com directly.';
        notice.classList.add('is-error');
      } finally {
        if (button) {
          button.disabled = false;
          button.textContent = originalText;
        }
      }
    });
  }
});
