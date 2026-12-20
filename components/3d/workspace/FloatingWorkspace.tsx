"use client";

import type { Project } from "@/lib/data";
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as T from "three";

type XYZ = [number, number, number];
const cyan = "#22d3ee",
  mint = "#34d399",
  violet = "#a78bfa";

function Block({
  at,
  size,
  color = "#243149",
  radius = 0.045,
}: {
  at: XYZ;
  size: XYZ;
  color?: string;
  radius?: number;
}) {
  return (
    <RoundedBox args={size} position={at} radius={radius} smoothness={2}>
      <meshStandardMaterial color={color} metalness={0.38} roughness={0.4} />
    </RoundedBox>
  );
}

function Ring({
  r,
  color,
  thickness = 0.018,
}: {
  r: number;
  color: string;
  thickness?: number;
}) {
  return (
    <mesh>
      <torusGeometry args={[r, thickness, 8, 64]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

function display(mode: "code" | "terminal" | "activity", project?: Project) {
  const panel = document.createElement("canvas");
  const side = mode === "activity";
  const w = (panel.width = side ? 440 : 1080),
    h = (panel.height = 640);
  const c = panel.getContext("2d")!;
  function rect(
    x: number,
    y: number,
    width: number,
    height: number,
    color: string,
  ) {
    c.fillStyle = color;
    c.fillRect(x, y, width, height);
  }
  function text(label: string, x: number, y: number, color: string, size = 42) {
    c.fillStyle = color;
    c.font = "bold " + size + "px monospace";
    c.fillText(label, x, y);
  }
  rect(0, 0, w, h, "#070e23");
  rect(0, 0, w, 68, "#172342");
  ["#ff717d", "#ffbd5e", mint].forEach((color, i) => {
    c.fillStyle = color;
    c.beginPath();
    c.arc(32 + i * 35, 34, 10, 0, Math.PI * 2);
    c.fill();
  });
  text(
    project
      ? project.title
      : side
        ? "git log"
        : mode === "code"
          ? "profile.ts"
          : "~/portfolio",
    150,
    46,
    "#d1edff",
    32,
  );
  if (project) {
    text(project.category, 48, 232, mint, 48);
    text(project.title, 48, 330, "#ffffff", 54);
    text(project.tags.slice(0, 3).join(" · "), 48, 412, cyan, 36);
    text("Tap for next project →", 48, 540, "#b2bfff", 34);
  } else if (side) {
    text("main", 35, 146, mint, 46);
    for (let i = 0; i < 7; i++) {
      const x = i === 2 || i === 3 ? 113 : 54,
        y = 205 + i * 57;
      rect(50, y, 8, i === 6 ? 0 : 57, cyan);
      if (x === 113) {
        rect(54, y, 60, 6, violet);
        rect(x, y, 6, i === 2 ? 57 : 0, violet);
      }
      c.beginPath();
      c.arc(x, y, 13, 0, Math.PI * 2);
      c.fillStyle = x === 54 ? cyan : violet;
      c.fill();
      rect(155, y - 7, 130 + ((i * 37) % 102), 14, i % 3 ? "#6285b3" : mint);
    }
  } else {
    const rows =
      mode === "code"
        ? [
            ["const dev = {", violet],
            ['  name: "Henok Mekonnen",', mint],
            ['  role: "Full-Stack Developer",', mint],
            ['  stack: ["React", "Node.js"],', cyan],
            ['  focus: "AI & Security"', cyan],
            ["};", violet],
            ["", cyan],
            ["export default dev;", "#efadff"],
          ]
        : [
            ["$ whoami", mint],
            ["Henok Mekonnen Berhe", "#e7f5ff"],
            ["$ ls projects", mint],
            ["tournament    lena-luxe", cyan],
            ["maedot        yzezun", cyan],
            ["$ git branch --show-current", mint],
            ["main", "#e7f5ff"],
            ["$ ▋", mint],
          ];
    rows.forEach(([line, color], i) => {
      const y = 135 + i * 60;
      if (mode === "code") text(String(i + 1), 32, y, "#57719a", 32);
      text(line, mode === "code" ? 99 : 45, y, color);
    });
    rect(0, 589, w, 51, "#065073");
    text("⑂ main                       UTF-8", 28, 625, "#ecffff", 30);
  }
  const map = new T.CanvasTexture(panel);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function Monitor({
  side = false,
  project,
  terminal = false,
  toggle,
}: {
  side?: boolean;
  project?: Project;
  terminal?: boolean;
  toggle?: () => void;
}) {
  const w = side ? 1.22 : 3.32,
    h = side ? 1.86 : 2;
  const mode = side ? "activity" : terminal ? "terminal" : "code";
  const texture = useMemo(() => display(mode, project), [mode, project]);
  useEffect(() => {
    if (!project?.image) return;
    const preview = new Image();
    preview.onload = () => {
      const canvas = texture.image as HTMLCanvasElement;
      const context = canvas.getContext("2d")!;
      context.drawImage(preview, 0, 68, canvas.width, canvas.height - 68);
      texture.needsUpdate = true;
    };
    preview.src = project.image;
    return () => {
      preview.onload = null;
    };
  }, [texture, project]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <group
      position={side ? [-2.12, 0, -0.48] : [0.19, 0, -0.77]}
      rotation={[0, side ? 0.5 : 0, 0]}
    >
      <Block at={[0, 0.07, 0]} size={[0.88, 0.12, 0.56]} />
      <Block at={[0, 0.48, 0]} size={[0.22, 0.84, 0.16]} />
      <Block
        at={[0, 1.55, 0]}
        size={[w + 0.16, h + 0.18, 0.17]}
        color="#303c58"
        radius={0.07}
      />
      <mesh
        position={[0, 1.55, 0.09]}
        onClick={(e) => {
          if (toggle && e.delta < 6) {
            e.stopPropagation();
            toggle();
          }
        }}
      >
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.55 - h / 2 - 0.045, 0.09]}>
        <boxGeometry args={[0.28, 0.018, 0.01]} />
        <meshBasicMaterial color={mint} />
      </mesh>
    </group>
  );
}

function Tower() {
  const fans = useRef<T.Group>(null);
  const reduced = useReducedMotion();
  useFrame((_, dt) => {
    if (fans.current && !reduced)
      fans.current.children.forEach((f) => (f.rotation.z += dt * 2));
  });
  return (
    <group position={[2.46, 0.93, -0.48]}>
      <Block
        at={[0, 0, 0]}
        size={[0.94, 1.85, 1.47]}
        color="#172138"
        radius={0.085}
      />
      <Block
        at={[0, 0, 0.737]}
        size={[0.8, 1.69, 0.028]}
        color="#090e22"
        radius={0.012}
      />
      <group ref={fans}>
        {[cyan, violet, "#8b5cf6"].map((color, i) => (
          <group key={color} position={[0, 0.54 - i * 0.54, 0.762]}>
            <Ring r={0.237} color={color} thickness={0.026} />
            <Ring r={0.077} color={color} thickness={0.012} />
            {Array.from({ length: 7 }, (_, j) => (
              <group key={j} rotation={[0, 0, (j * 2 * Math.PI) / 7]}>
                <mesh
                  position={[0.146, 0, 0]}
                  rotation={[0, 0, 0.36]}
                  scale={[0.078, 0.032, 0.012]}
                >
                  <sphereGeometry args={[1, 10, 6]} />
                  <meshBasicMaterial color={color} transparent opacity={0.47} />
                </mesh>
              </group>
            ))}
          </group>
        ))}
      </group>
      <mesh position={[0.472, 0, 0]}>
        <boxGeometry args={[0.01, 1.64, 0.026]} />
        <meshBasicMaterial color={cyan} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Keyboard() {
  // Share geometry and draw all keycaps in one instanced pass.
  const keys = useRef<T.InstancedMesh>(null);
  useEffect(() => {
    const mesh = keys.current!;
    let i = 0;
    for (let row = 0; row < 5; row++)
      for (let col = 0; col < 14; col++) {
        if (row === 4 && col > 4 && col < 10) continue;
        const space = row === 4 && col === 4;
        mesh.setMatrixAt(
          i,
          new T.Matrix4()
            .makeScale(space ? 0.92 : 0.138, 0.07, 0.127)
            .setPosition(
              (col - 6.5 + (space ? 2.5 : 0)) * 0.157,
              0.087,
              (row - 2) * 0.15,
            ),
        );
        mesh.setColorAt(
          i++,
          new T.Color(
            space
              ? cyan
              : col === 13
                ? violet
                : col === 0
                  ? violet
                  : row === 0
                    ? "#819cc8"
                    : "#344567",
          ),
        );
      }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, []);
  return (
    <group position={[-0.08, 0.085, 0.78]}>
      <Block at={[0, 0, 0]} size={[2.34, 0.115, 0.86]} color="#0a1123" />
      <instancedMesh ref={keys} args={[undefined, undefined, 65]}>
        <boxGeometry />
        <meshStandardMaterial />
      </instancedMesh>
      <mesh position={[0, 0, 0.432]}>
        <boxGeometry args={[2.2, 0.023, 0.01]} />
        <meshBasicMaterial color={cyan} toneMapped={false} />
      </mesh>
    </group>
  );
}

export function FloatingWorkspace({
  project,
  terminal,
  toggle,
}: {
  project?: Project;
  terminal: boolean;
  toggle: () => void;
}) {
  const group = useRef<T.Group>(null);
  const atom = useRef<T.Group>(null);
  const { width, height } = useThree((s) => s.viewport);
  const reduced = useReducedMotion();
  useFrame(({ clock, pointer }, dt) => {
    if (!group.current || !atom.current || reduced) return;
    group.current.rotation.y = T.MathUtils.damp(
      group.current.rotation.y,
      -0.34 + pointer.x * 0.16,
      4,
      dt,
    );
    atom.current.position.y = 2.91 + 0.09 * Math.sin(clock.elapsedTime * 1.7);
    atom.current.rotation.z = clock.elapsedTime * 0.22;
  });
  return (
    <group scale={Math.min(width / 8.25, height / 6.25)}>
      <ambientLight intensity={1.05} />
      <pointLight position={[2.6, 1.1, 1.35]} color="#8b5cf6" intensity={9} distance={5} />
      <pointLight position={[-2.9, 1.35, 1]} color={cyan} intensity={4} distance={4} />
      <directionalLight position={[2, 6, 4]} intensity={2.1} />
      <group ref={group} rotation={[0.32, -0.34, 0]} position={[0, -0.92, 0]}>
        <Block at={[0, -0.19, 0]} size={[6.35, 0.37, 3.12]} radius={0.16} />
        <Block
          at={[0, -0.37, 0]}
          size={[6.1, 0.16, 2.94]}
          radius={0.075}
          color="#0e1526"
        />
        <RoundedBox
          args={[6.36, 0.055, 3.13]}
          position={[0, -0.23, 0]}
          radius={0.027}
        >
          <meshBasicMaterial color={cyan} toneMapped={false} />
        </RoundedBox>
        <Monitor project={project} terminal={terminal} toggle={toggle} />
        <Monitor side />
        <Tower />
        <Keyboard />
        <Block
          at={[1.71, 0.035, 0.86]}
          size={[0.95, 0.055, 0.94]}
          color="#10172b"
          radius={0.025}
        />
        <mesh position={[1.72, 0.127, 0.79]} scale={[0.164, 0.108, 0.32]}>
          <sphereGeometry />
          <meshStandardMaterial color="#7590ad" />
        </mesh>
        <Block
          at={[1.72, 0.234, 0.72]}
          size={[0.038, 0.035, 0.114]}
          color={cyan}
          radius={0.01}
        />
        <group position={[-2.18, 0.29, 0.82]}>
          <mesh>
            <cylinderGeometry args={[0.29, 0.24, 0.57, 40]} />
            <meshStandardMaterial color="#acc8db" />
          </mesh>
          <mesh position={[0, 0.29, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.25, 40]} />
            <meshStandardMaterial color="#311909" />
          </mesh>
          <group position={[-0.28, 0, 0]}>
            <Ring r={0.155} color="#aac4df" thickness={0.043} />
          </group>
        </group>
        <group ref={atom} position={[2.26, 2.91, -0.47]}>
          {[0, 1, 2].map((i) => (
            <group key={i} rotation={[0, 0, (i * Math.PI) / 3]}>
              <group scale={[1, 0.38, 1]}>
                <Ring r={0.58} color={cyan} thickness={0.032} />
              </group>
            </group>
          ))}
          <mesh>
            <sphereGeometry args={[0.102]} />
            <meshBasicMaterial color={cyan} toneMapped={false} />
          </mesh>
        </group>
        <pointLight
          position={[0, 1, 0.56]}
          intensity={3}
          color={cyan}
          distance={4}
        />
      </group>
    </group>
  );
}
