// ===== PORTFOLIO JAVASCRIPT — COMPLETE & OPTIMIZED =====
document.addEventListener('DOMContentLoaded', () => {

  // ===== PRELOADER HANDLING =====
  const preloader = document.getElementById('preloader');
  const preloaderFill = document.querySelector('.preloader-bar-fill');
  
  if (preloader) {
    // Simulated progress bar filling for smooth visual feedback
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 15) + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
      }
      if (preloaderFill) preloaderFill.style.width = progress + '%';
    }, 80);

    window.addEventListener('load', () => {
      clearInterval(interval);
      if (preloaderFill) preloaderFill.style.width = '100%';
      
      setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
        // Enable scroll reveal after preloader finishes
        triggerReveals();
      }, 500);
    });

    // Fallback if window load takes too long
    setTimeout(() => {
      clearInterval(interval);
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';
      triggerReveals();
    }, 3000);
  }

  // ===== TOAST NOTIFICATION UTILITY =====
  const toast = document.getElementById('toast');
  
  function showToast(message, type = 'success') {
    if (!toast) return;
    toast.textContent = message;
    
    // Reset toast classes
    toast.className = 'toast';
    
    // Add status specific class
    if (type === 'success') toast.classList.add('success');
    if (type === 'error') toast.classList.add('error');
    if (type === 'info') toast.classList.add('info');
    
    toast.classList.add('show');
    
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // ===== THEME TOGGLE (LIGHT / DARK MODE) =====
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
  const currentTheme = localStorage.getItem('theme');

  // Set initial state
  if (currentTheme === 'light') {
    document.body.classList.add('light-theme');
    if (themeIcon) {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      
      let theme = 'dark';
      if (document.body.classList.contains('light-theme')) {
        theme = 'light';
        if (themeIcon) {
          themeIcon.classList.remove('fa-moon');
          themeIcon.classList.add('fa-sun');
        }
        showToast('☀️ Switched to Light Theme', 'info');
      } else {
        if (themeIcon) {
          themeIcon.classList.remove('fa-sun');
          themeIcon.classList.add('fa-moon');
        }
        showToast('🌙 Switched to Dark Theme', 'info');
      }
      localStorage.setItem('theme', theme);
    });
  }

  // ===== SCROLL PROGRESS BAR =====
  const scrollProgress = document.getElementById('scrollProgress');

  function updateScrollProgress() {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';
  }

  // ===== PARTICLES BACKGROUND =====
  const particlesContainer = document.getElementById('particles');

  function createParticles() {
    if (!particlesContainer) return;
    const count = window.innerWidth < 768 ? 10 : 25;
    particlesContainer.innerHTML = '';
    
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 8 + 's';
      particle.style.animationDuration = (Math.random() * 6 + 6) + 's';
      
      const colors = ['#3b82f6', '#06b6d4', '#8b5cf6', '#10b981', '#f59e0b'];
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];
      
      const size = (Math.random() * 3 + 1) + 'px';
      particle.style.width = size;
      particle.style.height = size;
      
      particlesContainer.appendChild(particle);
    }
  }

  createParticles();

  // ===== CURSOR GLOW (pointer devices only) =====
  const cursorGlow = document.getElementById('cursorGlow');
  const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

  function handleCursorGlow(e) {
    if (cursorGlow) {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
    }
  }

  function updateCursorGlow() {
    if (pointerQuery.matches && cursorGlow) {
      cursorGlow.style.display = 'block';
      document.addEventListener('mousemove', handleCursorGlow);
    } else if (cursorGlow) {
      cursorGlow.style.display = 'none';
      document.removeEventListener('mousemove', handleCursorGlow);
    }
  }

  updateCursorGlow();
  pointerQuery.addEventListener('change', updateCursorGlow);

  // ===== NAVBAR SCROLL SPY & BACK TO TOP =====
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a:not(.nav-resume-btn)');

  function handleScroll() {
    const scrollY = window.scrollY;

    // Navbar background class
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 50);
    }

    // Back to top visible class
    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 500);
    }

    // Scroll progress line
    updateScrollProgress();

    // Scroll Spy active nav links
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 130;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentSection) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Trigger initial execution

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== MOBILE MENU DRAW COMPONENT =====
  const menuToggle = document.getElementById('menuToggle');
  const navLinksContainer = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  function toggleMenu() {
    if (!navLinksContainer || !menuToggle || !navOverlay) return;
    const isOpen = navLinksContainer.classList.toggle('open');
    menuToggle.classList.toggle('active');
    navOverlay.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (menuToggle) menuToggle.addEventListener('click', toggleMenu);
  if (navOverlay) navOverlay.addEventListener('click', toggleMenu);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinksContainer && navLinksContainer.classList.contains('open')) {
      toggleMenu();
    }
  });

  if (navLinksContainer) {
    navLinksContainer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (navLinksContainer.classList.contains('open')) {
          toggleMenu();
        }
      });
    });
  }

  // ===== TYPED HERO TEXT EFFECT =====
  const typedTextElement = document.getElementById('typedText');
  const titles = [
    'Software Engineer',
    'Full Stack Developer',
    'Backend Engineer',
    'Java Developer',
    'DSA Enthusiast'
  ];
  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function typeEffect() {
    if (!typedTextElement) return;
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      typedTextElement.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40;
    } else {
      typedTextElement.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 90;
    }

    if (!isDeleting && charIndex === currentTitle.length) {
      isDeleting = true;
      typeSpeed = 2200; // Pause at end
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typeSpeed = 500; // Pause before typing
    }

    setTimeout(typeEffect, typeSpeed);
  }

  typeEffect();

  // ===== COUNTER ANIMATION (STATS) =====
  function animateCounter(counter) {
    if (counter.dataset.animated) return;
    counter.dataset.animated = 'true';

    const target = parseInt(counter.dataset.count);
    const suffix = counter.dataset.suffix || '';
    const duration = 2000;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      counter.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target + suffix;
      }
    }

    requestAnimationFrame(updateCounter);
  }

  // ===== INTERSECTION OBSERVER FOR REVEALS =====
  function triggerReveals() {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const parent = entry.target.parentElement;
          const siblings = parent ? Array.from(parent.querySelectorAll('.reveal, .reveal-left, .reveal-right')) : [];
          const index = siblings.indexOf(entry.target);
          const delay = Math.min(index * 0.08, 0.4);
          
          entry.target.style.transitionDelay = delay + 's';
          entry.target.classList.add('active');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
      revealObserver.observe(el);
    });
  }

  // ===== COUNTER OBSERVER =====
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2
  });

  document.querySelectorAll('[data-count]').forEach(counter => {
    counterObserver.observe(counter);
  });

  // ===== SKILL PROGRESS BAR OBSERVER =====
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fillBar = entry.target.querySelector('.skill-progress-bar-fill');
        if (fillBar) {
          const targetWidth = fillBar.dataset.width || '0%';
          fillBar.style.width = targetWidth;
        }
        skillObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -20px 0px'
  });

  document.querySelectorAll('.skill-progress-item').forEach(item => {
    skillObserver.observe(item);
  });

  // ===== PROJECT SEARCH & FILTER LOGIC =====
  const projectSearchInput = document.getElementById('projectSearch');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  let activeCategory = 'all';
  let searchQuery = '';

  function filterProjects() {
    projectCards.forEach(card => {
      const categories = card.dataset.categories ? card.dataset.categories.split(',') : [];
      const title = card.querySelector('.project-title').textContent.toLowerCase();
      const desc = card.querySelector('.project-description').textContent.toLowerCase();
      const techTags = Array.from(card.querySelectorAll('.tech-tag')).map(el => el.textContent.toLowerCase());
      
      const matchesCategory = activeCategory === 'all' || categories.includes(activeCategory);
      
      const matchesSearch = searchQuery === '' || 
                            title.includes(searchQuery) || 
                            desc.includes(searchQuery) ||
                            techTags.some(tag => tag.includes(searchQuery));

      if (matchesCategory && matchesSearch) {
        card.classList.remove('hidden');
        // Small transition fade in helper
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 30);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        // Prevent layout issues by hiding after transition
        setTimeout(() => {
          card.classList.add('hidden');
        }, 150);
      }
    });
  }

  if (projectSearchInput) {
    projectSearchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterProjects();
    });
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.filter;
      filterProjects();
    });
  });

  // ===== GITHUB CONTRIBUTION GRID GENERATION =====
  const contributionGrid = document.getElementById('contributionGrid');

  function createContributionGrid() {
    if (!contributionGrid) return;
    const weeks = window.innerWidth < 768 ? 24 : 45;
    const days = 7;
    contributionGrid.innerHTML = '';

    for (let w = 0; w < weeks; w++) {
      for (let d = 0; d < days; d++) {
        const cell = document.createElement('div');
        cell.classList.add('contribution-cell');
        const rand = Math.random();
        
        // Custom distribution matching realistic commit grids
        if (rand > 0.60) cell.classList.add('level-1');
        if (rand > 0.76) cell.classList.add('level-2');
        if (rand > 0.88) cell.classList.add('level-3');
        if (rand > 0.94) cell.classList.add('level-4');
        
        contributionGrid.appendChild(cell);
      }
    }
  }

  createContributionGrid();
  
  // Handle resize grid resizing
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      createParticles();
      createContributionGrid();
    }, 250);
  });

  // ===== CONTACT FORM VALIDATION & INTERACTION =====
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameVal = document.getElementById('name').value.trim();
      const emailVal = document.getElementById('email').value.trim();
      const msgVal = document.getElementById('message').value.trim();
      
      if (!nameVal || !emailVal || !msgVal) {
        showToast('❌ Please fill in all required fields.', 'error');
        return;
      }
      
      // Basic email regex validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        showToast('❌ Please provide a valid email address.', 'error');
        return;
      }

      // Success
      showToast('🚀 Thank you! Message sent successfully.', 'success');
      contactForm.reset();
    });
  }

  // ===== COPY EMAIL UTILITY =====
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = 'anubhavag128@gmail.com'; // Change to user email if customized
      
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email)
          .then(() => {
            showToast('📋 Email copied to clipboard!', 'success');
          })
          .catch(() => {
            fallbackCopyEmail(email);
          });
      } else {
        fallbackCopyEmail(email);
      }
    });
  }

  function fallbackCopyEmail(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed'; // Avoid scrolling to bottom
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      showToast('📋 Email copied to clipboard!', 'success');
    } catch (err) {
      showToast('❌ Failed to copy email.', 'error');
    }
    document.body.removeChild(textArea);
  }

  // ===== RESUME DOWNLOAD & PREVIEW ACTIONS =====
  function handleResumeClick(e) {
    e.preventDefault();
    showToast('📄 Opening resume document preview...', 'info');
    
    // Simulate opening resume PDF in new tab
    const pdfUrl = 'assets/resume/resume.pdf';
    setTimeout(() => {
      window.open(pdfUrl, '_blank');
    }, 600);
  }

  // Setup click listeners for resume interactions
  const resumeBtn = document.getElementById('resumeBtn');
  const downloadResumeBtn = document.getElementById('downloadResumeBtn');
  const contactResumeBtn = document.getElementById('contactResumeBtn');
  const viewResumeBtn = document.getElementById('viewResumeBtn');
  const mainDownloadResumeBtn = document.getElementById('mainDownloadResumeBtn');

  if (resumeBtn) resumeBtn.addEventListener('click', handleResumeClick);
  if (downloadResumeBtn) downloadResumeBtn.addEventListener('click', handleResumeClick);
  if (contactResumeBtn) contactResumeBtn.addEventListener('click', handleResumeClick);
  if (viewResumeBtn) viewResumeBtn.addEventListener('click', handleResumeClick);
  if (mainDownloadResumeBtn) mainDownloadResumeBtn.addEventListener('click', handleResumeClick);

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Execute scroll reveals on DOM load fallback
  setTimeout(() => {
    if (preloader && (preloader.style.opacity === '' || preloader.style.opacity === '1')) {
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';
      triggerReveals();
    }
  }, 1200);

});
