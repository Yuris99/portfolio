// Theme Toggle Logic
(function () {
  const STORAGE_KEY = 'yuris_theme';
  const root = document.documentElement;
  
  // Get preferred or saved theme
  function getInitialTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    if (savedTheme) {
      return savedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  const initialTheme = getInitialTheme();
  root.setAttribute('data-theme', initialTheme);

  window.addEventListener('DOMContentLoaded', () => {
    const toggleBtns = document.querySelectorAll('.theme-toggle');

    function updateThemeMeta(theme) {
      const meta = document.getElementById('meta-theme-color');
      if (meta) {
        meta.setAttribute('content', theme === 'dark' ? '#161616' : '#fbfbfa');
      }
    }

    function updateIcons(theme) {
      toggleBtns.forEach((btn) => {
        const isDark = theme === 'dark';
        const isEn = root.lang === 'en';
        const label = isEn
          ? (isDark ? 'Switch to light mode' : 'Switch to dark mode')
          : (isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
        btn.setAttribute('aria-label', label);
        btn.setAttribute('title', label);
      });
    }

    updateIcons(initialTheme);
    updateThemeMeta(initialTheme);

    toggleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const currentTheme = root.getAttribute('data-theme') || 'light';
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        root.setAttribute('data-theme', nextTheme);
        localStorage.setItem(STORAGE_KEY, nextTheme);
        updateIcons(nextTheme);
        updateThemeMeta(nextTheme);
      });
    });
  });
})();
