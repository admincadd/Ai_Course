import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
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

function disposeModel(model) {
  model.traverse((object) => {
    if (!object.isMesh) return;
    object.geometry.dispose();
    const materials = Array.isArray(object.material)
      ? object.material
      : [object.material];
    materials.forEach((material) => {
      Object.values(material).forEach((value) => {
        if (value && value.isTexture) value.dispose();
      });
      material.dispose();
    });
  });
}

export default function HeroNeuralCore() {
  const containerRef = useRef(null);
  const [isReady, setIsReady] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!hasWebGLSupport()) {
      setHasFailed(true);
      return undefined;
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
      setHasFailed(true);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 5.4);
    scene.add(new THREE.AmbientLight(0xffffff, 1.4));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x48d9ff, 1.2);
    fillLight.position.set(-4, 1, -3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xc8d7ff, 1.1);
    rimLight.position.set(-2, 3, -4);
    scene.add(rimLight);

    let disposed = false;
    let inView = true;
    let rafId = 0;
    let modelRoot;
    let motionStart = 0;

    const renderFrame = () => {
      rafId = 0;
      if (disposed || !inView) return;
      if (!modelRoot) return;
      if (!prefersReducedMotion) {
        const elapsed = (performance.now() - motionStart) * 0.001;
        modelRoot.rotation.y = Math.sin(elapsed * 0.28) * 0.055;
        modelRoot.rotation.x = Math.sin(elapsed * 0.42) * 0.018;
        modelRoot.position.x = Math.sin(elapsed * 0.34) * 0.012;
        modelRoot.position.y = Math.sin(elapsed * 0.68) * 0.026;
      }
      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const startRendering = () => {
      if (inView && modelRoot && !disposed && !rafId) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    let intersectionObserver;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          if (prefersReducedMotion) renderer.render(scene, camera);
          else startRendering();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      });
      intersectionObserver.observe(container);
    }

    const handleResize = () => {
      const nextWidth = container.clientWidth;
      const nextHeight = container.clientHeight;
      if (!nextWidth || !nextHeight) return;
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
      if (prefersReducedMotion && inView) renderer.render(scene, camera);
    };

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(container);
    } else {
      window.addEventListener('resize', handleResize);
    }

    const loader = new GLTFLoader();
    loader.load(
      `${import.meta.env.BASE_URL}models/model.glb`,
      (gltf) => {
        if (disposed) {
          disposeModel(gltf.scene);
          return;
        }

        modelRoot = new THREE.Group();
        modelRoot.add(gltf.scene);
        const bounds = new THREE.Box3().setFromObject(modelRoot);
        const center = bounds.getCenter(new THREE.Vector3());
        const size = bounds.getSize(new THREE.Vector3());
        const largestDimension = Math.max(size.x, size.y, size.z);

        if (largestDimension > 0) {
          gltf.scene.position.sub(center);
          modelRoot.scale.setScalar(3.25 / largestDimension);
        }

        scene.add(modelRoot);
        motionStart = performance.now();
        setIsReady(true);
        if (prefersReducedMotion) {
          if (inView) renderer.render(scene, camera);
        } else {
          startRendering();
        }
      },
      undefined,
      () => {
        if (!disposed) setHasFailed(true);
      }
    );

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (intersectionObserver) intersectionObserver.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener('resize', handleResize);
      if (modelRoot) disposeModel(modelRoot);
      renderer.dispose();
    };
  }, []);

  return (
    <>
      <div ref={containerRef} className="hero-webgl-canvas" aria-hidden="true" />
      {!isReady && (
        <div className="hero-webgl-loading">
          <HeroCoreFallback />
          <span className="hero-webgl-status" role="status" aria-live="polite">
            {hasFailed ? '3D preview unavailable' : 'Loading 3D model…'}
          </span>
        </div>
      )}
    </>
  );
}
