// ===== PORTFOLIO JAVASCRIPT =====
document.addEventListener('DOMContentLoaded', () => {

  // ===== PARTICLES =====
  const particlesContainer = document.getElementById('particles');
  function createParticles() {
    // Fewer particles on mobile for performance
    const count = window.innerWidth < 768 ? 12 : 30;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 8 + 's';
      particle.style.animationDuration = (Math.random() * 6 + 6) + 's';
      const colors = ['#6c63ff', '#00d4ff', '#ff6b9d', '#00e88f', '#ff9f43'];
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];
      particle.style.width = (Math.random() * 3 + 1) + 'px';
      particle.style.height = particle.style.width;
      particlesContainer.appendChild(particle);
    }
  }
  createParticles();

  // ===== CURSOR GLOW (pointer devices only) =====
  const cursorGlow = document.getElementById('cursorGlow');
  const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

  function handleCursorGlow(e) {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  }

  function updateCursorGlow() {
    if (pointerQuery.matches) {
      cursorGlow.style.display = 'block';
      document.addEventListener('mousemove', handleCursorGlow);
    } else {
      cursorGlow.style.display = 'none';
      document.removeEventListener('mousemove', handleCursorGlow);
    }
  }

  updateCursorGlow();
  pointerQuery.addEventListener('change', updateCursorGlow);

  // ===== NAVBAR SCROLL =====
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a:not(.nav-resume-btn)');

  function handleScroll() {
    const scrollY = window.scrollY;

    // Navbar background
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top
    if (scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }

    // Active nav link
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', handleScroll);

  // Back to top click
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===== MOBILE MENU =====
  const menuToggle = document.getElementById('menuToggle');
  const navLinksContainer = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  function toggleMenu() {
    const isOpen = navLinksContainer.classList.toggle('open');
    menuToggle.classList.toggle('active');
    navOverlay.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  menuToggle.addEventListener('click', toggleMenu);
  navOverlay.addEventListener('click', toggleMenu);

  // Close menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinksContainer.classList.contains('open')) {
      toggleMenu();
    }
  });

  navLinksContainer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinksContainer.classList.contains('open')) {
        toggleMenu();
      }
    });
  });

  // ===== TYPED TEXT EFFECT =====
  const typedTextElement = document.getElementById('typedText');
  const titles = [
    'DSA Enthusiast',
    'Backend Developer',
    'Problem Solver',
    'Software Engineer',
    'Tech Explorer'
  ];
  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function typeEffect() {
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      typedTextElement.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 50;
    } else {
      typedTextElement.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentTitle.length) {
      isDeleting = true;
      typeSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typeSpeed = 400; // Pause before typing
    }

    setTimeout(typeEffect, typeSpeed);
  }

  typeEffect();

  // ===== COUNTER ANIMATION =====
  function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
      if (counter.dataset.animated) return;

      const rect = counter.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        counter.dataset.animated = 'true';
        const target = parseInt(counter.dataset.count);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        function updateCounter() {
          current += increment;
          if (current >= target) {
            counter.textContent = target + '+';
            return;
          }
          counter.textContent = Math.floor(current) + '+';
          requestAnimationFrame(updateCounter);
        }
        updateCounter();
      }
    });
  }

  // ===== SKILL BAR ANIMATION =====
  function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    skillBars.forEach(bar => {
      if (bar.dataset.animated) return;

      const rect = bar.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        bar.dataset.animated = 'true';
        const width = bar.dataset.width;
        setTimeout(() => {
          bar.style.width = width + '%';
        }, 200);
      }
    });
  }

  // ===== SCROLL REVEAL ANIMATIONS =====
  function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    reveals.forEach((el, i) => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight - 80) {
        el.style.transitionDelay = (i % 3) * 0.1 + 's';
        el.classList.add('active');
      }
    });
  }

  // Combined scroll handler for animations
  function onScrollAnimations() {
    revealOnScroll();
    animateSkillBars();
    animateCounters();
  }

  window.addEventListener('scroll', onScrollAnimations);
  // Trigger once on load
  onScrollAnimations();

  // ===== GITHUB CONTRIBUTION GRID =====
  const contributionGrid = document.getElementById('contributionGrid');
  function createContributionGrid() {
    // Fewer weeks on mobile to prevent overflow
    const weeks = window.innerWidth < 768 ? 26 : 52;
    const days = 7;

    for (let w = 0; w < weeks; w++) {
      for (let d = 0; d < days; d++) {
        const cell = document.createElement('div');
        cell.classList.add('contribution-cell');
        const rand = Math.random();
        if (rand > 0.7) cell.classList.add('level-1');
        if (rand > 0.8) cell.classList.add('level-2');
        if (rand > 0.9) cell.classList.add('level-3');
        if (rand > 0.95) cell.classList.add('level-4');
        contributionGrid.appendChild(cell);
      }
    }
  }
  createContributionGrid();

  // ===== CONTACT FORM =====
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toast');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Show toast
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);

    contactForm.reset();
  });

  // ===== DOWNLOAD RESUME =====
  const resumeBtn = document.getElementById('resumeBtn');
  resumeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    // Show toast since there's no actual resume file yet
    toast.textContent = '📄 Resume download will be available soon!';
    toast.style.borderColor = 'var(--accent-primary)';
    toast.style.color = 'var(--accent-primary)';
    toast.style.boxShadow = '0 8px 32px rgba(108, 99, 255, 0.2)';
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
      // Reset toast
      setTimeout(() => {
        toast.textContent = '✅ Message sent successfully!';
        toast.style.borderColor = '';
        toast.style.color = '';
        toast.style.boxShadow = '';
      }, 400);
    }, 3000);
  });

  // ===== SMOOTH SCROLL FOR ALL ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      if (this.getAttribute('href') === '#') return;
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== INTERSECTION OBSERVER FOR PERFORMANCE =====
  if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const imgObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          imgObserver.unobserve(img);
        }
      });
    });
    lazyImages.forEach(img => imgObserver.observe(img));
  }

});
