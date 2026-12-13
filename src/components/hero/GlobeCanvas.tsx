"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const RADIUS = 1.68;

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function DotGlobeScene({ pointerRef }: { pointerRef: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);

  const { pointsGeo, arcLine, beacons } = useMemo(() => {
    const count = 1650;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const colorA = new THREE.Color("#2F6BFF");
    const colorB = new THREE.Color("#38CFEA");
    const colorC = new THREE.Color("#A8C5FF");

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rAtY;
      const z = Math.sin(theta) * rAtY;

      positions[i * 3] = x * RADIUS;
      positions[i * 3 + 1] = y * RADIUS;
      positions[i * 3 + 2] = z * RADIUS;

      const mixVal = (i % 7) / 6;
      const col = mixVal > 0.72 ? colorB : mixVal > 0.3 ? colorA : colorC;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    // Real offices: Banjara Hills, Hyderabad (17.4126 N, 78.4398 E) <-> Weehawken, NJ (40.7695 N, -74.0204 W)
    const hyd = latLonToVector3(17.4126, 78.4398, RADIUS * 1.015);
    const nj = latLonToVector3(40.7695, -74.0204, RADIUS * 1.015);
    const mid = hyd.clone().add(nj).multiplyScalar(0.5).normalize().multiplyScalar(RADIUS * 1.48);

    const curve = new THREE.QuadraticBezierCurve3(hyd, mid, nj);
    const arcPts = curve.getPoints(64);
    const aGeo = new THREE.BufferGeometry().setFromPoints(arcPts);
    const aMat = new THREE.LineBasicMaterial({
      color: "#38CFEA",
      transparent: true,
      opacity: 0.85,
    });
    const aLine = new THREE.Line(aGeo, aMat);

    return {
      pointsGeo: pGeo,
      arcLine: aLine,
      beacons: [hyd, nj],
    };
  }, []);

  // Rotate globe so India–US arc faces the viewer nicely by default
  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y = -2.15;
      groupRef.current.rotation.x = 0.25;
    }
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.085;
    const targetX = 0.24 + pointerRef.current.y * 0.06;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.06;
  });

  return (
    <group ref={groupRef}>
      {/* Deep inner sphere silhouette for depth separation */}
      <mesh>
        <sphereGeometry args={[RADIUS * 0.985, 36, 36]} />
        <meshBasicMaterial color="#060D28" transparent opacity={0.86} />
      </mesh>

      {/* Soft blue atmospheric rim */}
      <mesh>
        <sphereGeometry args={[RADIUS * 1.08, 36, 36]} />
        <meshBasicMaterial
          color="#2F6BFF"
          transparent
          opacity={0.09}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Equator & latitude subtle hairline rings */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[RADIUS * 1.12, 0.004, 8, 96]} />
        <meshBasicMaterial color="#38CFEA" transparent opacity={0.22} />
      </mesh>

      {/* Dot Lattice */}
      <points geometry={pointsGeo}>
        <pointsMaterial
          size={0.032}
          vertexColors
          transparent
          opacity={0.9}
          sizeAttenuation
        />
      </points>

      {/* Office-to-Office Luminous Arc */}
      <primitive object={arcLine} />

      {/* Endpoint Office Beacons */}
      {beacons.map((pos, i) => (
        <mesh key={i} position={[pos.x, pos.y, pos.z]}>
          <sphereGeometry args={[0.048, 12, 12]} />
          <meshBasicMaterial color="#FFDD00" />
        </mesh>
      ))}
    </group>
  );
}

export default function GlobeCanvas({
  inView,
  onReady,
}: {
  inView: boolean;
  onReady?: () => void;
}) {
  const [tabHidden, setTabHidden] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };
  };

  return (
    <div
      className="w-full h-full"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.45], fov: 42 }}
        frameloop={inView && !tabHidden ? "always" : "demand"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={() => onReady?.()}
      >
        <ambientLight intensity={0.6} />
        <DotGlobeScene pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}
