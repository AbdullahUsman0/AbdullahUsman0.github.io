document.documentElement.classList.add('has-js');

try {
  const theme = localStorage.getItem('portfolio-theme');
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
} catch {
  // Storage can be unavailable in private and embedded browsing contexts.
}
