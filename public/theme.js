const KEY = 'todo-theme';
const THEMES = new Set(['light', 'dark']);

export function createTheme({ getStorage = () => localStorage, prefersDark = () => matchMedia('(prefers-color-scheme: dark)').matches } = {}) {
  function current() {
    try {
      const saved = getStorage().getItem(KEY);
      if (THEMES.has(saved)) return saved;
    } catch {
      // Storage can be disabled; use the system preference instead.
    }
    try {
      return prefersDark() ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  }

  let theme = current();
  return {
    get current() { return theme; },
    set(next) {
      if (!THEMES.has(next)) return theme;
      theme = next;
      try {
        getStorage().setItem(KEY, theme);
      } catch {
        // The selected theme still applies for this page load.
      }
      return theme;
    },
    toggle() {
      return this.set(theme === 'dark' ? 'light' : 'dark');
    },
  };
}
