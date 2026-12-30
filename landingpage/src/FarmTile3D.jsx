import LivingFarmActors from "./LivingFarmActors";
import { Canvas, useFrame, useThree, useLoader } from "@react-three/fiber";
import { useProgress } from "@react-three/drei";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { Suspense, useRef, useState, useEffect } from "react";
function Farm({ ready, report, attempt }) {
  const { scene } = useLoader(
    GLTFLoader,
    attempt
      ? `/models/farm-tile.glb?retry=${attempt}`
      : "/models/farm-tile.glb",
    (loader) => loader.setMeshoptDecoder(MeshoptDecoder),
    (event) => {
      if (event.total) report((90 * event.loaded) / event.total);
    },
  );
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

export default function FarmTile3D({ t, ready, report, attempt }) {
  const progress = useProgress((s) => s.progress);
  useEffect(() => {
    report((current) => Math.max(current, Math.min(96, progress * 0.96)));
  }, [progress, report]);
  const container = useRef();
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    if (!container.current) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={container}
      className="farm"
      style={{ height: "100%", position: "relative" }}
      aria-label={t.farm}
    >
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
          <Farm ready={ready} report={report} attempt={attempt} />
        </Suspense>
      </Canvas>
    </div>
  );
}
