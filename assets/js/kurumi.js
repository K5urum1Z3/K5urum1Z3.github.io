(() => {
  const byId = id => document.getElementById(id);
  const header = document.querySelector('.site-header');
  const menu = byId('menu-toggle');
  const theme = byId('theme-toggle');
  const root = document.documentElement;

  function setTheme(value) {
    root.dataset.theme = value;
    const label = value === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    theme.setAttribute('aria-label', label);
    theme.title = label;
  }

  setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
  theme.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    try {
      localStorage.setItem('kurumi-theme', root.dataset.theme);
    } catch {
      // The toggle still works when the browser disables storage.
    }
  });

  function setMenu(open) {
    header.classList.toggle('menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }

  menu.addEventListener('click', event => {
    const open = !header.classList.contains('menu-open');
    setMenu(open);
    if (open && event.detail === 0) document.querySelector('#site-links a')?.focus();
  });
  document.addEventListener('focusin', event => {
    if (!header.contains(event.target) && header.classList.contains('menu-open')) setMenu(false);
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) && header.classList.contains('menu-open')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.classList.contains('menu-open')) {
      setMenu(false);
      menu.focus();
    }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', () => setMenu(false));

  const sections = [...document.querySelectorAll('#site-links > a')]
    .map(link => ({ link, section: byId(link.hash.slice(1)) }))
    .filter(item => item.section);
  let active;

  function updateNavigation() {
    if (!sections.length) return;
    const top = header.offsetHeight;
    let current = sections[0];
    for (const item of sections) {
      if (item.section.getBoundingClientRect().top <= top + 80) current = item;
    }
    // Short final sections can share the same scroll position.
    if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
      current = sections.find(({ link, section }) =>
        location.hash === link.hash && section.getBoundingClientRect().top >= top - 2
      ) || sections[sections.length - 1];
    }
    if (current === active) return;
    active = current;
    for (const item of sections) {
      if (item === current) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    }
  }
  for (const event of ['scroll', 'resize', 'load', 'hashchange']) {
    window.addEventListener(event, updateNavigation);
  }
  updateNavigation();

  const dialog = byId('site-search');
  const input = byId('search-input');
  const results = byId('search-results');
  const status = byId('search-status');
  const normalize = text => text.trim().replace(/\s+/g, ' ');
  const index = [...document.querySelectorAll('main [data-search][id]')].map(item => ({
    id: item.id,
    label: item.dataset.search,
    text: normalize(item.innerText)
  }));

  function search() {
    const query = normalize(input.value).toLowerCase();
    results.replaceChildren();
    for (const { id, label, text } of index) {
      const match = text.toLowerCase().indexOf(query);
      if (match < 0 && !label.toLowerCase().includes(query)) continue;
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = '#' + id;
      link.textContent = label;
      if (query && match >= 0 && !label.toLowerCase().includes(query)) {
        const snippet = document.createElement('small');
        const start = Math.max(match - 35, 0);
        const end = match + query.length + 70;
        snippet.textContent = (start ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
        link.append(snippet);
      }
      li.append(link);
      results.append(li);
    }
    const count = results.childElementCount;
    status.textContent = !query ? 'Jump to a section' : !count ? 'No results found.' :
      count === 1 ? '1 result' : count + ' results';
  }

  byId('search-toggle').addEventListener('click', () => {
    input.value = '';
    search();
    dialog.showModal();
    input.focus();
  });
  input.addEventListener('input', search);
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      event.preventDefault();
      results.querySelector('a')?.click();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
    }
  });
  byId('search-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target.closest('#search-results a')) dialog.close();
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
})();
