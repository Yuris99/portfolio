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
        meta.setAttribute('content', theme === 'dark' ? '#090d16' : '#ffffff');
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

    // Email Copy & Toast Notification
    const copyBtns = document.querySelectorAll('.js-copy-email');
    const toast = document.getElementById('toast');
    let toastTimeout = null;

    function showToast(message) {
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add('show');
      
      if (toastTimeout) clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
      }, 2500);
    }

    copyBtns.forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        const email = btn.getAttribute('data-email') || 'mose1207@gmail.com';
        const isEn = document.documentElement.lang === 'en';
        
        try {
          await navigator.clipboard.writeText(email);
          showToast(isEn ? 'Email address copied.' : '이메일 주소를 복사했습니다.');
        } catch (err) {
          // Fallback
          const tempInput = document.createElement('input');
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
          showToast(isEn ? 'Email address copied.' : '이메일 주소를 복사했습니다.');
        }
      });
    });

    // Scroll Reveal Animation via Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      });

      revealElements.forEach((el) => observer.observe(el));
    } else {
      // Fallback
      revealElements.forEach((el) => el.classList.add('visible'));
    }
  });
})();
