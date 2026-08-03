import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Background3DCanvasProps {
  speed?: number;
}

const Background3DCanvas: React.FC<Background3DCanvasProps> = ({ speed = 0.8 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const speedRef = useRef<number>(speed);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Scene & Camera Setup (Fixed perspective backdrop)
    const scene = new THREE.Scene();
    const width = window.innerWidth;
    const height = window.innerHeight;
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
    camera.position.z = 30;

    // 2. WebGL Renderer
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      container.appendChild(renderer.domElement);
    } catch (e) {
      console.warn('3D Background WebGL Initialization fallback:', e);
      return;
    }

    // 3. Eye-soothing Ambient & Point Lights
    const ambientLight = new THREE.AmbientLight(0x090d16, 2.2);
    scene.add(ambientLight);

    const cyanPointLight = new THREE.PointLight(0x0ea5e9, 3.0, 75); // Cyan glow
    cyanPointLight.position.set(-20, 20, 10);
    scene.add(cyanPointLight);

    const magentaPointLight = new THREE.PointLight(0xec4899, 3.0, 75); // Magenta glow
    magentaPointLight.position.set(20, -20, 10);
    scene.add(magentaPointLight);

    const amberPointLight = new THREE.PointLight(0xf59e0b, 2.0, 60); // Gold accent light
    amberPointLight.position.set(0, 25, -10);
    scene.add(amberPointLight);

    // Dynamic mouse light
    const mouseLight = new THREE.PointLight(0x38bdf8, 3.5, 45);
    mouseLight.position.set(0, 0, 12);
    scene.add(mouseLight);

    // 4. CMYK Translucent 3D Geometries Group
    const cmykGroup = new THREE.Group();
    scene.add(cmykGroup);

    const shapesData = [
      { geo: new THREE.IcosahedronGeometry(2.5, 3), color: 0x0ea5e9, pos: [-15, 11, -6], speed: 0.005 }, // Cyan Icosahedron
      { geo: new THREE.TorusKnotGeometry(1.5, 0.45, 100, 16), color: 0xec4899, pos: [17, -9, -9], speed: 0.006 }, // Magenta Torus Knot
      { geo: new THREE.OctahedronGeometry(2.2), color: 0xeab308, pos: [-11, -13, -5], speed: 0.005 }, // Yellow Octahedron
      { geo: new THREE.CylinderGeometry(1.2, 1.2, 3.8, 24), color: 0x6366f1, pos: [13, 13, -12], speed: 0.004 }, // Indigo Cylinder
      { geo: new THREE.TorusGeometry(2.4, 0.35, 16, 50), color: 0x14b8a6, pos: [0, -17, -7], speed: 0.007 }, // Teal Ring
    ];

    const meshes: { mesh: THREE.Mesh; initialY: number; speed: number }[] = [];

    shapesData.forEach((sd) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: sd.color,
        roughness: 0.18,
        metalness: 0.15,
        transmission: 0.70,
        transparent: true,
        opacity: 0.40,
        ior: 1.3,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1,
      });
      const mesh = new THREE.Mesh(sd.geo, mat);
      mesh.position.set(sd.pos[0], sd.pos[1], sd.pos[2]);
      cmykGroup.add(mesh);
      meshes.push({ mesh, initialY: sd.pos[1], speed: sd.speed });
    });

    // 5. Ambient Glowing Particle Field
    const particleCount = prefersReducedMotion ? 60 : 180;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const cmykColors = [
      new THREE.Color(0x0ea5e9),
      new THREE.Color(0xec4899),
      new THREE.Color(0xeab308),
      new THREE.Color(0x8b5cf6),
    ];

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 95;
      particlePositions[i + 1] = (Math.random() - 0.5) * 90;
      particlePositions[i + 2] = (Math.random() - 0.5) * 45;

      const randomColor = cmykColors[Math.floor(Math.random() * cmykColors.length)];
      particleColors[i] = randomColor.r;
      particleColors[i + 1] = randomColor.g;
      particleColors[i + 2] = randomColor.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const createParticleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 32;
      canvas.height = 32;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const grad = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
        grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
        grad.addColorStop(0.4, 'rgba(56, 189, 248, 0.5)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 32, 32);
      }
      return new THREE.CanvasTexture(canvas);
    };

    const particleMat = new THREE.PointsMaterial({
      size: 1.3,
      map: createParticleTexture(),
      vertexColors: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.55,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 6. Smooth Mouse Light Interaction
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 4;
      targetY = (e.clientY / window.innerHeight - 0.5) * 4;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // 7. Animation Loop (Fixed & Stable)
    let animationFrameId: number;
    const clock = new THREE.Clock();
    let isTabVisible = true;

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isTabVisible) return; // Pause rendering loop when tab is hidden

      const elapsedTime = clock.getElapsedTime();
      const currentSpeed = speedRef.current;

      // Ultra-smooth interpolation
      currentX += (targetX - currentX) * 0.03;
      currentY += (targetY - currentY) * 0.03;

      // Smooth slow rotation
      cmykGroup.rotation.y = currentX * 0.15 + elapsedTime * 0.03 * currentSpeed;
      cmykGroup.rotation.x = -currentY * 0.15 + elapsedTime * 0.015 * currentSpeed;

      // Gentle floating animation
      meshes.forEach((item, index) => {
        item.mesh.position.y = item.initialY + Math.sin(elapsedTime * 1.1 * currentSpeed + index) * 1.4;
        item.mesh.rotation.x += item.speed * currentSpeed * 0.8;
        item.mesh.rotation.y += item.speed * 1.2 * currentSpeed * 0.8;
      });

      // Particle Field Slow Drift
      particles.rotation.y = elapsedTime * 0.01 * currentSpeed + currentX * 0.03;
      particles.rotation.x = currentY * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-90 transition-opacity duration-1000"
      style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0 }}
      aria-hidden="true"
    />
  );
};

export default Background3DCanvas;

