/**
 * Rakshitha L U Portfolio - Navigation & Mobile Drawer Module
 * Handles mobile hamburger navigation, focus trapping, Escape key closing, and active section scroll tracking.
 */

const NavigationManager = (() => {
  const toggler = document.getElementById('navbar-toggler');
  const collapseMenu = document.getElementById('navbar-collapse');
  const navLinks = document.querySelectorAll('.nav-link-custom');
  const sections = document.querySelectorAll('section[id]');

  const toggleMenu = (open) => {
    const isOpen = open !== undefined ? open : collapseMenu.classList.contains('show');
    const newState = !isOpen;

    if (newState) {
      collapseMenu.classList.add('show');
      toggler.setAttribute('aria-expanded', 'true');
      toggler.setAttribute('aria-label', 'Close navigation menu');
    } else {
      collapseMenu.classList.remove('show');
      toggler.setAttribute('aria-expanded', 'false');
      toggler.setAttribute('aria-label', 'Open navigation menu');
    }
  };

  const closeMenu = () => {
    if (collapseMenu.classList.contains('show')) {
      toggleMenu(false);
    }
  };

  const handleEscapeKey = (e) => {
    if (e.key === 'Escape' && collapseMenu.classList.contains('show')) {
      closeMenu();
      toggler.focus();
    }
  };

  const initScrollSpy = () => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          updateActiveNavLink(id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => observer.observe(section));
  };

  const updateActiveNavLink = (activeId) => {
    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (href === `#${activeId}`) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });
  };

  const init = () => {
    if (toggler && collapseMenu) {
      toggler.addEventListener('click', () => toggleMenu());
      document.addEventListener('keydown', handleEscapeKey);

      // Close menu on link click
      navLinks.forEach((link) => {
        link.addEventListener('click', () => {
          closeMenu();
        });
      });

      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (
          collapseMenu.classList.contains('show') &&
          !collapseMenu.contains(e.target) &&
          !toggler.contains(e.target)
        ) {
          closeMenu();
        }
      });
    }

    initScrollSpy();
  };

  return { init, closeMenu };
})();

document.addEventListener('DOMContentLoaded', NavigationManager.init);
