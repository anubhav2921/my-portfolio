import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { Physics, RigidBody } from '@react-three/rapier';
import { Decal, useTexture, Environment } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import { technologies } from './data/technologies';

// Helper component to signal when R3F loading is complete
function LoaderTrigger({ onLoadComplete }) {
  useEffect(() => {
    onLoadComplete();
  }, [onLoadComplete]);
  return null;
}

// 3D physics boundaries relative to viewport size
function Boundaries({ width, height }) {
  return (
    <>
      {/* Bottom Wall */}
      <RigidBody type="fixed" position={[0, -height / 2 - 0.5, 0]} Restitution={0.6}>
        <mesh>
          <boxGeometry args={[width * 1.5, 1, 10]} />
          <meshBasicMaterial visible={false} />
        </mesh>
      </RigidBody>

      {/* Left Wall */}
      <RigidBody type="fixed" position={[-width / 2 - 0.5, 0, 0]} Restitution={0.6}>
        <mesh>
          <boxGeometry args={[1, height * 1.5, 10]} />
          <meshBasicMaterial visible={false} />
        </mesh>
      </RigidBody>

      {/* Right Wall */}
      <RigidBody type="fixed" position={[width / 2 + 0.5, 0, 0]} Restitution={0.6}>
        <mesh>
          <boxGeometry args={[1, height * 1.5, 10]} />
          <meshBasicMaterial visible={false} />
        </mesh>
      </RigidBody>

      {/* Top Wall (prevents balls from escaping when dropping) */}
      <RigidBody type="fixed" position={[0, height / 2 + 3, 0]} Restitution={0.6}>
        <mesh>
          <boxGeometry args={[width * 1.5, 1, 10]} />
          <meshBasicMaterial visible={false} />
        </mesh>
      </RigidBody>

      {/* Front Wall (keeps balls in Z-plane) */}
      <RigidBody type="fixed" position={[0, 0, 0.7]}>
        <mesh>
          <boxGeometry args={[width * 1.5, height * 1.5, 0.5]} />
          <meshBasicMaterial visible={false} />
        </mesh>
      </RigidBody>

      {/* Back Wall (keeps balls in Z-plane) */}
      <RigidBody type="fixed" position={[0, 0, -0.7]}>
        <mesh>
          <boxGeometry args={[width * 1.5, height * 1.5, 0.5]} />
          <meshBasicMaterial visible={false} />
        </mesh>
      </RigidBody>
    </>
  );
}

// Background mesh to catch pointer events for the force field
function InteractionPlane({ pointerRef }) {
  const { width, height } = useThree((state) => state.viewport);
  return (
    <mesh
      position={[0, 0, -1]}
      onPointerMove={(e) => {
        pointerRef.current.x = e.point.x;
        pointerRef.current.y = e.point.y;
        pointerRef.current.active = true;
      }}
      onPointerOut={() => {
        pointerRef.current.active = false;
      }}
    >
      <planeGeometry args={[width * 2, height * 2]} />
      <meshBasicMaterial visible={false} />
    </mesh>
  );
}

