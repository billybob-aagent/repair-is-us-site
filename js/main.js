document.addEventListener('DOMContentLoaded', () => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const toggle = document.querySelector('#menuToggle');
  const menu = document.querySelector('header .nav ul');
  if (toggle && menu) {
    toggle.addEventListener('click', () => menu.classList.toggle('open'));
  }

  // Hero/search forms redirect to directory with query
  const searchForms = document.querySelectorAll('form[data-search]');
  searchForms.forEach((f) => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = (f.querySelector('input[name="q"]')?.value || '').trim();
      const cat = (f.querySelector('select[name="category"]')?.value || '').trim();
      const url = new URL('directory.html', window.location.href);
      if (q) url.searchParams.set('q', q);
      if (cat) url.searchParams.set('category', cat);
      window.location.href = url.toString();
    });
  });
});