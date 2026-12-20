import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useReducedMotion } from "framer-motion";
import * as T from "three";

export type Point = [number, number, number];

export function Chassis({
  position,
  size,
  color = "#253353",
  radius = 0.07,
}: {
  position: Point;
  size: Point;
  color?: string;
  radius?: number;
}) {
  return (
    <RoundedBox args={size} position={position} radius={radius} smoothness={2}>
      <meshStandardMaterial color={color} metalness={0.48} roughness={0.34} />
    </RoundedBox>
  );
}

export function Strip({
  position,
  size,
  color,
}: {
  position: Point;
  size: Point;
  color: string;
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  );
}

// Local canvas labels keep lettering sharp at an angle without loading a font.
export function Label({
  position,
  width,
  height,
  text,
  color,
}: {
  position: Point;
  width: number;
  height: number;
  text: string;
  color: string;
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.height = 96;
    canvas.width = Math.round((96 * width) / height);
    const c = canvas.getContext("2d")!;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.font = "bold 80px monospace";
    c.fillStyle = "white";
    c.fillText(text, canvas.width / 2, 50, canvas.width);
    const map = new T.CanvasTexture(canvas);
    map.anisotropy = 4;
    return map;
  }, [width, height, text]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <mesh position={position}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial
        map={texture}
        transparent
        depthWrite={false}
        color={color}
        toneMapped={false}
      />
    </mesh>
  );
}

export function Trace({
  curve,
  color,
  active = true,
  radius = 0.04,
}: {
  curve: T.Curve<T.Vector3>;
  color: string;
  active?: boolean;
  radius?: number;
}) {
  const light = useRef<T.Mesh>(null);
  const reduced = useReducedMotion();
  useFrame(({ clock }) => {
    if (light.current && active && !reduced)
      curve.getPointAt((clock.elapsedTime * 0.32) % 1, light.current.position);
  });
  return (
    <group>
      <mesh>
        <tubeGeometry args={[curve, 64, radius, 10, false]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      {active && (
        <>
          <mesh>
            <tubeGeometry args={[curve, 64, radius * 1.95, 10, false]} />
            <meshBasicMaterial
              color={color}
              transparent
              opacity={0.16}
              depthWrite={false}
            />
          </mesh>
          {!reduced && (
            <mesh ref={light}>
              <sphereGeometry args={[radius * 1.7, 16, 12]} />
              <meshBasicMaterial color="#ffffff" toneMapped={false} />
            </mesh>
          )}
        </>
      )}
    </group>
  );
}

export function DisplayStand({
  rotation,
  children,
}: {
  rotation: Point;
  children: React.ReactNode;
}) {
  const { width, height } = useThree((state) => state.viewport);
  return (
    <group scale={Math.min(width / 7.3, height / 5.55)}>
      <ambientLight intensity={1.15} />
      <directionalLight position={[-3, 6, 4]} intensity={2.1} color="#dbeafe" />
      <pointLight
        position={[3, 1, 1]}
        intensity={10}
        color="#8b5cf6"
        distance={5}
      />
      <pointLight
        position={[-3, 2, 2]}
        intensity={7}
        color="#22d3ee"
        distance={5}
      />
      <group rotation={rotation}>{children}</group>
    </group>
  );
}