// Individual interactive physics ball
function TechBall({ tech, index, onHover, onUnhover, onClick, pointerRef }) {
  const rigidBodyRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  // Load texture with fallback handling
  let texture;
  try {
    texture = useTexture(`assets/logos/${tech.logo}`);
  } catch (e) {
    console.error(`Failed to load texture for ${tech.name}`, e);
  }

  // Handle scaling when hovered
  const currentScale = hovered ? 1.2 : 1.0;

  useFrame((state) => {
    if (!rigidBodyRef.current) return;

    // 1. Mouse Force Field Repulsion
    if (pointerRef.current.active) {
      const translation = rigidBodyRef.current.translation();
      const ballPos = new THREE.Vector3(translation.x, translation.y, translation.z);
      const mousePos = new THREE.Vector3(pointerRef.current.x, pointerRef.current.y, translation.z);
      
      const distance = ballPos.distanceTo(mousePos);
      const forceRadius = 2.8; // Radius of force field

      if (distance < forceRadius) {
        const dir = new THREE.Vector3().subVectors(ballPos, mousePos);
        dir.z = 0; // Restrict forces to the XY plane
        
        // Linear scaling: stronger force when closer
        const pct = 1 - distance / forceRadius; // 0 to 1
        const forceStrength = pct * pct * 4.0; // Quadratic ease-in for snaps
        dir.normalize().multiplyScalar(forceStrength);

        rigidBodyRef.current.applyImpulse({ x: dir.x, y: dir.y, z: 0 }, true);
      }
    }

    // 2. Tiny idle wiggling (keep scene alive)
    const time = state.clock.getElapsedTime();
    const wiggleX = Math.sin(time * 1.5 + index) * 0.04;
    const wiggleY = Math.cos(time * 1.2 + index) * 0.04;
    rigidBodyRef.current.applyImpulse({ x: wiggleX, y: wiggleY, z: 0 }, true);
  });

  return (
    <RigidBody
      ref={rigidBodyRef}
      colliders="ball"
      linearDamping={1.8}
      angularDamping={1.5}
      restitution={0.65}
      enabledRotations={[false, false, true]} // Constrain spin to screen-facing Z-axis
      position={tech.initialPos}
    >
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHover(tech, e.clientX, e.clientY);
        }}
        onPointerOut={(e) => {
          setHovered(false);
          onUnhover();
        }}
        onClick={(e) => {
          e.stopPropagation();
          onClick(tech);
        }}
        castShadow
        receiveShadow
        scale={[currentScale, currentScale, currentScale]}
      >
        <sphereGeometry args={[0.52, 32, 32]} />
        <meshPhysicalMaterial
          color={tech.color}
          roughness={0.12}
          metalness={0.15}
          clearcoat={1.0}
          clearcoatRoughness={0.04}
          emissive={tech.logoColor}
          emissiveIntensity={hovered ? 0.8 : 0.12}
        />
        {texture && (
          <Decal
            position={[0, 0, 0.52]}
            rotation={[0, 0, 0]}
            scale={[0.62, 0.62, 0.62]}
          >
            <meshBasicMaterial
              map={texture}
              transparent
              polygonOffset
              polygonOffsetFactor={-1}
              depthTest={true}
            />
          </Decal>
        )}
      </mesh>
    </RigidBody>
  );
}

