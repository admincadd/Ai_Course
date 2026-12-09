import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { HeroCoreFallback } from './HeroCoreFallback';

function hasWebGLSupport() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

function createParticleTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.35, 'rgba(32, 200, 232, 0.75)');
  grad.addColorStop(1, 'rgba(32, 200, 232, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

export default function HeroNeuralCore() {
  const containerRef = useRef(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!hasWebGLSupport()) {
      setWebglReady(false);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, isMobile ? 7.4 : 6.4);

    // Volumetric studio lighting
    const ambient = new THREE.AmbientLight(0xc5e4ff, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0x20c8e8, 3.2, 20);
    keyLight.position.set(3.2, 2.8, 4.0);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x8b7bff, 1.6, 16);
    rimLight.position.set(-3.8, -2.0, -2.2);
    scene.add(rimLight);

    const violetLight = new THREE.PointLight(0x8b7bff, 1.2, 14);
    violetLight.position.set(-2.5, 3.0, 2.0);
    scene.add(violetLight);

    // Root assembly for entrance + pointer parallax
    const root = new THREE.Group();
    root.scale.setScalar(prefersReducedMotion ? 1 : 0.78);
    scene.add(root);

    const disposables = [];
    const track = (item) => {
      disposables.push(item);
      return item;
    };

    // 1. Inner Warm Gold AI Nucleus
    const nucleusGeo = track(new THREE.OctahedronGeometry(0.46, 0));
    const nucleusMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x20c8e8,
        emissive: 0x20c8e8,
        emissiveIntensity: 0.75,
        metalness: 0.35,
        roughness: 0.2,
      })
    );
    const nucleus = new THREE.Mesh(nucleusGeo, nucleusMat);
    root.add(nucleus);

    // 2. Translucent Crystalline Inner Shell
    const innerGeo = track(new THREE.IcosahedronGeometry(1.12, 1));
    const innerMat = track(
      new THREE.MeshStandardMaterial({
        color: 0x2563a6,
        emissive: 0x124b8b,
        emissiveIntensity: 0.38,
        metalness: 0.65,
        roughness: 0.18,
        transparent: true,
        opacity: 0.78,
        flatShading: true,
      })
    );
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    root.add(innerCore);

    // 3. Precision Cyan Wireframe Lattice
    const wireGeo = track(new THREE.IcosahedronGeometry(1.42, 1));
    const wireEdges = track(new THREE.EdgesGeometry(wireGeo));
    const wireMat = track(
      new THREE.LineBasicMaterial({
        color: 0x48d9ff,
        transparent: true,
        opacity: 0.72,
      })
    );
    const outerLattice = new THREE.LineSegments(wireEdges, wireMat);
    root.add(outerLattice);

    // 4. Orbital Telemetry Rings
    const createOrbitRing = (radius, tube, color, opacity, tiltX, tiltY) => {
      const geo = track(new THREE.TorusGeometry(radius, tube, 12, isMobile ? 64 : 96));
      const mat = track(
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity,
        })
      );
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = tiltX;
      mesh.rotation.y = tiltY;
      return mesh;
    };

    const ringCyan = createOrbitRing(2.05, 0.012, 0x48d9ff, 0.58, 1.15, 0.35);
    const ringViolet = createOrbitRing(2.35, 0.01, 0x8b7bff, 0.42, -0.95, 0.55);
    const ringCrimson = createOrbitRing(1.78, 0.01, 0xc82032, 0.48, 0.5, -0.75);
    root.add(ringCyan, ringViolet, ringCrimson);

    // Orbiting satellite nodes on rings
    const satGeo = track(new THREE.SphereGeometry(0.055, 12, 12));
    const satCyanMat = track(new THREE.MeshBasicMaterial({ color: 0x48d9ff }));
    const satVioletMat = track(new THREE.MeshBasicMaterial({ color: 0x8b7bff }));
    const satRedMat = track(new THREE.MeshBasicMaterial({ color: 0xc82032 }));

    const sat1 = new THREE.Mesh(satGeo, satCyanMat);
    sat1.position.set(2.05, 0, 0);
    ringCyan.add(sat1);

    const sat2 = new THREE.Mesh(satGeo, satVioletMat);
    sat2.position.set(-2.35, 0, 0);
    ringViolet.add(sat2);

    const sat3 = new THREE.Mesh(satGeo, satRedMat);
    sat3.position.set(0, 1.78, 0);
    ringCrimson.add(sat3);

    // 5. 3D Neural Constellation Nodes + Synapses
    const nodeCount = isMobile ? 22 : 34;
    const nodePositions = [];
    const neuralGroup = new THREE.Group();

    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.65 + ((i * 37) % 10) * 0.065;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      nodePositions.push(new THREE.Vector3(x, y, z));
    }

    const lineCoords = [];
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 1.38) {
          lineCoords.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
        }
      }
    }

    const synapseGeo = track(new THREE.BufferGeometry());
    synapseGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(lineCoords, 3)
    );
    const synapseMat = track(
      new THREE.LineBasicMaterial({
        color: 0x48d9ff,
        transparent: true,
        opacity: 0.24,
      })
    );
    neuralGroup.add(new THREE.LineSegments(synapseGeo, synapseMat));

    const nodeGeo = track(new THREE.SphereGeometry(0.032, 8, 8));
    const nodeMat = track(
      new THREE.MeshBasicMaterial({
        color: 0x9beaff,
        transparent: true,
        opacity: 0.85,
      })
    );
    nodePositions.forEach((pos) => {
      const dot = new THREE.Mesh(nodeGeo, nodeMat);
      dot.position.copy(pos);
      neuralGroup.add(dot);
    });
    root.add(neuralGroup);

    // 6. Subtle Volumetric Particle Field
    const particleCount = isMobile ? 55 : 130;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 8.5;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 5.0;
    }

    const particleGeo = track(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleTex = createParticleTexture();
    if (particleTex) track(particleTex);

    const particleMat = track(
      new THREE.PointsMaterial({
        size: isMobile ? 0.09 : 0.08,
        map: particleTex || undefined,
        color: 0x20c8e8,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pointer interaction
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      if (prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Resize handling
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);
    } else {
      window.addEventListener('resize', handleResize);
    }

    // Animation loop
    let rafId = 0;
    const clock = new THREE.Clock();
    let entranceProgress = prefersReducedMotion ? 1 : 0;

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        entranceProgress = Math.min(1, entranceProgress + 0.025);
        const eased = 1 - Math.pow(1 - entranceProgress, 3);
        root.scale.setScalar(0.78 + 0.22 * eased);

        nucleus.rotation.y = elapsed * 0.45;
        nucleus.rotation.x = elapsed * 0.25;

        innerCore.rotation.y = elapsed * 0.16;
        innerCore.rotation.z = elapsed * 0.08;

        outerLattice.rotation.y = -elapsed * 0.12;
        outerLattice.rotation.x = Math.sin(elapsed * 0.3) * 0.14;

        neuralGroup.rotation.y = elapsed * 0.07;

        ringCyan.rotation.z = elapsed * 0.22;
        ringViolet.rotation.z = -elapsed * 0.16;
        ringCrimson.rotation.z = elapsed * 0.28;

        particles.rotation.y = elapsed * 0.02;

        // Gentle pointer tilt
        root.rotation.y += (pointer.x * 0.24 - root.rotation.y) * 0.04;
        root.rotation.x += (-pointer.y * 0.16 - root.rotation.x) * 0.04;
        root.position.y = Math.sin(elapsed * 0.9) * 0.08;
      }

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener('resize', handleResize);
      }
      disposables.forEach((item) => {
        if (item && typeof item.dispose === 'function') item.dispose();
      });
      renderer.dispose();
    };
  }, []);

  if (!webglReady) {
    return <HeroCoreFallback />;
  }

  return (
    <div
      ref={containerRef}
      className="hero-webgl-canvas"
      aria-hidden="true"
    />
  );
}
