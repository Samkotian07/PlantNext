import { useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  ScanLine,
  Wallet,
  Apple,
  UserCheck,
  Users,
  Tractor,
  Drone,
  Truck,
  ChartNoAxesCombined,
  LandPlot,
  ScanEye,
  Leaf,
  Scan,
} from "lucide-react";

const totals = [2000, 1500, 500, 200];
export function Traction({ t }) {
  const target = useRef(null);
  const [fraction, set] = useState(0);
  useEffect(() => {
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function step(now) {
        const elapsed = Math.min(1, Math.max(0, (now - start) / 1150));
        set(1 - (1 - elapsed) ** 3);
        if (elapsed < 1) frame = requestAnimationFrame(step);
      }
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) set(1);
      else frame = requestAnimationFrame(step);
    });
    observer.observe(target.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section id="traction" ref={target} aria-label={t.nav[0]}>
      <div className="wrap grid grid-cols-2 md:grid-cols-4 gap-y-6">
        {totals.map((n, i) => (
          <div key={n}>
            <strong>
              {Math.floor(n * fraction).toLocaleString("en-IN")}
              <span>+</span>
            </strong>
            {t.metrics[i]}
          </div>
        ))}
      </div>
    </section>
  );
}
function Items({ icons, labels }) {
  return labels.map((label, i) => {
    const Icon = icons[i];
    return (
      <li key={i}>
        <Icon />
        {label}
      </li>
    );
  });
}
export function Platform({ t }) {
  return (
    <section className="wrap blocksection" id="platform">
      <small>{t.nav[1]}</small>
      <h2>{t.market}</h2>
      <p>{t.source}</p>
      <ul className="benefits">
        <Items icons={[BadgeCheck, ScanLine, Wallet]} labels={t.features} />
      </ul>
      <h3>{t.connect}</h3>
      <ul className="services">
        <Items
          icons={[
            Apple,
            UserCheck,
            Users,
            Tractor,
            Drone,
            Truck,
            ChartNoAxesCombined,
            LandPlot,
            ScanEye,
          ]}
          labels={t.services}
        />
      </ul>
    </section>
  );
}
function Preview({ t, scan }) {
  return (
    <div className="preview">
      <div className="flex justify-between flex-wrap gap-2 mb-4">
        <b>{scan ? t.scan : t.chart}</b>
        <span>{t.preview}</span>
      </div>
      {scan ? (
        <div className="leaf">
          <Scan />
          <Leaf />
          <i />
        </div>
      ) : (
        t.costs.map((label, i) => (
          <div className="cost" key={i}>
            {label}
            <div>
              <i style={{ width: ["73%", "52%", "29%"][i] }} />
            </div>
          </div>
        ))
      )}
    </div>
  );
}
export function Intelligence({ t }) {
  return (
    <section id="intelligence" className="wrap blocksection">
      <small>{t.nav[2]}</small>
      <h2>{t.intelligence}</h2>
      <div className="cards">
        {t.advice.map(([title, body], i) => (
          <article key={i}>
            <Preview t={t} scan={i === 1} />
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
