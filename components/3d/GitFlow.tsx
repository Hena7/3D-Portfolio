import { useMemo } from "react";
import * as T from "three";
import {
  Chassis,
  DisplayStand,
  Label,
  Strip,
  Trace,
  type Point,
} from "./Hardware";
import { branches, type Selection } from "./sceneOptions";

// Each branch rises above the main rail, then rejoins it at a merge commit.
const paths: Point[][] = [
  [
    [-2.38, 0, 0.27],
    [-1.52, 0, 0.27],
    [-0.65, 0, 0.27],
    [0.44, 0, 0.27],
    [1.44, 0, 0.27],
    [2.38, 0, 0.27],
  ],
  [
    [-1.52, 0, 0.27],
    [-0.72, 0.98, 0.52],
    [0.4, 0.98, 0.52],
    [1.44, 0, 0.27],
  ],
  [
    [-0.65, 0, 0.27],
    [0.18, -0.98, 0.58],
    [1.31, -0.98, 0.58],
    [2.38, 0, 0.27],
  ],
];

function rail(points: Point[]) {
  const result = new T.CurvePath<T.Vector3>();
  for (let i = 1; i < points.length; i++) {
    const a = new T.Vector3(...points[i - 1]),
      b = new T.Vector3(...points[i]);
    const dx = (b.x - a.x) * 0.48;
    result.add(
      new T.CubicBezierCurve3(
        a,
        a.clone().setX(a.x + dx),
        b.clone().setX(b.x - dx),
        b,
      ),
    );
  }
  return result;
}

function Commit({
  position,
  color,
  active,
}: {
  position: Point;
  color: string;
  active: boolean;
}) {
  return (
    <group position={position}>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -position[2] / 2]}>
        <cylinderGeometry args={[0.15, 0.19, position[2], 32]} />
        <meshStandardMaterial
          color="#334369"
          metalness={0.52}
          roughness={0.34}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.215, 0.215, 0.15, 36]} />
        <meshStandardMaterial
          color="#121c38"
          metalness={0.6}
          roughness={0.24}
        />
      </mesh>
      <mesh position={[0, 0, 0.085]}>
        <torusGeometry args={[0.156, 0.033, 10, 36]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, 0.079]}>
        <circleGeometry args={[0.082, 32]} />
        <meshBasicMaterial
          color={active ? "#f0faff" : color}
          toneMapped={false}
        />
      </mesh>
      {active && (
        <mesh position={[0, 0, 0.094]}>
          <torusGeometry args={[0.249, 0.008, 6, 40]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
      )}
    </group>
  );
}

const tags: Point[] = [
  [-1.95, -0.63, 0.15],
  [1.78, 1.01, 0.15],
  [-1.46, -1.02, 0.15],
];

export function GitFlow({ selected, onSelect }: Selection) {
  const curves = useMemo(() => paths.map(rail), []);
  return (
    <DisplayStand rotation={[0.26, 0.24, -0.04]}>
      <Chassis
        position={[0, 0, -0.32]}
        size={[5.86, 3.81, 0.45]}
        radius={0.19}
        color="#202d50"
      />
      <Chassis
        position={[0, 0, -0.105]}
        size={[5.68, 3.61, 0.21]}
        radius={0.095}
        color="#0b1227"
      />
      <Strip
        position={[0, -1.91, -0.3]}
        size={[5.39, 0.017, 0.032]}
        color={branches[selected].color}
      />
      <Strip
        position={[-2.934, 0, -0.3]}
        size={[0.015, 3.42, 0.032]}
        color="#8b5cf6"
      />
      <group position={[-2.48, 1.48, 0.024]}>
        <group rotation={[0, 0, Math.PI / 4]}>
          <Chassis
            position={[0, 0, 0]}
            size={[0.38, 0.38, 0.065]}
            color="#8b5cf6"
            radius={0.03}
          />
          <Strip
            position={[-0.054, 0.03, 0.039]}
            size={[0.028, 0.28, 0.01]}
            color="#fff"
          />
          <Strip
            position={[0.016, 0, 0.039]}
            size={[0.16, 0.024, 0.01]}
            color="#fff"
          />
          {[
            [-0.054, -0.104],
            [-0.054, 0.066],
            [0.104, 0],
          ].map(([x, y]) => (
            <mesh key={y} position={[x, y, 0.049]}>
              <circleGeometry args={[0.036, 18]} />
              <meshBasicMaterial color="#fff" />
            </mesh>
          ))}
        </group>
        <Label
          position={[1.08, 0, 0.02]}
          width={1.55}
          height={0.31}
          text="git log"
          color="#d5e5ff"
        />
      </group>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[1.96 + i * 0.24, 1.49, 0.016]}>
          <circleGeometry args={[0.066, 24]} />
          <meshBasicMaterial color={branches[i].color} toneMapped={false} />
        </mesh>
      ))}
      <Strip
        position={[0, 1.244, 0.004]}
        size={[5.3, 0.01, 0.005]}
        color="#364767"
      />
      <Label
        position={[1.84, -1.52, 0.015]}
        width={1.43}
        height={0.224}
        text="HEAD → main"
        color="#92a9cb"
      />
      {branches.map(({ name, color }, i) => {
        const active = i === selected;
        const nodes = i === 0 ? paths[i] : paths[i].slice(1, -1);
        return (
          <group
            key={name}
            onClick={(e) => {
              e.stopPropagation();
              if (e.delta < 6) onSelect(i);
            }}
          >
            <Trace
              curve={curves[i]}
              color={color}
              active={active}
              radius={active ? 0.068 : 0.044}
            />
            {nodes.map((point) => (
              <Commit
                key={point[0]}
                position={point}
                color={color}
                active={active}
              />
            ))}
            <group position={tags[i]}>
              <Chassis
                position={[0, 0, 0]}
                size={[1.39, 0.412, 0.119]}
                radius={0.055}
                color={active ? "#344575" : "#1c2949"}
              />
              <Label
                position={[0, 0, 0.065]}
                width={1.22}
                height={0.303}
                color={color}
                text={name}
              />
              {active && (
                <pointLight
                  position={[0, 0, 0.47]}
                  intensity={0.88}
                  color={color}
                  distance={1.7}
                />
              )}
            </group>
          </group>
        );
      })}
    </DisplayStand>
  );
}
