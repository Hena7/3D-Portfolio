import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import * as T from "three";
import { Chassis, DisplayStand, Label, Strip, Trace } from "./Hardware";
import { layers, type Selection } from "./sceneOptions";

function CoolingFan({ x, color }: { x: number; color: string }) {
  return (
    <group position={[x, 0, 0]}>
      <mesh>
        <circleGeometry args={[0.31, 32]} />
        <meshBasicMaterial color="#050816" />
      </mesh>
      <mesh position={[0, 0, 0.01]}>
        <torusGeometry args={[0.266, 0.016, 8, 48]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      {Array.from({ length: 7 }, (_, i) => (
        <group key={i} rotation={[0, 0, (i * Math.PI * 2) / 7]}>
          <mesh
            position={[0.15, 0, 0.014]}
            rotation={[0, 0, 0.52]}
            scale={[0.093, 0.037, 0.013]}
          >
            <sphereGeometry args={[1, 12, 8]} />
            <meshStandardMaterial color="#64769b" metalness={0.55} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0, 0.024]}>
        <circleGeometry args={[0.068, 24]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

function Blade({ index, selected, onSelect }: Selection & { index: number }) {
  const { color, name } = layers[index];
  const active = selected === index;
  const group = useRef<T.Group>(null);
  const led = useRef<T.Group>(null);
  const reduced = useReducedMotion();
  useFrame(({ clock }, delta) => {
    if (!group.current || !led.current) return;
    const end = active ? 0.39 : 0;
    group.current.position.z = reduced
      ? end
      : T.MathUtils.damp(group.current.position.z, end, 8, delta);
    led.current.scale.x = reduced
      ? 0.75
      : 0.62 + 0.32 * Math.sin(clock.elapsedTime * 2.4 + index * 2);
  });
  return (
    <group
      ref={group}
      position={[0, 1.04 - index * 1.04, 0]}
      onClick={(e) => {
        e.stopPropagation();
        if (e.delta < 6) onSelect(index);
      }}
    >
      <Chassis
        position={[0, 0, 0]}
        size={[3.96, 0.84, 2.22]}
        radius={0.12}
        color={active ? "#41577e" : "#263552"}
      />
      <Chassis
        position={[0, 0, 1.11]}
        size={[3.68, 0.665, 0.085]}
        color="#080f20"
      />
      <Strip
        position={[0, -0.354, 1.12]}
        size={[3.56, 0.024, 0.022]}
        color={color}
      />
      <Strip
        position={[1.976, -0.294, 0]}
        size={[0.014, 0.023, 1.99]}
        color={color}
      />
      <group position={[-1.37, 0, 1.17]}>
        <Label
          position={[0, 0.055, 0]}
          width={0.73}
          height={0.33}
          text={name.toUpperCase()}
          color={color}
        />
        <Strip
          position={[0, -0.16, 0]}
          size={[0.58, 0.026, 0.01]}
          color="#283653"
        />
        <group ref={led} position={[-0.29, -0.16, 0.01]}>
          <Strip
            position={[0.29, 0, 0]}
            size={[0.58, 0.026, 0.01]}
            color={color}
          />
        </group>
      </group>
      {[-0.66, 0.02, 0.7].map((x, j) => (
        <group key={x} position={[x, 0, 1.174]}>
          <Chassis
            position={[0, 0, 0]}
            size={[0.59, 0.47, 0.07]}
            radius={0.036}
            color="#364661"
          />
          {[-0.11, 0, 0.11].map((y) => (
            <Strip
              key={y}
              position={[0, y, 0.036]}
              size={[0.41, 0.042, 0.01]}
              color="#080f21"
            />
          ))}
          <Strip
            position={[0.24, 0.01, 0.04]}
            size={[0.023, 0.24, 0.01]}
            color={j === index ? color : "#7489a9"}
          />
        </group>
      ))}
      <mesh position={[1.446, 0, 1.176]}>
        <torusGeometry args={[0.118, 0.022, 8, 32]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <Strip
        position={[1.446, 0.071, 1.19]}
        size={[0.036, 0.153, 0.018]}
        color={color}
      />
      <group position={[1.987, 0.039, 0]} rotation={[0, Math.PI / 2, 0]}>
        <CoolingFan x={-0.44} color={color} />
        <CoolingFan x={0.44} color={color} />
      </group>
      {active && (
        <pointLight
          position={[0, -0.57, 0.82]}
          color={color}
          intensity={1.3}
          distance={2.5}
        />
      )}
      {index === 0 && (
        <group position={[0, 0.425, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <Label
            text="</>"
            position={[0, 0, 0]}
            width={1.65}
            height={1.24}
            color={color}
          />
          {[-1, 1].flatMap((side) =>
            Array.from({ length: 8 }, (_, i) => (
              <Strip
                key={side * 10 + i}
                position={[side * 1.35, i * 0.145 - 0.5, 0]}
                size={[0.5, 0.068, 0.01]}
                color="#0a1224"
              />
            )),
          )}
        </group>
      )}
    </group>
  );
}

export function ServerRack({ selected, onSelect }: Selection) {
  const cables = useMemo(
    () =>
      layers.map(
        (_, i) =>
          new T.CatmullRomCurve3([
            new T.Vector3(-1.3 + i * 0.32, 1.54, -0.76),
            new T.Vector3(-1.4 + i * 0.32, 1.79, -0.76),
            new T.Vector3(-2.23 - i * 0.14, 1.71, -0.6),
            new T.Vector3(-2.4 - i * 0.14, 0.55 - i * 0.41, -0.28),
            new T.Vector3(-2.17 - i * 0.18, -1.53, -0.46),
            new T.Vector3(-1.4 + i * 0.3, -1.61, -0.46),
          ]),
      ),
    [],
  );
  return (
    <DisplayStand rotation={[0.29, -0.54, 0]}>
      <group position={[0.16, 0.17, -0.18]}>
        <Chassis
          position={[0, -1.71, 0]}
          size={[4.28, 0.22, 2.48]}
          radius={0.104}
        />
        <Strip
          position={[0, -1.71, 1.241]}
          size={[3.89, 0.032, 0.01]}
          color={layers[selected].color}
        />
        {[-1.68, 1.68].map((x) => (
          <Chassis
            key={x}
            position={[x, -0.14, -0.9]}
            size={[0.2, 3.04, 0.22]}
          />
        ))}
        {layers.map((layer, index) => (
          <group key={layer.name}>
            <Blade index={index} selected={selected} onSelect={onSelect} />
            <Trace
              curve={cables[index]}
              color={layer.color}
              active={selected === index}
              radius={0.044}
            />
          </group>
        ))}
      </group>
    </DisplayStand>
  );
}