// Sub-component wrapper for canvas elements (to access useThree context)
function CanvasScene({ items, onHover, onUnhover, onClick, pointerRef }) {
  const { width, height } = useThree((state) => state.viewport);

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight 
        position={[5, 10, 5]} 
        intensity={1.2} 
        castShadow 
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-10, 5, -5]} intensity={0.5} />
      <pointLight position={[0, -5, 5]} intensity={0.8} color="#06b6d4" />
      
      <Environment preset="city" />

      <Physics gravity={[0, -14, 0]}>
        <Boundaries key={`${width}-${height}`} width={width} height={height} />
        
        {items.map((tech, index) => (
          <TechBall
            key={tech.id}
            tech={tech}
            index={index}
            onHover={onHover}
            onUnhover={onUnhover}
            onClick={onClick}
            pointerRef={pointerRef}
          />
        ))}
      </Physics>

      <InteractionPlane pointerRef={pointerRef} />

      <EffectComposer>
        <Bloom intensity={0.4} luminanceThreshold={0.65} luminanceSmoothing={0.9} />
      </EffectComposer>
    </>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);
  const [hoveredBall, setHoveredBall] = useState(null);
  const [activeBall, setActiveBall] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  // Generate randomized drop coordinates on mount
  const generateInitialPositions = () => {
    // Generate distinct drop coordinates
    return technologies.map((tech, idx) => {
      const col = idx % 5;
      const row = Math.floor(idx / 5);
      return {
        ...tech,
        initialPos: [
          (col - 2) * 1.5 + (Math.random() - 0.5) * 0.4, // Distribute along X
          6 + row * 1.6 + Math.random() * 0.5,           // Stack along Y (above viewport)
          0
        ]
      };
    });
  };

  useEffect(() => {
    setItems(generateInitialPositions());
  }, []);

  const handleHover = (tech, clientX, clientY) => {
    setHoveredBall(tech);
    setTooltipPos({ x: clientX, y: clientY });
  };

  const handleUnhover = () => {
    setHoveredBall(null);
  };

  const handleClick = (tech) => {
    setActiveBall(tech);
  };

  const handleReset = () => {
    setLoading(true);
    setItems([]);
    setTimeout(() => {
      setItems(generateInitialPositions());
    }, 100);
  };

  // Follow mouse moves to update tooltip position
  useEffect(() => {
    const handleGlobalMouseMove = (e) => {
      if (hoveredBall) {
        setTooltipPos({ x: e.clientX, y: e.clientY });
      }
    };
    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleGlobalMouseMove);
    };
  }, [hoveredBall]);

  return (
    <div className="tech-stack-canvas-wrapper" style={{ width: '100%', height: '100%', position: 'relative' }}>
      
      {/* 3D Preloader */}
      {loading && (
        <div className="tech-stack-loading">
          <div className="preloader-spinner"></div>
          <p className="loading-text">Assembling Interactive Physics Scene...</p>
        </div>
      )}

      {/* R3F Canvas */}
      {items.length > 0 && (
        <Canvas
          shadows
          gl={{ antialias: true, alpha: true }}
          camera={{ position: [0, 0, 11], fov: 42 }}
          style={{ width: '100%', height: '100%', background: 'transparent' }}
        >
          <Suspense fallback={null}>
            <CanvasScene
              items={items}
              onHover={handleHover}
              onUnhover={handleUnhover}
              onClick={handleClick}
              pointerRef={pointerRef}
            />
            <LoaderTrigger onLoadComplete={() => setLoading(false)} />
          </Suspense>
        </Canvas>
      )}

      {/* Hover Tooltip */}
      {hoveredBall && (
        <div
          className="tech-tooltip"
          style={{
            position: 'fixed',
            left: `${tooltipPos.x}px`,
            top: `${tooltipPos.y - 12}px`,
            transform: 'translate(-50%, -100%)',
            pointerEvents: 'none',
            zIndex: 99999
          }}
        >
          <span className="tooltip-name">{hoveredBall.name}</span>
          <span className="tooltip-category">{hoveredBall.category}</span>
        </div>
      )}

      {/* Active Info Card Modal */}
      {activeBall && (
        <div className="tech-info-card-overlay">
          <div className="tech-info-card">
            <button 
              className="tech-info-card-close" 
              onClick={() => setActiveBall(null)}
              aria-label="Close details"
            >
              <i className="fas fa-times"></i>
            </button>
            <div className="tech-info-header">
              <div 
                className="tech-info-logo-container" 
                style={{ backgroundColor: activeBall.color, boxShadow: `0 0 15px ${activeBall.logoColor}40` }}
              >
                <img 
                  src={`assets/logos/${activeBall.logo}`} 
                  alt={activeBall.name} 
                  className="tech-info-logo" 
                />
              </div>
              <div className="tech-info-meta">
                <h3 className="tech-info-title">{activeBall.name}</h3>
                <div className="tech-info-badges">
                  <span className="tech-badge-category">{activeBall.category}</span>
                  <span className="tech-badge-exp">{activeBall.experience}</span>
                </div>
              </div>
            </div>
            <div className="tech-info-body">
              <p className="tech-info-desc">{activeBall.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* Drop Again Control Trigger */}
      <button 
        className="tech-stack-reset-btn" 
        onClick={handleReset}
        title="Regenerate scene and drop spheres"
        aria-label="Reset physics simulation"
      >
        <i className="fas fa-redo-alt"></i> Reset Physics
      </button>

    </div>
  );
}
