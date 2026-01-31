/**
 * AI Prompt Guide - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', function() {
  // Theme toggle functionality
  initThemeToggle();
  
  // Mobile menu toggle
  initMobileMenu();
  
  // Sidebar section toggle
  initSidebarToggle();
  
  // Table of contents generation
  initTableOfContents();
  
  // Copy button for prompts
  initCopyButtons();
  
  // Active link highlighting
  highlightActiveLink();
});

/**
 * Theme Toggle (Light/Dark Mode)
 */
function initThemeToggle() {
  const themeToggle = document.querySelector('.theme-toggle');
  const html = document.documentElement;
  
  // Check for saved theme preference or default to light
  const savedTheme = localStorage.getItem('theme') || 'light';
  html.setAttribute('data-theme', savedTheme);
  
  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      const currentTheme = html.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      
      html.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      
      // Update icon
      updateThemeIcon(newTheme);
    });
    
    // Set initial icon
    updateThemeIcon(savedTheme);
  }
}

function updateThemeIcon(theme) {
  const themeToggle = document.querySelector('.theme-toggle');
  if (!themeToggle) return;
  
  if (theme === 'dark') {
    themeToggle.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    `;
  } else {
    themeToggle.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    `;
  }
}

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const sidebar = document.getElementById('sidebar');
  
  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', function() {
      sidebar.classList.toggle('open');
      
      // Toggle aria-expanded
      const isOpen = sidebar.classList.contains('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });
    
    // Close sidebar when clicking outside
    document.addEventListener('click', function(e) {
      if (sidebar.classList.contains('open') && 
          !sidebar.contains(e.target) && 
          !menuToggle.contains(e.target)) {
        sidebar.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

/**
 * Sidebar Section Toggle
 */
function initSidebarToggle() {
  const headings = document.querySelectorAll('.sidebar-heading');
  
  headings.forEach(function(heading) {
    heading.addEventListener('click', function() {
      const targetId = this.getAttribute('data-toggle');
      const targetList = document.getElementById(targetId);
      
      if (targetList) {
        this.classList.toggle('collapsed');
        targetList.classList.toggle('collapsed');
      }
    });
  });
  
  // Also handle nested nav items
  const nestedItems = document.querySelectorAll('.nav-item.has-children > .nav-link');
  
  nestedItems.forEach(function(link) {
    link.addEventListener('click', function(e) {
      // Only toggle if clicking the link itself, not following it
      if (e.target === this) {
        e.preventDefault();
        this.parentElement.classList.toggle('collapsed');
      }
    });
  });
}

/**
 * Table of Contents Generation
 */
function initTableOfContents() {
  const tocContainer = document.getElementById('toc');
  const content = document.querySelector('.page-content');
  
  if (!tocContainer || !content) return;
  
  const headings = content.querySelectorAll('h2, h3');
  
  if (headings.length === 0) {
    const wrapper = document.querySelector('.toc-wrapper');
    if (wrapper) wrapper.style.display = 'none';
    return;
  }
  
  headings.forEach(function(heading, index) {
    // Ensure heading has an ID
    if (!heading.id) {
      heading.id = 'section-' + index;
    }
    
    const li = document.createElement('li');
    const a = document.createElement('a');
    
    a.href = '#' + heading.id;
    a.textContent = heading.textContent;
    
    if (heading.tagName === 'H3') {
      a.classList.add('toc-h3');
    }
    
    li.appendChild(a);
    tocContainer.appendChild(li);
  });
  
  // Highlight current section on scroll
  window.addEventListener('scroll', debounce(function() {
    highlightTocOnScroll(headings);
  }, 100));
}

function highlightTocOnScroll(headings) {
  const scrollPos = window.scrollY + 100;
  
  headings.forEach(function(heading) {
    const section = heading;
    const link = document.querySelector('.toc-list a[href="#' + heading.id + '"]');
    
    if (link) {
      if (section.offsetTop <= scrollPos) {
        document.querySelectorAll('.toc-list a').forEach(function(a) {
          a.classList.remove('active');
        });
        link.classList.add('active');
      }
    }
  });
}

/**
 * Copy Button for Prompts
 */
function initCopyButtons() {
  const copyButtons = document.querySelectorAll('.prompt-copy-btn');
  
  copyButtons.forEach(function(btn) {
    btn.addEventListener('click', function() {
      const promptCard = this.closest('.prompt-card');
      const promptContent = promptCard.querySelector('.prompt-content');
      
      if (promptContent) {
        navigator.clipboard.writeText(promptContent.textContent.trim())
          .then(function() {
            btn.textContent = 'Copied!';
            setTimeout(function() {
              btn.textContent = 'Copy Prompt';
            }, 2000);
          })
          .catch(function(err) {
            console.error('Failed to copy:', err);
          });
      }
    });
  });
}

/**
 * Highlight Active Navigation Link
 */
function highlightActiveLink() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(function(link) {
    const href = link.getAttribute('href');
    if (href && currentPath.includes(href) && href !== '/') {
      link.classList.add('active');
      
      // Expand parent sections if collapsed
      let parent = link.parentElement;
      while (parent) {
        if (parent.classList.contains('nav-list') && parent.classList.contains('collapsed')) {
          parent.classList.remove('collapsed');
          const heading = document.querySelector('[data-toggle="' + parent.id + '"]');
          if (heading) heading.classList.remove('collapsed');
        }
        if (parent.classList.contains('nav-item') && parent.classList.contains('has-children')) {
          parent.classList.remove('collapsed');
        }
        parent = parent.parentElement;
      }
    }
  });
}

/**
 * Utility: Debounce function
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction() {
    const context = this;
    const args = arguments;
    const later = function() {
      clearTimeout(timeout);
      func.apply(context, args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
