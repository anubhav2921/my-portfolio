// ===== HERO SECTION 3D PARALLAX & ANIMATION =====
document.addEventListener('DOMContentLoaded', () => {

  const heroSection = document.getElementById('hero');
  const hero3DCard = document.getElementById('hero3DCard');
  const glowRadial = document.querySelector('.hero-glow-radial');
  const glassCards = document.querySelectorAll('.floating-glass-card');
  const techIcons = document.querySelectorAll('.floating-tech-icon');

  if (!heroSection || !hero3DCard) return;

  // Accessibility Check: Respect user preference for reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Animation States
  let targetRotateX = 0;
  let targetRotateY = 0;
  let currentRotateX = 0;
  let currentRotateY = 0;

  let targetGlowX = 0;
  let targetGlowY = 0;
  let currentGlowX = 0;
  let currentGlowY = 0;

  // Track normalized mouse coordinates [-1, 1]
  let normX = 0;
  let normY = 0;
  let isMouseOver = false;

  // Parallax element data configurations
  const layers = [];
  
  // Initialize layers with their base configurations
  [...glassCards, ...techIcons].forEach(el => {
    // Extract base Z translation from inline style or attribute
    const styleStr = el.getAttribute('style') || '';
    const zMatch = styleStr.match(/translateZ\((\d+)px\)/);
    const zVal = zMatch ? parseInt(zMatch[1]) : 50;
    const speed = parseFloat(el.getAttribute('data-speed')) || 1.0;

    layers.push({
      element: el,
      z: zVal,
      speed: speed,
      currentTX: 0,
      currentTY: 0,
      targetTX: 0,
      targetTY: 0
    });
  });

  // ===== MOUSE INTERACTIONS =====
  if (!prefersReducedMotion) {
    
    // Track cursor movement across the entire hero section
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Normalize mouse coordinates around center [ -1.0 to 1.0 ]
      normX = (x / rect.width) * 2 - 1;
      normY = (y / rect.height) * 2 - 1;

      isMouseOver = true;

      // Rotation angles (capped at +/- 10 degrees)
      targetRotateY = normX * 10;
      targetRotateX = -normY * 10;

      // Glow position shift
      targetGlowX = normX * 40;
      targetGlowY = normY * 40;

      // Update target offsets for parallax layers
      layers.forEach(layer => {
        // Elevated layers shift in opposite direction to create layered depth
        layer.targetTX = -normX * layer.speed * 20;
        layer.targetTY = -normY * layer.speed * 20;
      });
    });

    // Reset parameters on mouse leave
    heroSection.addEventListener('mouseleave', () => {
      isMouseOver = false;
      targetRotateX = 0;
      targetRotateY = 0;
      targetGlowX = 0;
      targetGlowY = 0;

      layers.forEach(layer => {
        layer.targetTX = 0;
        layer.targetTY = 0;
      });
    });
  }

  // ===== TICK LOOP (requestAnimationFrame) =====
  function tick(timestamp) {
    
    // 1. Continuous Float Offset Calculation
    // Period: 5.5 seconds, Amplitude: 9px (range of 18px total)
    const floatPeriod = prefersReducedMotion ? 10000 : 5500;
    const floatAmp = prefersReducedMotion ? 2 : 9;
    const floatY = Math.sin(timestamp / floatPeriod * Math.PI * 2) * floatAmp;

    if (!prefersReducedMotion) {
      // 2. Interpolate Rotation (LERP for inertia/lag effect)
      currentRotateX += (targetRotateX - currentRotateX) * 0.08;
      currentRotateY += (targetRotateY - currentRotateY) * 0.08;

      // Apply 3D Rotation on the centerpiece card
      hero3DCard.style.transform = `rotateX(${currentRotateX}deg) rotateY(${currentRotateY}deg)`;

      // 3. Interpolate Glow Reaction
      currentGlowX += (targetGlowX - currentGlowX) * 0.08;
      currentGlowY += (targetGlowY - currentGlowY) * 0.08;
      if (glowRadial) {
        glowRadial.style.transform = `translate3d(calc(-50% + ${currentGlowX}px), calc(-50% + ${currentGlowY}px), 0px)`;
      }
    }

    // 4. Update Layer translations (Cursor parallax + Float offsets)
    layers.forEach(layer => {
      if (prefersReducedMotion) {
        // Minimal float only, no cursor movement
        layer.element.style.transform = `translate3d(0px, ${floatY * 0.3}px, ${layer.z}px)`;
      } else {
        // Smoothly interpolate cursor parallax translates
        layer.currentTX += (layer.targetTX - layer.currentTX) * 0.08;
        layer.currentTY += (layer.targetTY - layer.currentTY) * 0.08;

        // Apply combine transformations (Parallax TranslateX, Parallax TranslateY + Continuous CSS Float, Z Elevation)
        layer.element.style.transform = `translate3d(${layer.currentTX}px, ${layer.currentTY + floatY}px, ${layer.z}px)`;
      }
    });

    requestAnimationFrame(tick);
  }

  // Start animation loop
  requestAnimationFrame(tick);

});
