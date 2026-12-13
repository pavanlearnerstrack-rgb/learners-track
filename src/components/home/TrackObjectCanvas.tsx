"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function TrackForm({ activeIndex }: { activeIndex: number }) {
  const groupRef = useRef<THREE.Group>(null);

  const particlePositions = useMemo(() => {
    const pts = new Float32Array(260 * 3);
    for (let i = 0; i < 260; i++) {
      const t = (i / 260) * Math.PI * 2;
      const majorR = 1.25;
      const minorR = 0.36;
      const phi = (i * 2.39996) % (Math.PI * 2);
      pts[i * 3] = (majorR + minorR * Math.cos(phi)) * Math.cos(t);
      pts[i * 3 + 1] = (majorR + minorR * Math.cos(phi)) * Math.sin(t);
      pts[i * 3 + 2] = minorR * Math.sin(phi);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pts, 3));
    return g;
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.32;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      0.22 + activeIndex * 0.14,
      0.06
    );
  });

  // 0: Data & AI (particle torus), 1: Development (cube lattice), 2: Engineering (gear torus knot),
  // 3: Security (octahedron shield), 4: Business (stacked prisms), 5: Science (orbital double rings)
  return (
    <group ref={groupRef}>
      {activeIndex === 0 && (
        <group>
          <points geometry={particlePositions}>
            <pointsMaterial color="#38CFEA" size={0.055} transparent opacity={0.95} />
          </points>
          <mesh>
            <torusGeometry args={[1.25, 0.34, 16, 48]} />
            <meshBasicMaterial color="#2F6BFF" wireframe transparent opacity={0.35} />
          </mesh>
        </group>
      )}

      {activeIndex === 1 && (
        <group>
          {[-0.65, 0, 0.65].map((x) =>
            [-0.65, 0, 0.65].map((y) => (
              <mesh key={`${x}-${y}`} position={[x, y, (x + y) * 0.35]}>
                <boxGeometry args={[0.38, 0.38, 0.38]} />
                <meshBasicMaterial color="#2F6BFF" wireframe transparent opacity={0.78} />
              </mesh>
            ))
          )}
        </group>
      )}

      {activeIndex === 2 && (
        <group>
          <mesh>
            <torusGeometry args={[1.15, 0.22, 12, 32]} />
            <meshBasicMaterial color="#5B8DEF" wireframe transparent opacity={0.8} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.68, 0.14, 10, 24]} />
            <meshBasicMaterial color="#38CFEA" wireframe transparent opacity={0.75} />
          </mesh>
        </group>
      )}

      {activeIndex === 3 && (
        <group>
          <mesh>
            <octahedronGeometry args={[1.35, 1]} />
            <meshBasicMaterial color="#10B981" wireframe transparent opacity={0.8} />
          </mesh>
          <mesh>
            <octahedronGeometry args={[0.82, 0]} />
            <meshBasicMaterial color="#38CFEA" wireframe transparent opacity={0.65} />
          </mesh>
        </group>
      )}

      {activeIndex === 4 && (
        <group>
          <mesh position={[0, -0.55, 0]}>
            <cylinderGeometry args={[1.25, 1.25, 0.32, 6]} />
            <meshBasicMaterial color="#82A6FF" wireframe transparent opacity={0.75} />
          </mesh>
          <mesh position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.92, 0.92, 0.32, 6]} />
            <meshBasicMaterial color="#2F6BFF" wireframe transparent opacity={0.82} />
          </mesh>
          <mesh position={[0, 0.65, 0]}>
            <cylinderGeometry args={[0.58, 0.58, 0.32, 6]} />
            <meshBasicMaterial color="#38CFEA" wireframe transparent opacity={0.9} />
          </mesh>
        </group>
      )}

      {activeIndex === 5 && (
        <group>
          <mesh rotation={[0.5, 0.4, 0]}>
            <torusKnotGeometry args={[0.92, 0.22, 72, 12]} />
            <meshBasicMaterial color="#4CC9F0" wireframe transparent opacity={0.75} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export default function TrackObjectCanvas({
  activeIndex,
  inView,
}: {
  activeIndex: number;
  inView: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 4.1], fov: 44 }}
      frameloop={inView ? "always" : "demand"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.7} />
      <TrackForm activeIndex={activeIndex} />
    </Canvas>
  );
}
