(() => {
  const bar = document.querySelector('[data-catalog-filters]');
  if (!bar) return;
  const filters = [...bar.querySelectorAll('button[data-filter]')];
  const sections = [...document.querySelectorAll('[data-catalog-category]')];
  const status = document.querySelector('#catalog-status');
  const apply = (value) => {
    if (!filters.some(button => button.dataset.filter === value)) value = 'all';
    for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.filter === value));
    for (const section of sections) section.hidden = value !== 'all' && section.dataset.catalogCategory !== value;
    if (status) status.textContent = value === 'all' ? 'সব সংগ্রহ দেখানো হচ্ছে।' : filters.find(button => button.dataset.filter === value).textContent.trim() + ' দেখানো হচ্ছে।';
  };
  bar.hidden = false;
  filters.forEach(button => button.addEventListener('click', () => apply(button.dataset.filter)));
  apply('all');
})();
