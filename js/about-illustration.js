// ===== ABOUT ILLUSTRATION 3D PARALLAX & MOVEMENT =====
document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.about-illustration-container');
  const card = document.getElementById('about3DCard');
  const tags = document.querySelectorAll('.about-tag-wrapper');
  
  if (!container || !card) return;

  // Accessibility Check: Respect user preference for reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // For accessibility, stop here and leave illustrations static
    return;
  }

  // Animation States
  let targetRotateX = 0;
  let targetRotateY = 0;
  let currentRotateX = 0;
  let currentRotateY = 0;

  let targetScale = 1.0;
  let currentScale = 1.0;

  // Setup parallax layer settings for tags
  const layers = [];
  tags.forEach(el => {
    const speed = parseFloat(el.getAttribute('data-speed')) || 1.0;
    layers.push({
      element: el,
      speed: speed,
      currentTX: 0,
      currentTY: 0,
      targetTX: 0,
      targetTY: 0
    });
  });

  // Track cursor movement on container
  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Normalize coordinates to [ -1.0, 1.0 ] around center of container
    const normX = (x / rect.width) * 2 - 1;
    const normY = (y / rect.height) * 2 - 1;

    targetScale = 1.03; // Hover scale up to 3% max

    // Rotate bounds: X ±8 degrees, Y ±8 degrees
    targetRotateX = -normY * 8;
    targetRotateY = normX * 8;

    // Apply interactive cursor parallax shift to tech tags
    layers.forEach(layer => {
      // Tags shift based on mouse position to create extra 3D depth separation
      layer.targetTX = -normX * layer.speed * 15;
      layer.targetTY = -normY * layer.speed * 15;
    });
  });

  // Reset rotation and offsets on mouse leave
  container.addEventListener('mouseleave', () => {
    targetRotateX = 0;
    targetRotateY = 0;
    targetScale = 1.0;

    layers.forEach(layer => {
      layer.targetTX = 0;
      layer.targetTY = 0;
    });
  });

  // Smooth Tick Animation Loop (LERP for inertia)
  function tick() {
    // Linear Interpolation (LERP) coefficient for smooth easing (60 FPS feel)
    const lerpFactor = 0.08;

    currentRotateX += (targetRotateX - currentRotateX) * lerpFactor;
    currentRotateY += (targetRotateY - currentRotateY) * lerpFactor;
    currentScale += (targetScale - currentScale) * lerpFactor;

    // Apply 3D rotate + scale transforms on the centerpiece card
    card.style.transform = `rotateX(${currentRotateX}deg) rotateY(${currentRotateY}deg) scale3d(${currentScale}, ${currentScale}, ${currentScale})`;

    // Update individual tag translation layers (cursor parallax offset combined with original Z depth translation)
    layers.forEach(layer => {
      layer.currentTX += (layer.targetTX - layer.currentTX) * lerpFactor;
      layer.currentTY += (layer.targetTY - layer.currentTY) * lerpFactor;

      // Extract original translateZ depth from element inline style
      const styleStr = layer.element.getAttribute('style') || '';
      const zMatch = styleStr.match(/translateZ\((\d+)px\)/);
      const zVal = zMatch ? parseInt(zMatch[1]) : 50;

      // Apply combined translation
      layer.element.style.transform = `translate3d(${layer.currentTX}px, ${layer.currentTY}px, ${zVal}px)`;
    });

    requestAnimationFrame(tick);
  }

  // Start tick animation loop
  requestAnimationFrame(tick);
});
