/**
 * Rakshitha L U Portfolio - Global Accessibility Utilities
 * Manages skip link navigation focus, global announcer, and focus ring management.
 */

const AccessibilityHelper = (() => {
  const skipLink = document.querySelector('.skip-link');
  const mainContent = document.getElementById('main-content');

  const initSkipLink = () => {
    if (skipLink && mainContent) {
      skipLink.addEventListener('click', (e) => {
        e.preventDefault();
        mainContent.setAttribute('tabindex', '-1');
        mainContent.focus();
        mainContent.scrollIntoView({ behavior: 'smooth' });
      });
    }
  };

  const initBackToTop = () => {
    const backToTopBtn = document.getElementById('back-to-top-btn');
    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        const heroHeading = document.querySelector('h1');
        if (heroHeading) {
          heroHeading.setAttribute('tabindex', '-1');
          heroHeading.focus();
        }
      });
    }
  };

  const init = () => {
    initSkipLink();
    initBackToTop();
  };

  return { init };
})();

document.addEventListener('DOMContentLoaded', AccessibilityHelper.init);
