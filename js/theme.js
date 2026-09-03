/**
 * Rakshitha L U Portfolio - Theme Management Module
 * Handles Light/Dark mode toggling with localStorage persistence & system preference auto-detection.
 */

const ThemeManager = (() => {
  const THEME_STORAGE_KEY = 'rakshitha_portfolio_theme';
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const themeIcon = document.getElementById('theme-toggle-icon');
  const themeText = document.getElementById('theme-toggle-text');

  const getSystemPreference = () => {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const getSavedTheme = () => {
    return localStorage.getItem(THEME_STORAGE_KEY) || getSystemPreference();
  };

  const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    updateUI(theme);
  };

  const updateUI = (theme) => {
    const isDark = theme === 'dark';
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      themeToggleBtn.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
    }
    
    if (themeIcon) {
      themeIcon.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    }

    if (themeText) {
      themeText.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    }
  };

  const init = () => {
    const initialTheme = getSavedTheme();
    setTheme(initialTheme);

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
      });
    }

    // Listen for OS system preference changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem(THEME_STORAGE_KEY)) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    });
  };

  return { init, setTheme };
})();

document.addEventListener('DOMContentLoaded', ThemeManager.init);
