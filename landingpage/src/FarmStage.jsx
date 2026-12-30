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
    this.props.onFailure("failed");
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function FarmStage({ t }) {
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fallback, setFallback] = useState(() =>
    matchMedia("(prefers-reduced-motion: reduce)").matches ? "paused" : null,
  );
  const [attempt, retry] = useState(0);
  const [expired, expire] = useState(false);
  const done = ready || !!fallback || expired;
  const [hidden, hide] = useState(!!fallback);
  useEffect(() => {
    // A slow download should release the page without unmounting the viewer.
    const timer = done
      ? setTimeout(() => hide(true), 450)
      : setTimeout(() => expire(true), 8000);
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
            <Viewer
              t={t}
              ready={setReady}
              report={setProgress}
              attempt={attempt}
            />
          </Suspense>
        </SceneBoundary>
      )}
      {hidden && (!ready || fallback) && (
        <div className="absolute bottom-0 inset-x-0 flex justify-center">
          {fallback ? (
            <button
              className="rounded-full bg-white shadow px-4 py-2 text-sm font-bold"
              onClick={() => {
                setReady(false);
                if (fallback === "failed") retry((n) => n + 1);
                setFallback(null);
              }}
            >
              {fallback === "paused" ? t.playFarm : t.retryFarm}
            </button>
          ) : (
            <span role="status" className="text-sm">
              {t.loading}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
