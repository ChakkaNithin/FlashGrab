import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ThreeHeroCanvas = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Scene, Camera & WebGL Renderer setup
    const scene = new THREE.Scene();
    
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 32;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // 2. Generate custom glowing round particle texture programmatically
    const createCircleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      
      // Draw smooth radial gradient for organic, intense glow
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.15, 'rgba(255, 255, 255, 0.9)');
      grad.addColorStop(0.4, 'rgba(255, 69, 0, 0.45)');
      grad.addColorStop(0.7, 'rgba(255, 184, 0, 0.15)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
      
      return new THREE.CanvasTexture(canvas);
    };

    const particleTexture = createCircleTexture();

    // 3. Build particle geometries (300 particles for rich, premium volume)
    const particleCount = 300;
    const geometry = new THREE.BufferGeometry();
    
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const velocities = [];

    const colorOrange = new THREE.Color('#FF4500');
    const colorYellow = new THREE.Color('#FFB800');

    for (let i = 0; i < particleCount; i++) {
      // position distributions
      positions[i * 3] = (Math.random() - 0.5) * 65;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 55;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 45;

      // premium colors
      const mixedColor = Math.random() > 0.4 ? colorOrange : colorYellow;
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;

      // dynamic scale sizes
      sizes[i] = Math.random() * 2.0 + 0.8;

      // upward drift velocities
      velocities.push({
        x: (Math.random() - 0.5) * 0.015,
        y: (Math.random() - 0.5) * 0.012 + 0.018, // float upward
        z: (Math.random() - 0.5) * 0.008
      });
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Custom shader material for pulsing particle sizing
    const material = new THREE.PointsMaterial({
      size: 1.8,
      map: particleTexture,
      vertexColors: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.85
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // 4. Subtle, beautiful holographic grid at the bottom for geometric structure
    const gridHelper = new THREE.GridHelper(70, 24, '#FF4500', '#FFB800');
    gridHelper.position.y = -22;
    gridHelper.position.z = -10;
    // Fade out colors slightly for elegant look
    if (gridHelper.material) {
      gridHelper.material.opacity = 0.08;
      gridHelper.material.transparent = true;
      gridHelper.material.depthWrite = false;
    }
    scene.add(gridHelper);

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambientLight);

    // 6. Interactive Mouse & Scroll tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetScrollY = 0;

    const handleMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 5;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 5;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY * 0.02;
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    // 7. Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const time = clock.getElapsedTime();
      const positionsArr = geometry.attributes.position.array;

      for (let i = 0; i < particleCount; i++) {
        // float particles upward
        positionsArr[i * 3] += velocities[i].x;
        positionsArr[i * 3 + 1] += velocities[i].y;
        positionsArr[i * 3 + 2] += velocities[i].z;

        // wrap around top boundaries
        if (positionsArr[i * 3 + 1] > 28) {
          positionsArr[i * 3 + 1] = -28;
        }
        // boundaries wrap sides
        if (positionsArr[i * 3] > 32) positionsArr[i * 3] = -32;
        if (positionsArr[i * 3] < -32) positionsArr[i * 3] = 32;
      }

      geometry.attributes.position.needsUpdate = true;

      // Slow elegant orbital rotation
      particles.rotation.y = time * 0.015;
      particles.rotation.x = time * 0.008;

      // Pulsate point size slightly to simulate breath of light
      material.size = 1.6 + Math.sin(time * 2) * 0.35;

      // Rotate bottom grid helper slowly
      gridHelper.rotation.y = -time * 0.01;

      // Smooth camera shifting (combines mouse parallax & window scroll depth)
      camera.position.x += (mouseX - camera.position.x) * 0.04;
      camera.position.y += (-mouseY - targetScrollY - camera.position.y) * 0.04;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    // 8. Resize Handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      
      geometry.dispose();
      material.dispose();
      particleTexture.dispose();
      gridHelper.geometry.dispose();
      gridHelper.material.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden" 
    />
  );
};
