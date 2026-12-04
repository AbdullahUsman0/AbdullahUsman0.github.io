const themeButton = document.querySelector('.theme-button');
const themeColor = document.querySelector('meta[name="theme-color"]');

function syncTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  themeButton.title = themeButton.getAttribute('aria-label');
  themeColor.content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
}

syncTheme(document.documentElement.dataset.theme ?? 'light');
themeButton.hidden = false;
themeButton.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  syncTheme(next);
  try { localStorage.setItem('portfolio-theme', next); } catch { /* Keep the current view usable. */ }
});

const compactScreen = matchMedia('(max-width: 700px)');
const menu = document.querySelector('.menu-button');
const navigation = document.querySelector('#main-navigation');

function setMenu(expanded) {
  menu.setAttribute('aria-expanded', String(expanded));
  navigation.toggleAttribute('data-open', expanded);
  navigation.hidden = compactScreen.matches && !expanded;
}

function syncMenu() {
  const focusInNav = navigation.contains(document.activeElement);
  menu.hidden = !compactScreen.matches;
  setMenu(false);
  if (focusInNav && compactScreen.matches) menu.focus();
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!compactScreen.matches || !link) return;
  const destination = new URL(link.href);
  if (destination.pathname === location.pathname && destination.hash) {
    setMenu(false);
    document.querySelector(destination.hash)?.focus({preventScroll: true});
  }
});
menu.parentElement.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compactScreen.matches && !navigation.hidden) {
    setMenu(false);
    menu.focus();
  }
});
compactScreen.addEventListener('change', syncMenu);
syncMenu();

const filters = document.querySelector('[data-filters]');
if (filters) {
  const select = filters.querySelector('select');
  const groups = [...document.querySelectorAll('[data-project-group]')];
  const foundations = document.querySelector('[data-foundations]');
  const result = filters.querySelector('[data-filter-status]');

  function filterProjects() {
    let total = 0;
    for (const group of groups) {
      let count = 0;
      for (const item of group.querySelectorAll('[data-project]')) {
        item.hidden = select.value !== 'all' && !item.dataset.categories.split(' ').includes(select.value);
        if (!item.hidden) count += 1;
      }
      group.hidden = count === 0;
      total += count;
    }
    foundations.hidden = select.value !== 'all';
    result.textContent = `${total} ${total === 1 ? 'result' : 'results'}`;
  }

  function loadFilter() {
    const value = new URL(location.href).searchParams.get('focus');
    select.value = [...select.options].some(option => option.value === value) ? value : 'all';
    filterProjects();
  }

  select.addEventListener('change', () => {
    const url = new URL(location.href);
    if (select.value === 'all') url.searchParams.delete('focus');
    else url.searchParams.set('focus', select.value);
    history.replaceState(null, '', url);
    filterProjects();
  });
  addEventListener('popstate', loadFilter);
  loadFilter();
  filters.hidden = false;
}
