import LivingFarmActors from "./LivingFarmActors";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Component, Suspense, useRef, useState, useEffect } from "react";
function Farm({ ready }) {
  const { scene } = useGLTF("/models/farm-tile.glb");
  const width = useThree((s) => s.viewport.width);
  const groupRef = useRef();
  useEffect(() => {
    ready(true);
  }, [ready]);
  useFrame(({ pointer, clock }) => {
    const g = groupRef.current;
    g.rotation.y +=
      (0.78 +
        Math.sin(clock.elapsedTime * 0.35) * 0.055 +
        pointer.x * 0.18 -
        g.rotation.y) *
      0.045;
    g.rotation.x += (-pointer.y * 0.065 - g.rotation.x) * 0.045;
  });
  return (
    <group ref={groupRef} rotation={[0, 0.78, 0]} scale={width / 1.48}>
      <group position={[0, -0.31, 0]}>
        <primitive object={scene} />
        <LivingFarmActors />
      </group>
    </group>
  );
}

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
export default function FarmTile3D({ t }) {
  const [loaded, set] = useState(false);

  const container = useRef();
  const [visible, setVisible] = useState(true);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  useEffect(() => {
    if (!container.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  const still = <img src="/farm-preview.png" alt={t.farm} className="w-full" />;
  if (reduced) return still;
  return (
    <SceneBoundary fallback={still}>
      <div
        ref={container}
        className="farm"
        style={{ height: "100%", position: "relative" }}
        aria-label={t.farm}
      >
        {!loaded && <div className="loader">{t.loading}</div>}
        <Canvas
          frameloop={visible ? "always" : "never"}
          orthographic
          camera={{ position: [0, 1.42, 3], zoom: 150 }}
          dpr={[1, matchMedia("(max-width: 800px)").matches ? 1.25 : 1.5]}
          gl={{ antialias: true, alpha: true }}
        >
          <hemisphereLight intensity={1.65} groundColor="#ffeecc" />
          <directionalLight position={[-3, 5, 3]} intensity={2.1} />
          <Suspense fallback={null}>
            <Farm ready={set} />
          </Suspense>
        </Canvas>
      </div>
    </SceneBoundary>
  );
}
