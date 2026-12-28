import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function Block({ at, size, color }) {
  return (
    <mesh position={at}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

function Worker({ offset, shirt }) {
  const body = useRef(),
    legs = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime + offset;
    const x = -0.22 + 0.132 * Math.sin(t * 0.43);
    body.current.position.set(
      x,
      0.232 + 0.002 * Math.abs(Math.sin(t * 6)),
      0.246 - 0.06 * x,
    );
    body.current.rotation.y =
      (Math.PI / 2) * Math.tanh(12 * Math.cos(t * 0.43));
    legs.current.children.forEach(
      (leg, i) => (leg.rotation.x = (i ? 1 : -1) * Math.sin(t * 6) * 0.54),
    );
  });
  return (
    <group ref={body} scale={0.01}>
      <group ref={legs} position={[0, 2, 0]}>
        {[-0.51, 0.51].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <Block at={[0, -1, 0]} size={[0.75, 2.1, 0.85]} color="#213538" />
          </group>
        ))}
      </group>
      <Block at={[0, 3, 0]} size={[2.2, 2.4, 1.5]} color={shirt} />
      <Block at={[0, 4.9, 0]} size={[1.55, 1.55, 1.55]} color="#a66233" />
      <mesh position={[0, 6, 0]}>
        <cylinderGeometry args={[0.8, 2, 1, 9]} />
        <meshStandardMaterial color="#ffcb59" />
      </mesh>
    </group>
  );
}
function Tractor() {
  const ref = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 0.37;
    const z = -0.1 + 0.205 * Math.sin(t);
    ref.current.position.set(
      0.033 + 0.036 * Math.cos((z + 0.11) * 14),
      0.233,
      z,
    );
    ref.current.rotation.y = Math.atan2(
      -0.5 * Math.sin((z + 0.11) * 14) * Math.cos(t) + 0.05 * Math.sin(t),
      Math.cos(t),
    );
  });
  return (
    <group ref={ref} scale={0.01}>
      <Block at={[0, 2, 0]} size={[3.3, 2.4, 7]} color="#df520c" />
      <Block at={[0, 4, -1.6]} size={[3.2, 2.6, 3]} color="#234036" />
      <Block at={[0, 5.5, -1.6]} size={[4.6, 0.55, 4.3]} color="#ffab0b" />
      {[-2, 2].flatMap((x) =>
        [-2, 2.4].map((z) => {
          const r = z < 0 ? 1.85 : 1.18;
          return (
            <mesh
              key={x + ":" + z}
              position={[x, r, z]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[r, r, 1.25, 12]} />
              <meshStandardMaterial color="#20291b" />
            </mesh>
          );
        }),
      )}
    </group>
  );
}
export default function LivingFarmActors() {
  return (
    <group>
      <Worker offset={0} shirt="#fff7e9" />
      <Worker offset={6} shirt="#e64f14" />
      <Tractor />
    </group>
  );
}
