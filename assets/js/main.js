/**
 * Premium Online Coaching Platform - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initRTLToggle();
  initMobileMenu();
});

/**
 * Dark Mode / Light Mode Toggling
 */
function initThemeToggle() {
  const themeToggles = document.querySelectorAll('.js-theme-toggle');
  
  // Check local storage for preference
  const savedTheme = localStorage.getItem('premium-theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  } else if (!savedTheme && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    // Optionally default to OS preference
    // document.body.classList.add('dark-mode');
  }

  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      document.body.classList.toggle('dark-mode');
      
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('premium-theme', isDark ? 'dark' : 'light');
      
      // Update icons if necessary
      updateThemeIcons(isDark);
    });
  });
}

function updateThemeIcons(isDark) {
  // Logic to switch sun/moon icons
}

/**
 * RTL Toggling
 */
function initRTLToggle() {
  const rtlToggles = document.querySelectorAll('.js-rtl-toggle');
  
  rtlToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const html = document.documentElement;
      
      if (html.getAttribute('dir') === 'rtl') {
        html.setAttribute('dir', 'ltr');
      } else {
        html.setAttribute('dir', 'rtl');
      }
    });
  });
}

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
  const menuToggle = document.querySelector('.js-mobile-menu-toggle');
  const navMenu = document.querySelector('.js-nav-menu');
  
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      menuToggle.classList.toggle('active');
    });
  }
}

/**
 * Scroll to Top functionality
 */
function initScrollToTop() {
  const scrollTopBtn = document.querySelector('.js-scroll-top');
  
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    });
    
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

// Call initScrollToTop on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initScrollToTop();
});
