import { Component, lazy, Suspense, useState, useEffect } from "react";
import { Sprout } from "lucide-react";
import emblem from "./assets/Glossy Tech-Agriculture P Emblem.png";
import { createPortal } from "react-dom";
const Viewer = lazy(() => import("./FarmTile3D"));

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure(true);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function FarmStage({ t }) {
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fallback, setFallback] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const done = ready || fallback;
  const [hidden, hide] = useState(fallback);
  useEffect(() => {
    const timer = done
      ? setTimeout(() => hide(true), 450)
      : setTimeout(() => setFallback(true), 8000);
    return () => clearTimeout(timer);
  }, [done]);
  return (
    <div className="stage">
      {!hidden &&
        createPortal(
          <div className={"gate " + (done ? "done" : "")} role="status">
            <img src={emblem} alt="PlantNext" />
            <Sprout />
            <b>{t.loading}</b>
            <div className="track">
              <div style={{ width: (done ? 100 : progress) + "%" }} />
            </div>
          </div>,
          document.body,
        )}
      {(!ready || fallback) && (
        <img
          className="absolute inset-0 w-full"
          src="/farm-preview.png"
          alt={t.farm}
        />
      )}
      {!fallback && (
        <SceneBoundary onFailure={setFallback}>
          <Suspense fallback={null}>
            <Viewer t={t} ready={setReady} report={setProgress} />
          </Suspense>
        </SceneBoundary>
      )}
    </div>
  );
}
