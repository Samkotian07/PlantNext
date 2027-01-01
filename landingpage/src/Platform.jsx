import { useEffect, useRef, useState } from "react";
import {
  Handshake,
  Package,
  Tractor,
  Sprout,
  MessagesSquare,
  BrainCircuit,
  Users,
  Store,
  Truck,
  Wrench,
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
    <section id="traction" ref={target} aria-labelledby="targets">
      <h2 id="targets">{t.targets}</h2>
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

export function Mission({ t }) {
  return (
    <section className="wrap blocksection narrative" id="mission">
      <div>
        <small>{t.nav[0]}</small>
        <h2>{t.mission}</h2>
      </div>
      <div>
        {t.story.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}
const solutionIcons = [
  Handshake,
  Package,
  Tractor,
  Sprout,
  MessagesSquare,
  BrainCircuit,
];
const stakeholderIcons = [Users, Store, Truck, Wrench];
export function Platform({ t }) {
  return (
    <section id="platform">
      <div className="wrap blocksection">
        <small>{t.nav[1]}</small>
        <h2>{t.platform}</h2>
        <div className="cards">
          {t.solutions.map(([heading, body], i) => {
            const Icon = solutionIcons[i];
            const label =
              i === 0 ? t.priority : i === 5 ? t.differentiator : null;
            return (
              <article key={i}>
                <div className="flex items-center gap-3">
                  <Icon aria-hidden="true" />
                  {label && <span>{label}</span>}
                </div>
                <h3>
                  0{i + 1}. {heading}
                </h3>
                <p>{body}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export function Ecosystem({ t }) {
  return (
    <section className="wrap blocksection" id="ecosystem">
      <small>{t.nav[2]}</small>
      <h2>{t.ecosystem}</h2>
      <p>{t.ecosystemIntro}</p>
      <div className="cards">
        {t.stakeholders.map(([heading, body], i) => {
          const Icon = stakeholderIcons[i];
          return (
            <article key={i}>
              <Icon aria-hidden="true" />
              <h3>{heading}</h3>
              <p>{body}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
export function Commitment({ t }) {
  return (
    <section className="wrap blocksection commitment">
      <h2>{t.commitment}</h2>
      <p>{t.pledge}</p>
      <strong>{t.tagline}</strong>
    </section>
  );
}
