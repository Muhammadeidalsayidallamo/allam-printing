import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface TShirt3DProps {
  color: string;
  logoUrl: string | null;
  autoRotate: boolean;
}

const TShirt3D: React.FC<TShirt3DProps> = ({ color, logoUrl, autoRotate }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shirtGroupRef = useRef<THREE.Group | null>(null);
  const logoMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const fabricMaterialsRef = useRef<THREE.MeshStandardMaterial[]>([]);

  // Drag interaction state
  const isDragging = useRef(false);
  const previousMousePosition = useRef({ x: 0, y: 0 });

  // Update fabric color
  useEffect(() => {
    fabricMaterialsRef.current.forEach((material) => {
      material.color.set(color);
    });
  }, [color]);

  // Update logo texture
  useEffect(() => {
    if (!logoMaterialRef.current) return;

    if (logoUrl) {
      const loader = new THREE.TextureLoader();
      loader.load(
        logoUrl,
        (texture) => {
          texture.colorSpace = THREE.SRGBColorSpace;
          if (logoMaterialRef.current) {
            logoMaterialRef.current.map = texture;
            logoMaterialRef.current.visible = true;
            logoMaterialRef.current.needsUpdate = true;
          }
        },
        undefined,
        (err) => {
          console.error('Error loading logo texture:', err);
        }
      );
    } else {
      logoMaterialRef.current.map = null;
      logoMaterialRef.current.visible = false;
      logoMaterialRef.current.needsUpdate = true;
    }
  }, [logoUrl]);

  // Set up Three.js Scene
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.background = null; // Transparent background to blend with CSS styling

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8);

    // 3. Renderer
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      container.appendChild(renderer.domElement);
    } catch (e) {
      console.warn("WebGL not supported or failed to initialize:", e);
      return;
    }

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.8);
    dirLight1.position.set(5, 5, 5);
    dirLight1.castShadow = true;
    dirLight1.shadow.mapSize.width = 1024;
    dirLight1.shadow.mapSize.height = 1024;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight2.position.set(-5, 3, 2);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xffffff, 1, 10);
    pointLight.position.set(0, -2, 3);
    scene.add(pointLight);

    // 5. Procedural 3D T-Shirt Mesh Group
    const shirtGroup = new THREE.Group();
    shirtGroupRef.current = shirtGroup;
    scene.add(shirtGroup);

    // Fabric material (shared between torso, sleeves, and collar)
    fabricMaterialsRef.current = [];
    const createFabricMaterial = () => {
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(color),
        roughness: 0.75,
        metalness: 0.05,
        side: THREE.DoubleSide,
      });
      fabricMaterialsRef.current.push(mat);
      return mat;
    };

    // A. Torso
    const torsoGeo = new THREE.CylinderGeometry(1.3, 1.35, 3.8, 32, 1, true);
    const torsoMesh = new THREE.Mesh(torsoGeo, createFabricMaterial());
    torsoMesh.scale.set(1.2, 0.7, 1); // Flatten it slightly to look like a shirt body
    torsoMesh.castShadow = true;
    torsoMesh.receiveShadow = true;
    shirtGroup.add(torsoMesh);

    // B. Left Sleeve
    const sleeveLeftGeo = new THREE.CylinderGeometry(0.48, 0.45, 1.3, 16, 1, true);
    const sleeveLeftMesh = new THREE.Mesh(sleeveLeftGeo, createFabricMaterial());
    sleeveLeftMesh.scale.set(1.1, 0.7, 1);
    sleeveLeftMesh.position.set(-1.15, 1.25, 0);
    sleeveLeftMesh.rotation.z = 0.9; // Angle sleeve down
    sleeveLeftMesh.castShadow = true;
    sleeveLeftMesh.receiveShadow = true;
    shirtGroup.add(sleeveLeftMesh);

    // C. Right Sleeve
    const sleeveRightGeo = new THREE.CylinderGeometry(0.48, 0.45, 1.3, 16, 1, true);
    const sleeveRightMesh = new THREE.Mesh(sleeveRightGeo, createFabricMaterial());
    sleeveRightMesh.scale.set(1.1, 0.7, 1);
    sleeveRightMesh.position.set(1.15, 1.25, 0);
    sleeveRightMesh.rotation.z = -0.9;
    sleeveRightMesh.castShadow = true;
    sleeveRightMesh.receiveShadow = true;
    shirtGroup.add(sleeveRightMesh);

    // D. Collar
    const collarGeo = new THREE.TorusGeometry(0.68, 0.06, 16, 32);
    const collarMesh = new THREE.Mesh(collarGeo, createFabricMaterial());
    collarMesh.rotation.x = Math.PI / 2;
    collarMesh.scale.set(1.2, 0.75, 1);
    collarMesh.position.set(0, 1.9, 0);
    collarMesh.castShadow = true;
    shirtGroup.add(collarMesh);

    // E. Logo Overlay Plane (positioned on the chest)
    const logoGeo = new THREE.PlaneGeometry(0.9, 0.9);
    const logoMat = new THREE.MeshStandardMaterial({
      transparent: true,
      roughness: 0.8,
      metalness: 0.1,
      side: THREE.DoubleSide,
      depthWrite: false, // Prevents z-fighting glitches
    });
    logoMaterialRef.current = logoMat;

    // Load initial texture if logoUrl is provided
    if (logoUrl) {
      const loader = new THREE.TextureLoader();
      loader.load(logoUrl, (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace;
        logoMat.map = texture;
        logoMat.needsUpdate = true;
      });
      logoMat.visible = true;
    } else {
      logoMat.visible = false;
    }

    const logoMesh = new THREE.Mesh(logoGeo, logoMat);
    // Position slightly in front of torso chest:
    // Torso flat scale means z border is roughly at 1.3 * 0.7 / 2 = 0.455.
    logoMesh.position.set(0, 0.6, 0.48);
    shirtGroup.add(logoMesh);

    // Center shirt group vertically
    shirtGroup.position.set(0, -0.4, 0);

    // 6. Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Auto rotation when not dragging
      if (autoRotate && !isDragging.current && shirtGroup) {
        shirtGroup.rotation.y += 0.008;
      }

      renderer.render(scene, camera);
    };
    animate();

    // 7. Window Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [autoRotate]);

  // Drag interaction handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    previousMousePosition.current = {
      x: e.clientX,
      y: e.clientY,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !shirtGroupRef.current) return;

    const deltaX = e.clientX - previousMousePosition.current.x;
    const deltaY = e.clientY - previousMousePosition.current.y;

    shirtGroupRef.current.rotation.y += deltaX * 0.01;
    shirtGroupRef.current.rotation.x += deltaY * 0.01;

    // Clamp vertical rotation to avoid flipping the shirt completely upside down
    shirtGroupRef.current.rotation.x = Math.max(
      -0.5,
      Math.min(0.5, shirtGroupRef.current.rotation.x)
    );

    previousMousePosition.current = {
      x: e.clientX,
      y: e.clientY,
    };
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  // Touch support for mobile dragging
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    isDragging.current = true;
    previousMousePosition.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current || !shirtGroupRef.current || e.touches.length !== 1) return;

    const deltaX = e.touches[0].clientX - previousMousePosition.current.x;
    const deltaY = e.touches[0].clientY - previousMousePosition.current.y;

    shirtGroupRef.current.rotation.y += deltaX * 0.015;
    shirtGroupRef.current.rotation.x += deltaY * 0.015;

    shirtGroupRef.current.rotation.x = Math.max(
      -0.5,
      Math.min(0.5, shirtGroupRef.current.rotation.x)
    );

    previousMousePosition.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  return (
    <div
      ref={containerRef}
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseUp}
    />
  );
};

export default TShirt3D;
