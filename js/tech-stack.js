// Interactive Physics Tech Stack - Vanilla Three.js Implementation
// Built with custom 2D XY-plane physics to ensure 100% reliability, zero dependencies, and zero build steps.

(function () {
  // 1. Data System (Inlined technologies list)
  const technologies = [
    { id: 'react', name: 'React', color: '#0f172a', logoColor: '#61dafb', logo: 'react.svg', category: 'Frontend', experience: '2.5+ Years', description: 'Component-based UI library. Highly experienced with Hooks, Context API, Redux Toolkit, and client-side routing for building responsive SPAs.' },
    { id: 'nextjs', name: 'Next.js', color: '#111827', logoColor: '#ffffff', logo: 'nextjs.svg', category: 'Frontend', experience: '1.5+ Years', description: 'React meta-framework for production. Proficient with Server Components, SSR, static generation, dynamic routing, and API routing.' },
    { id: 'javascript', name: 'JavaScript', color: '#1e293b', logoColor: '#f7df1e', logo: 'javascript.svg', category: 'Language', experience: '3+ Years', description: 'Core scripting language of the web. Deep understanding of ES6+, asynchronous programming, closures, event loop, and DOM manipulation.' },
    { id: 'typescript', name: 'TypeScript', color: '#1e293b', logoColor: '#3178c6', logo: 'typescript.svg', category: 'Language', experience: '2+ Years', description: 'Strict syntactical superset of JavaScript adding optional static typing. Used to build highly reliable, maintainable enterprise-grade applications.' },
    { id: 'nodejs', name: 'Node.js', color: '#111827', logoColor: '#339933', logo: 'nodejs.svg', category: 'Backend', experience: '2+ Years', description: 'V8-powered asynchronous JavaScript runtime. Experienced in constructing performant event-driven microservices and web servers.' },
    { id: 'express', name: 'Express.js', color: '#000000', logoColor: '#ffffff', logo: 'express.svg', category: 'Backend', experience: '2+ Years', description: 'Minimalist web application framework for Node.js. Used to design robust RESTful APIs, routing middleware, and handle JSON payloads.' },
    { id: 'mongodb', name: 'MongoDB', color: '#022c22', logoColor: '#47a248', logo: 'mongodb.svg', category: 'Database', experience: '2+ Years', description: 'Flexible NoSQL document database. Skilled in designing schemas with Mongoose, aggregate pipelines, indexing, and optimizing query performance.' },
    { id: 'mysql', name: 'MySQL', color: '#0f172a', logoColor: '#00758f', logo: 'mysql.svg', category: 'Database', experience: '2+ Years', description: 'Relational database management system. Experienced in database design, normalization, complex SQL joins, and transaction management.' },
    { id: 'java', name: 'Java', color: '#111827', logoColor: '#e01f26', logo: 'java.svg', category: 'Language', experience: '3+ Years', description: 'Robust Object-Oriented language. Highly proficient in core Java concepts, multithreading, OOP design patterns, and resolving complex DSA questions.' },
    { id: 'html5', name: 'HTML5', color: '#1e293b', logoColor: '#e34f26', logo: 'html5.svg', category: 'Frontend', experience: '3+ Years', description: 'Standard markup language for web pages. Experienced in semantic HTML5 structure, SEO best practices, accessibility (ARIA), and layout skeleton.' },
    { id: 'css3', name: 'CSS3', color: '#1e293b', logoColor: '#1572b6', logo: 'css3.svg', category: 'Frontend', experience: '3+ Years', description: 'Style sheet language for visual presentation. Strong mastery over CSS Grid, Flexbox, custom animations, transitions, and writing responsive designs.' },
    { id: 'tailwindcss', name: 'Tailwind CSS', color: '#0f172a', logoColor: '#06b6d4', logo: 'tailwindcss.svg', category: 'Frontend', experience: '2+ Years', description: 'Utility-first CSS framework. Used to design modern, rapid layouts and custom designs without leaving the markup.' },
    { id: 'git', name: 'Git', color: '#1e293b', logoColor: '#f05032', logo: 'git.svg', category: 'Tool', experience: '3+ Years', description: 'Distributed version control system. Confident in branching models, merging strategies, resolving conflicts, and rebasing workflows.' },
    { id: 'github', name: 'GitHub', color: '#0f172a', logoColor: '#ffffff', logo: 'github.svg', category: 'Tool', experience: '3+ Years', description: 'Web-based hosting service for Git repositories. Experienced in project management via PRs, GitHub Actions CI/CD pipelines, and open-source contributions.' },
    { id: 'docker', name: 'Docker', color: '#0f172a', logoColor: '#2496ed', logo: 'docker.svg', category: 'Tool', experience: '1+ Year', description: 'Containerization tool that bundles applications with their environments. Experienced in writing custom Dockerfiles and docker-compose setups.' },
    { id: 'postman', name: 'Postman', color: '#1e293b', logoColor: '#ef5b25', logo: 'postman.svg', category: 'Tool', experience: '2+ Years', description: 'API development and testing client. Used to automate test suites, manage environments, verify requests, and document REST endpoints.' },
    { id: 'firebase', name: 'Firebase', color: '#0f172a', logoColor: '#ffca28', logo: 'firebase.svg', category: 'Backend', experience: '1.5+ Years', description: 'Backend-as-a-Service by Google. Implemented real-time databases, user authentication, security rules, and cloud hosting in projects.' },
    { id: 'vercel', name: 'Vercel', color: '#000000', logoColor: '#ffffff', logo: 'vercel.svg', category: 'Tool', experience: '2+ Years', description: 'Cloud hosting platform optimized for React and frontend frameworks. Deployed scalable web apps integrated with Git-trigger branches.' },
    { id: 'cplusplus', name: 'C++', color: '#1e293b', logoColor: '#00599c', logo: 'cplusplus.svg', category: 'Language', experience: '2+ Years', description: 'High-performance general-purpose programming language. Extensively used for writing speed-critical code and studying data structures.' },
    { id: 'python', name: 'Python', color: '#1e293b', logoColor: '#3776ab', logo: 'python.svg', category: 'Language', experience: '2+ Years', description: 'Highly versatile, readable scripting language. Utilized for automation tasks, writing backend helpers, data manipulation, and web scraping.' },
    { id: 'graphql', name: 'GraphQL', color: '#0f172a', logoColor: '#e10098', logo: 'graphql.svg', category: 'Backend', experience: '1+ Year', description: 'Data query and manipulation language for APIs. Experienced in constructing schemas, queries, and mutations for flexible client data fetching.' },
    { id: 'redux', name: 'Redux', color: '#1e293b', logoColor: '#764abc', logo: 'redux.svg', category: 'Frontend', experience: '2+ Years', description: 'Predictable state container for JS apps. Experienced in managing complex global state in React apps with Redux Toolkit and middleware.' },
    { id: 'postgresql', name: 'PostgreSQL', color: '#0f172a', logoColor: '#336791', logo: 'postgresql.svg', category: 'Database', experience: '1.5+ Years', description: 'Sophisticated open-source relational database. Familiar with relational normalization, schemas, functions, and SQL querying.' },
    { id: 'figma', name: 'Figma', color: '#0f172a', logoColor: '#f24e1e', logo: 'figma.svg', category: 'Tool', experience: '2+ Years', description: 'Collaborative UI/UX vector design tool. Experienced in parsing designs, wireframes, style guidelines, and exporting clean assets for development.' },
    { id: 'c', name: 'C', color: '#1e293b', logoColor: '#a8b9cc', logo: 'c.svg', category: 'Language', experience: '2+ Years', description: 'Procedural foundational programming language. Strong knowledge of pointer manipulation, memory allocation, and operating system concepts.' },
    { id: 'csharp', name: 'C#', color: '#1e293b', logoColor: '#178600', logo: 'csharp.svg', category: 'Language', experience: '1+ Year', description: 'Multi-paradigm language developed by Microsoft. Explored for object-oriented programming concepts and backend scripting.' }
  ];

  // 2. DOM Elements Setup
  const container = document.getElementById('tech-stack-root');
  if (!container) return;

  // Clear previous R3F Canvas leftover markers or overlays if any
  container.innerHTML = '';

  // Append Preloader Screen
  const preloader = document.createElement('div');
  preloader.className = 'tech-stack-loading';
  preloader.innerHTML = `
    <div class="preloader-spinner"></div>
    <p class="loading-text">Assembling Interactive Physics Scene...</p>
  `;
  container.appendChild(preloader);

  // Append Reset Button
  const resetBtn = document.createElement('button');
  resetBtn.className = 'tech-stack-reset-btn';
  resetBtn.innerHTML = `<i class="fas fa-redo-alt"></i> Reset Physics`;
  container.appendChild(resetBtn);

  // Append Tooltip
  const tooltip = document.createElement('div');
  tooltip.className = 'tech-tooltip';
  tooltip.style.position = 'fixed';
  tooltip.style.display = 'none';
  tooltip.style.pointerEvents = 'none';
  tooltip.style.zIndex = '99999';
  document.body.appendChild(tooltip);

  // Append Modal Overlay
  const modalOverlay = document.createElement('div');
  modalOverlay.className = 'tech-info-card-overlay';
  modalOverlay.style.display = 'none';
  container.appendChild(modalOverlay);

  // 3. Three.js Scene Setup
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.z = 11;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  // 4. Lighting Setup (Provides glossy reflections)
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0xffffff, 1.3);
  dirLight.position.set(5, 10, 5);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.width = 1024;
  dirLight.shadow.mapSize.height = 1024;
  scene.add(dirLight);

  const pointLightLeft = new THREE.PointLight(0x06b6d4, 1.8, 40);
  pointLightLeft.position.set(-10, 5, 5);
  scene.add(pointLightLeft);

  const pointLightRight = new THREE.PointLight(0x3b82f6, 1.8, 40);
  pointLightRight.position.set(10, -5, 5);
  scene.add(pointLightRight);

  // 5. Physics Boundaries Configuration
  let sceneWidth, sceneHeight;
  let left_boundary, right_boundary, bottom_boundary, top_boundary;

  function calculateBoundaries() {
    const distance = camera.position.z;
    const vFov = (camera.fov * Math.PI) / 180;
    sceneHeight = 2 * Math.tan(vFov / 2) * distance;
    sceneWidth = sceneHeight * camera.aspect;

    // Boundary margins slightly inside edges for visual padding
    left_boundary = -sceneWidth / 2 + 0.35;
    right_boundary = sceneWidth / 2 - 0.35;
    bottom_boundary = -sceneHeight / 2 + 0.45;
    top_boundary = sceneHeight / 2 - 0.45;
  }
  calculateBoundaries();

  // 6. Assets & Texture Loading
  const textureLoader = new THREE.TextureLoader();
  let loadedCount = 0;
  const totalCount = technologies.length;

  const balls = [];
  const ballRadius = 0.52;
  const physicsRadius = 0.64; // Collision radius to enforce visual gaps between spheres

  // Initialize Physics Balls
  technologies.forEach((tech, idx) => {
    const col = idx % 5;
    const row = Math.floor(idx / 5);

    const initialX = (col - 2) * 1.3 + (Math.random() - 0.5) * 0.2;
    const initialY = 4 + row * 1.5 + Math.random() * 0.4;

    const ball = {
      tech: tech,
      x: initialX,
      y: initialY,
      vx: (Math.random() - 0.5) * 0.5,
      vy: -1.0 - Math.random() * 2.0,
      radius: physicsRadius, // Use physicsRadius to enforce small visual gaps
      angle: 0,
      vAngle: 0,
      group: new THREE.Group()
    };

    // Colored sphere base mesh
    const sphereGeom = new THREE.SphereGeometry(ballRadius, 32, 32);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(tech.color),
      roughness: 0.12,
      metalness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      emissive: new THREE.Color(tech.logoColor),
      emissiveIntensity: 0.12
    });
    const sphereMesh = new THREE.Mesh(sphereGeom, sphereMat);
    sphereMesh.castShadow = true;
    sphereMesh.receiveShadow = true;
    ball.group.add(sphereMesh);
    scene.add(ball.group);

    // Helper to draw text fallback directly onto an offscreen canvas
    function drawTextFallback(name, color, callback) {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');
      
      // Clear canvas to transparent
      ctx.clearRect(0, 0, 256, 256);
      
      // Configure text style
      ctx.fillStyle = '#ffffff';
      let fontSize = 34;
      if (name.length > 10) {
        fontSize = 22;
      } else if (name.length > 7) {
        fontSize = 26;
      }
      ctx.font = `bold ${fontSize}px Outfit, Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      // Draw text
      ctx.fillText(name, 128, 128);
      
      const texture = new THREE.CanvasTexture(canvas);
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.needsUpdate = true;
      
      callback(texture);
    }

    // Helper to load logo image and render to a canvas texture to avoid SVG black box bugs in Three.js
    function loadLogoTexture(tech, callback) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = 256;
          canvas.height = 256;
          const ctx = canvas.getContext('2d');
          
          ctx.clearRect(0, 0, 256, 256);
          
          const naturalWidth = img.width || 256;
          const naturalHeight = img.height || 256;
          const aspect = naturalWidth / naturalHeight;
          
          let w = 210; // Keep a small margin
          let h = 210;
          if (aspect > 1) {
            h = 210 / aspect;
          } else {
            w = 210 * aspect;
          }
          
          const x = (256 - w) / 2;
          const y = (256 - h) / 2;
          
          ctx.drawImage(img, x, y, w, h);
          
          const texture = new THREE.CanvasTexture(canvas);
          texture.minFilter = THREE.LinearMipmapLinearFilter;
          texture.magFilter = THREE.LinearFilter;
          texture.needsUpdate = true;
          
          callback(texture);
        } catch (err) {
          console.warn(`Error drawing image for ${tech.name}. Using text fallback.`, err);
          drawTextFallback(tech.name, tech.logoColor, callback);
        }
      };
      
      img.onerror = (err) => {
        console.warn(`Failed to load logo for ${tech.name}. Using text fallback.`, err);
        drawTextFallback(tech.name, tech.logoColor, callback);
      };
      
      img.src = `assets/logos/${tech.logo}`;
    }

    // Load texture using canvas texture generator to bypass SVG rendering issues
    loadLogoTexture(tech, (texture) => {
      // Create front flat logo plane
      const planeGeom = new THREE.PlaneGeometry(ballRadius * 1.25, ballRadius * 1.25);
      const planeMat = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        depthWrite: false, // Prevents Z-sorting clip artifacts
        polygonOffset: true,
        polygonOffsetFactor: -4
      });
      const planeMesh = new THREE.Mesh(planeGeom, planeMat);
      planeMesh.position.set(0, 0, ballRadius + 0.005);
      ball.group.add(planeMesh);

      onAssetLoaded();
    });

    balls.push(ball);
  });

  // Track loading count
  function onAssetLoaded() {
    loadedCount++;
    if (loadedCount >= totalCount) {
      // Hide spinner loader overlay
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 500);
    }
  }

  // 7. Custom Physics Engine (XY plane 2D Collisions & Gravity)
  const dt = 1 / 60; // Timestep
  const ballFriction = 0.94; // Higher air damping/viscosity to help rest stability
  const floorFriction = 0.85; // Boundary friction
  const springStrength = 13.0; // Spring force coefficient pulling balls home
  const targetX = 0;
  const targetY = -0.4; // Center-bottom offset home target

  function updatePhysics() {
    const time = performance.now() * 0.001;

    // A. Apply Centripetal Gravity, Damping, Idle Wiggle, and position updates
    balls.forEach((ball, idx) => {
      // 1. Spring pull towards center (X=0, Y=-0.4) to gather them as a compact group
      const dx = targetX - ball.x;
      const dy = targetY - ball.y;
      
      ball.vx += dx * springStrength * dt;
      ball.vy += dy * springStrength * dt;

      // 2. Continuous subtle idle movement (wiggling) to make them feel alive
      const wiggleStrength = 0.38;
      ball.vx += Math.sin(time * 2.2 + idx) * wiggleStrength * dt;
      ball.vy += Math.cos(time * 1.8 + idx) * wiggleStrength * dt;

      // 3. Apply air resistance/damping
      ball.vx *= ballFriction;
      ball.vy *= ballFriction;

      // 4. Update coordinates
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      ball.angle += ball.vAngle * dt;
      ball.vAngle *= 0.92; // Rotational damping
    });

    // B. Mouse Cursor Force Field Repulsion (Invisible hand force field)
    if (mouse.active) {
      balls.forEach(ball => {
        const dx = ball.x - mouse.x;
        const dy = ball.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const repulsionRadius = 4.8; // Expanded interaction area

        if (dist < repulsionRadius && dist > 0.05) {
          const forcePct = 1 - dist / repulsionRadius;
          // Strong exponential force in all directions (X, Y, diagonal)
          const forceStrength = forcePct * forcePct * 280.0;

          ball.vx += (dx / dist) * forceStrength * dt;
          ball.vy += (dy / dist) * forceStrength * dt;
          
          // Add random rotational impulse on mouse swipe
          ball.vAngle += (Math.random() - 0.5) * 6.0 * forcePct;
        }
      });
    }

    // C. Resolve Sphere-to-Sphere collisions
    for (let i = 0; i < balls.length; i++) {
      for (let j = i + 1; j < balls.length; j++) {
        const b1 = balls[i];
        const b2 = balls[j];
        const dx = b2.x - b1.x;
        const dy = b2.y - b1.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const minDist = b1.radius + b2.radius;

        if (dist < minDist) {
          if (dist === 0) continue;
          const overlap = minDist - dist;
          const nx = dx / dist;
          const ny = dy / dist;

          // Separation using penetration percentage to avoid jittering
          const percent = 0.85;
          const slop = 0.01;
          const correction = (Math.max(overlap - slop, 0) / 2) * percent;
          b1.x -= nx * correction;
          b1.y -= ny * correction;
          b2.x += nx * correction;
          b2.y += ny * correction;

          // Relative velocity
          const rvx = b2.vx - b1.vx;
          const rvy = b2.vy - b1.vy;

          // Velocity along normal
          const normalVel = rvx * nx + rvy * ny;

          // Resolve bounce only if spheres are approaching
          if (normalVel < 0) {
            const ballRestitution = 0.28; // Soft bounce for stable stacking
            const impulseScalar = -(1 + ballRestitution) * normalVel / 2;
            b1.vx -= nx * impulseScalar;
            b1.vy -= ny * impulseScalar;
            b2.vx += nx * impulseScalar;
            b2.vy += ny * impulseScalar;

            // Apply spin friction
            const tx = -ny;
            const ty = nx;
            const tangVel = rvx * tx + rvy * ty;
            b1.vAngle -= tangVel * 0.15;
            b2.vAngle += tangVel * 0.15;
          }
        }
      }
    }

    // D. Resolve Boundary collisions (with penetration correction and soft bounce)
    balls.forEach(ball => {
      // Floor
      if (ball.y - ball.radius < bottom_boundary) {
        ball.y = bottom_boundary + ball.radius;
        ball.vy = -ball.vy * 0.25; // Soft bounce against floor
        ball.vx *= floorFriction;  // Apply friction
      }
      // Ceiling
      if (ball.y + ball.radius > top_boundary + 3) {
        ball.y = top_boundary + 3 - ball.radius;
        ball.vy = -ball.vy * 0.25;
      }
      // Left Wall
      if (ball.x - ball.radius < left_boundary) {
        ball.x = left_boundary + ball.radius;
        ball.vx = -ball.vx * 0.35; // Bounce off wall
        ball.vy *= floorFriction;
      }
      // Right Wall
      if (ball.x + ball.radius > right_boundary) {
        ball.x = right_boundary - ball.radius;
        ball.vx = -ball.vx * 0.35;
        ball.vy *= floorFriction;
      }
    });

    // E. Sync positions to ThreeJS groups
    balls.forEach(ball => {
      ball.group.position.set(ball.x, ball.y, 0);
      ball.group.rotation.z = ball.angle;
    });
  }

  // 8. Raycast & Pointer Interaction Setup
  const raycaster = new THREE.Raycaster();
  const mouseVec = new THREE.Vector2();
  const mouse = { x: 0, y: 0, active: false };
  let hoveredBall = null;

  // Track Mouse Movement (Repulsion & Hover states)
  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    mouseVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseVec.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouseVec, camera);

    // Track cursor repulsion intersection coordinates
    const planeZ = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const target = new THREE.Vector3();
    raycaster.ray.intersectPlane(planeZ, target);
    mouse.x = target.x;
    mouse.y = target.y;
    mouse.active = true;

    // Raycast check for hover state
    const targetMeshes = balls.map(b => b.group.children[0]);
    const intersects = raycaster.intersectObjects(targetMeshes);

    if (intersects.length > 0) {
      const hitSphere = intersects[0].object;
      const targetBall = balls.find(b => b.group.children[0] === hitSphere);

      if (targetBall) {
        if (hoveredBall !== targetBall) {
          hoveredBall = targetBall;
          container.style.cursor = 'pointer';

          // Emit emissive glow on target
          targetBall.group.children[0].material.emissiveIntensity = 0.75;
          targetBall.group.scale.setScalar(1.18);
        }

        // Display Tooltip
        tooltip.style.display = 'flex';
        tooltip.innerHTML = `
          <span class="tooltip-name">${targetBall.tech.name}</span>
          <span class="tooltip-category">${targetBall.tech.category}</span>
        `;
        tooltip.style.left = `${e.clientX}px`;
        tooltip.style.top = `${e.clientY - 12}px`;
      }
    } else {
      if (hoveredBall) {
        hoveredBall.group.children[0].material.emissiveIntensity = 0.12;
        hoveredBall.group.scale.setScalar(1.0);
        hoveredBall = null;
        container.style.cursor = 'grab';
      }
      tooltip.style.display = 'none';
    }
  });

  container.addEventListener('mouseleave', () => {
    mouse.active = false;
    if (hoveredBall) {
      hoveredBall.group.children[0].material.emissiveIntensity = 0.12;
      hoveredBall.group.scale.setScalar(1.0);
      hoveredBall = null;
    }
    tooltip.style.display = 'none';
  });

  // Handle click raycast for Tech Card Details Modal
  container.addEventListener('click', () => {
    raycaster.setFromCamera(mouseVec, camera);
    const targetMeshes = balls.map(b => b.group.children[0]);
    const intersects = raycaster.intersectObjects(targetMeshes);

    if (intersects.length > 0) {
      const hitSphere = intersects[0].object;
      const targetBall = balls.find(b => b.group.children[0] === hitSphere);
      if (targetBall) {
        showModal(targetBall.tech);
      }
    }
  });

  // Display details modal card
  function showModal(tech) {
    modalOverlay.style.display = 'flex';
    modalOverlay.innerHTML = `
      <div class="tech-info-card">
        <button class="tech-info-card-close" aria-label="Close details">
          <i class="fas fa-times"></i>
        </button>
        <div class="tech-info-header">
          <div class="tech-info-logo-container" style="background-color: ${tech.color}">
            <img src="assets/logos/${tech.logo}" alt="${tech.name}" class="tech-info-logo" />
          </div>
          <div class="tech-info-meta">
            <h3 class="tech-info-title">${tech.name}</h3>
            <div class="tech-info-badges">
              <span class="tech-badge-category">${tech.category}</span>
              <span class="tech-badge-exp">${tech.experience}</span>
            </div>
          </div>
        </div>
        <div class="tech-info-body">
          <p class="tech-info-desc">${tech.description}</p>
        </div>
      </div>
    `;

    // Modal Close logic
    const closeBtn = modalOverlay.querySelector('.tech-info-card-close');
    closeBtn.addEventListener('click', () => {
      modalOverlay.style.display = 'none';
    });
  }

  // Handle Reset Physics Event
  resetBtn.addEventListener('click', () => {
    balls.forEach((ball, idx) => {
      const col = idx % 5;
      const row = Math.floor(idx / 5);
      ball.x = (col - 2) * 1.3 + (Math.random() - 0.5) * 0.2;
      ball.y = 4 + row * 1.5 + Math.random() * 0.4;
      ball.vx = (Math.random() - 0.5) * 0.5;
      ball.vy = -1.0 - Math.random() * 2.0;
      ball.angle = 0;
      ball.vAngle = 0;
    });
  });

  // 9. Resize & Aspect Ratio Correction
  window.addEventListener('resize', () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    calculateBoundaries();
  });

  // 10. Frame Loop (Animation & physics integration)
  function animate() {
    requestAnimationFrame(animate);

    // Tick custom physics 60 times a second
    updatePhysics();

    renderer.render(scene, camera);
  }

  animate();
})();