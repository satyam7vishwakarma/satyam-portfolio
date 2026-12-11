"use client";

import { Component, useRef, useState, useEffect, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";
import { useReducedMotion } from "motion/react";
import type { Group } from "three";

class SceneBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return <SceneFallback />;
    }

    return this.props.children;
  }
}

function SceneFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full min-h-[300px] items-center justify-center overflow-hidden"
    >
      <div className="absolute h-64 w-64 rounded-full bg-violet-600/20 blur-[80px]" />

      <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">

        <div className="absolute inset-0 rounded-full border border-violet-400/30 motion-safe:animate-[spin_24s_linear_infinite]">
          <span className="absolute left-1/2 top-0 h-3 w-3 rounded-full bg-violet-400 shadow-[0_0_20px_#8b5cf6]" />
        </div>

        <div className="absolute inset-7 rotate-45 rounded-[35%] border border-cyan-400/30 motion-safe:animate-[spin_18s_linear_infinite_reverse]" />

        <div className="absolute inset-14 rounded-full border border-violet-300/30" />

        <div
          className="relative flex h-36 w-36 items-center justify-center rounded-[40px] border border-violet-400/40 bg-gradient-to-br from-violet-600/40 to-cyan-500/10 text-5xl font-bold text-violet-200 shadow-[0_0_70px_rgba(139,92,246,0.4)] motion-safe:animate-pulse"
        >
          {"</>"}
        </div>

      </div>
    </div>
  );
}

function Core({ reduced }: { reduced: boolean }) {
  const group = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!group.current || reduced) return;

    group.current.rotation.y += delta * 0.25;
    group.current.rotation.x += delta * 0.08;
  });

  return (
    <Float
      speed={reduced ? 0 : 1.5}
      rotationIntensity={reduced ? 0 : 0.5}
      floatIntensity={reduced ? 0 : 1.2}
    >
      <group ref={group}>
        <mesh>
          <icosahedronGeometry args={[1.5, 1]} />
          <meshStandardMaterial
            color="#7c3aed"
            metalness={0.7}
            roughness={0.2}
            emissive="#4c1d95"
            emissiveIntensity={0.35}
          />
        </mesh>

        <mesh scale={1.045}>
          <icosahedronGeometry args={[1.5, 1]} />
          <meshBasicMaterial
            color="#c4b5fd"
            wireframe
            transparent
            opacity={0.45}
          />
        </mesh>

        {[0, 1, 2].map((index) => (
          <mesh
            key={index}
            rotation={[
              Math.PI / 3 + index * 0.7,
              index * 0.8,
              index * 0.6,
            ]}
          >
            <torusGeometry
              args={[2.1 + index * 0.28, 0.012, 8, 100]}
            />
            <meshBasicMaterial
              color={index === 1 ? "#22d3ee" : "#a78bfa"}
              transparent
              opacity={0.65}
            />
          </mesh>
        ))}

        {[0, 1, 2, 3, 4, 5].map((index) => (
          <mesh
            key={index}
            position={[
              Math.cos(index * Math.PI / 3) * 2.3,
              Math.sin(index * Math.PI / 3) * 2.3,
              Math.sin(index) * 0.6,
            ]}
          >
            <octahedronGeometry args={[0.12]} />
            <meshBasicMaterial
              color={index % 2 ? "#22d3ee" : "#c4b5fd"}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export default function HeroScene() {
  const reduced = Boolean(useReducedMotion());
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");

      const gl = canvas.getContext("webgl2");

      if (gl && !gl.isContextLost()) {
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        setSupported(true);
      }
    } catch {
      setSupported(false);
    }
  }, []);

  if (!supported) {
    return <SceneFallback />;
  }

  return (
    <SceneBoundary>
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 48 }}
        dpr={[1, 1.5]}
        frameloop={reduced ? "demand" : "always"}
        fallback={<SceneFallback />}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.2} />

        <directionalLight
          position={[4, 5, 5]}
          intensity={3}
          color="#c4b5fd"
        />

        <pointLight
          position={[-4, -2, 3]}
          intensity={18}
          color="#22d3ee"
        />

        <Core reduced={reduced} />

        <Stars
          radius={40}
          depth={20}
          count={650}
          factor={2}
          saturation={0}
          fade
          speed={reduced ? 0 : 0.5}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={!reduced}
          autoRotate={false}
        />
      </Canvas>
    </SceneBoundary>
  );
}