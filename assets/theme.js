// Run before the stylesheet so the first paint uses the selected palette.
(() => {
  const key = 'dab-theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const valid = value => value === 'light' || value === 'dark' ? value : null;
  let choice = null;
  let button;
  try { choice = valid(localStorage.getItem(key)); } catch {}

  function render() {
    const theme = choice || (system.matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    if (button) {
      button.setAttribute('aria-pressed', String(theme === 'dark'));
      button.title = theme === 'dark' ? 'Gunakan mode terang' : 'Gunakan mode gelap';
    }
  }
  render();
  system.addEventListener('change', render);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      choice = valid(event.newValue);
      render();
    }
  });
  document.addEventListener('DOMContentLoaded', () => {
    button = document.getElementById('theme');
    button.addEventListener('click', () => {
      choice = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      render();
      try { localStorage.setItem(key, choice); } catch { /* Use this tab only. */ }
    });
    render();
    button.hidden = false;
  });
})();
