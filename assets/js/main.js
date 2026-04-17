const toggle = document.querySelector('[data-menu-toggle]');
const nav = document.querySelector('[data-nav]');
if (toggle && nav) {
  toggle.addEventListener('click', () => nav.classList.toggle('show'));
}

const form = document.querySelector('[data-contact-form]');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const notice = document.querySelector('[data-form-notice]');
    if (notice) {
      notice.style.display = 'block';
      notice.textContent = 'This demo form is currently local only. Connect it to your email service, Formspree, or backend endpoint before public launch.';
    }
    form.reset();
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
