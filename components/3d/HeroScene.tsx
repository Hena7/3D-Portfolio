"use client";

import type { Project } from "@/lib/data";
import { Suspense, useEffect, useRef, type ComponentRef } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Stars,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import { ServerRack } from "./ServerRack";
import { GitFlow } from "./GitFlow";
import type { SceneMode, Selection } from "./sceneOptions";
import { useTheme } from "@/components/ui/ThemeProvider";
import { FloatingWorkspace } from "./workspace/FloatingWorkspace";

interface HeroSceneProps extends Selection {
  activeScene?: SceneMode;
  project?: Project;
  terminal: boolean;
  toggle: () => void;
}

export function HeroScene({
  activeScene = "workspace",
  selected,
  onSelect,
  project,
  terminal,
  toggle,
}: HeroSceneProps) {
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null);
  useEffect(() => {
    controls.current?.reset();
  }, [activeScene]);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Canvas
      camera={{ position: [0, 0, 6.5], fov: 45 }}
      gl={{ antialias: true, alpha: true, stencil: false, depth: true }}
      dpr={[1, 1.75]}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        {/* ── Lighting Rig (Theme Adaptive) ── */}

        {/* Ambient lighting */}
        <ambientLight
          intensity={isDark ? 0.16 : 0.8}
          color={isDark ? "#0f172a" : "#e2e8f0"}
        />

        {/* Cool key light from upper-left */}
        <directionalLight
          position={[-5, 8, 4]}
          intensity={isDark ? 0.7 : 1.2}
          color="#c8f5ff"
        />

        {/* Cyan fill from front-right */}
        <pointLight
          position={[3, 2, 5]}
          intensity={isDark ? 1.4 : 1.8}
          color="#22d3ee"
          distance={15}
          decay={2}
        />

        {/* Violet counter-light from behind */}
        <pointLight
          position={[-3, 1, -7]}
          intensity={isDark ? 2.2 : 2.5}
          color="#8b5cf6"
          distance={15}
          decay={2}
        />

        {/* Indigo accent — bottom right */}
        <pointLight
          position={[6, -3, 2]}
          intensity={isDark ? 1.0 : 1.4}
          color="#818cf8"
          distance={12}
          decay={2}
        />

        {/* ── Star field (Dark mode only) ── */}
        {isDark && (
          <Stars
            radius={100}
            depth={50}
            count={2000}
            factor={3.5}
            saturation={0.15}
            fade
            speed={0.25}
          />
        )}

        {/* ── Dynamic 3D Scene Composition ── */}
        {activeScene === "servers" && (
          <ServerRack selected={selected} onSelect={onSelect} />
        )}

        {activeScene === "workspace" && (
          <FloatingWorkspace
            project={project}
            terminal={terminal}
            toggle={toggle}
          />
        )}

        {activeScene === "git" && (
          <GitFlow selected={selected} onSelect={onSelect} />
        )}

        {/* ── Environment map for metallic reflections (Procedural, zero remote network fetch) ── */}
        <Environment key={isDark ? "dark-env" : "light-env"} resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer
              form="circle"
              intensity={isDark ? 3.5 : 2}
              rotation-x={Math.PI / 2}
              position={[0, 5, -9]}
              scale={2}
              color={isDark ? "#22d3ee" : "#38bdf8"}
            />
            <Lightformer
              form="ring"
              intensity={isDark ? 2.5 : 1.8}
              rotation-y={Math.PI / 2}
              position={[-5, 1, -1]}
              scale={2}
              color={isDark ? "#8b5cf6" : "#ffffff"}
            />
            <Lightformer
              form="rect"
              intensity={isDark ? 2.0 : 1.2}
              position={[10, 1, 0]}
              scale={8}
              color={isDark ? "#22d3ee" : "#cbd5e1"}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="circle"
              intensity={isDark ? 1.5 : 0.8}
              position={[0, -5, 0]}
              scale={3}
              color={isDark ? "#818cf8" : "#f8fafc"}
            />
          </group>
        </Environment>

        {/* ── Interactive gentle orbit controls ── */}
        <OrbitControls
          ref={controls}
          enablePan={false}
          enableZoom={false}
          minAzimuthAngle={activeScene === "workspace" ? -Infinity : -0.85}
          maxAzimuthAngle={activeScene === "workspace" ? Infinity : 0.85}
          rotateSpeed={0.5}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 3}
        />
      </Suspense>
    </Canvas>
  );
}
