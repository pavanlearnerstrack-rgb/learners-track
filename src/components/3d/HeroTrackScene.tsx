"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function HeroTrackScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check reduced motion
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      setReducedMotion(true);
      return;
    }

    // Check screen size
    if (window.innerWidth < 768) {
      setIsMobile(true);
      return;
    }

    // Check WebGL support
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) {
        setWebglSupported(false);
        return;
      }
    } catch {
      setWebglSupported(false);
      return;
    }

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a1540, 0.045);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    const dpr = Math.min(window.devicePixelRatio, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(container.clientWidth, container.clientHeight);

    // Track Path using CatmullRomCurve3
    const curvePoints = [
      new THREE.Vector3(0, 0, 10),
      new THREE.Vector3(-2.5, 0.8, 5),
      new THREE.Vector3(2.5, -0.5, 0),
      new THREE.Vector3(-1.8, 0.5, -6),
      new THREE.Vector3(0, 0, -12),
    ];
    const trackCurve = new THREE.CatmullRomCurve3(curvePoints);

    // Glowing Rail Tube Geometry
    const tubeGeometry = new THREE.TubeGeometry(trackCurve, 100, 0.07, 8, false);
    const railMaterial = new THREE.MeshStandardMaterial({
      color: 0x283b8e,
      emissive: 0x283b8e,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.8,
    });
    const railMesh = new THREE.Mesh(tubeGeometry, railMaterial);
    scene.add(railMesh);

    // Secondary Accent Guide Rail
    const secondaryCurvePoints = curvePoints.map((p) => new THREE.Vector3(p.x, p.y - 0.2, p.z));
    const secondaryCurve = new THREE.CatmullRomCurve3(secondaryCurvePoints);
    const secondaryGeometry = new THREE.TubeGeometry(secondaryCurve, 100, 0.02, 6, false);
    const accentMaterial = new THREE.MeshBasicMaterial({
      color: 0xffd400,
      wireframe: true,
    });
    const secondaryMesh = new THREE.Mesh(secondaryGeometry, accentMaterial);
    scene.add(secondaryMesh);

    // Floating Geometric Stations Along the Track
    // Station 1: Free Demo (Screen frame)
    const station1Group = new THREE.Group();
    const frameGeo = new THREE.BoxGeometry(1.6, 1.0, 0.08);
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x283b8e,
      emissive: 0x0a1540,
      metalness: 0.8,
      roughness: 0.2,
    });
    const frameMesh = new THREE.Mesh(frameGeo, frameMat);
    const playGeo = new THREE.ConeGeometry(0.2, 0.35, 3);
    playGeo.rotateZ(-Math.PI / 2);
    const playMat = new THREE.MeshBasicMaterial({ color: 0xffd400 });
    const playMesh = new THREE.Mesh(playGeo, playMat);
    playMesh.position.z = 0.08;
    station1Group.add(frameMesh, playMesh);
    station1Group.position.copy(trackCurve.getPointAt(0.12));
    station1Group.position.y += 0.6;
    scene.add(station1Group);

    // Station 2: Counselling (Chat bubble prism)
    const station2Group = new THREE.Group();
    const bubbleGeo = new THREE.DodecahedronGeometry(0.65, 0);
    const bubbleMat = new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      emissive: 0x283b8e,
      emissiveIntensity: 0.4,
      wireframe: true,
    });
    const bubbleMesh = new THREE.Mesh(bubbleGeo, bubbleMat);
    station2Group.add(bubbleMesh);
    station2Group.position.copy(trackCurve.getPointAt(0.38));
    station2Group.position.y += 0.6;
    scene.add(station2Group);

    // Station 3: Learn by Building (Stacked Code Blocks)
    const station3Group = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const blockGeo = new THREE.BoxGeometry(0.9 - i * 0.15, 0.16, 0.9 - i * 0.15);
      const blockMat = new THREE.MeshStandardMaterial({
        color: i === 2 ? 0xffd400 : 0x283b8e,
        emissive: i === 2 ? 0x997a00 : 0x111c4e,
        metalness: 0.6,
      });
      const blockMesh = new THREE.Mesh(blockGeo, blockMat);
      blockMesh.position.y = i * 0.22;
      station3Group.add(blockMesh);
    }
    station3Group.position.copy(trackCurve.getPointAt(0.66));
    station3Group.position.y += 0.5;
    scene.add(station3Group);

    // Station 4: Placement (Honorary Star / Badge shape)
    const station4Group = new THREE.Group();
    const starGeo = new THREE.OctahedronGeometry(0.6, 0);
    const starMat = new THREE.MeshStandardMaterial({
      color: 0xffd400,
      emissive: 0xffd400,
      emissiveIntensity: 0.5,
      metalness: 0.9,
      roughness: 0.1,
    });
    const starMesh = new THREE.Mesh(starGeo, starMat);
    station4Group.add(starMesh);
    station4Group.position.copy(trackCurve.getPointAt(0.92));
    station4Group.position.y += 0.6;
    scene.add(station4Group);

    // Starfield Particle Dust
    const starsCount = 200;
    const starPositions = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 20;
      starPositions[i + 1] = (Math.random() - 0.5) * 15;
      starPositions[i + 2] = (Math.random() - 0.5) * 30;
    }
    const starGeoDust = new THREE.BufferGeometry();
    starGeoDust.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMatDust = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.05,
      transparent: true,
      opacity: 0.6,
    });
    const starParticles = new THREE.Points(starGeoDust, starMatDust);
    scene.add(starParticles);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffd400, 2.2);
    keyLight.position.set(5, 8, 10);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x283b8e, 4, 25);
    rimLight.position.set(-5, -2, 2);
    scene.add(rimLight);

    // Initial Camera
    camera.position.set(0, 1.2, 12);
    camera.lookAt(0, 0, 8);

    // Scroll progress handler
    let scrollT = 0;
    let targetT = 0;

    const onScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight * 1.5;
      targetT = Math.min(1, Math.max(0, scrollY / heroHeight));
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Resize Handler
    const onResize = () => {
      if (!container || !renderer) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", onResize);

    // Render Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth scrub
      scrollT += (targetT - scrollT) * 0.08;

      // Gentle station rotations
      station1Group.rotation.y = elapsed * 0.4;
      station2Group.rotation.x = elapsed * 0.5;
      station2Group.rotation.y = elapsed * 0.3;
      station3Group.rotation.y = elapsed * 0.35;
      station4Group.rotation.y = elapsed * 0.6;
      station4Group.rotation.z = Math.sin(elapsed) * 0.2;

      // Camera rail navigation
      const t = Math.min(0.96, Math.max(0.01, scrollT * 0.85 + 0.05));
      const pos = trackCurve.getPointAt(t);
      const tangent = trackCurve.getTangentAt(t);

      camera.position.x += (pos.x + tangent.x * 0.4 - camera.position.x) * 0.06;
      camera.position.y += (pos.y + 0.9 - camera.position.y) * 0.06;
      camera.position.z += (pos.z + 2.8 - camera.position.z) * 0.06;

      const lookTarget = pos.clone().add(tangent.clone().multiplyScalar(3));
      camera.lookAt(lookTarget);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
      tubeGeometry.dispose();
      railMaterial.dispose();
      secondaryGeometry.dispose();
      accentMaterial.dispose();
    };
  }, []);

  if (reducedMotion || isMobile || !webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none opacity-20"
        style={{
          backgroundImage: "url('/img/site/hero-classroom.webp')",
        }}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
