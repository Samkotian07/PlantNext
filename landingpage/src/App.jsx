import { lazy, Suspense, useState } from "react";
import {
  ArrowRight,
  Map,
  Menu,
  X,
  PhoneOff,
  Tractor,
  PanelsTopLeft,
  Users,
  Wheat,
  Drone,
  Droplets,
  Truck,
  Mouse,
  ChevronDown,
} from "lucide-react";
import logo from "./assets/PlantNext Agricultural Tech Logo.png";
import { translations } from "./translations";
import WaitlistSection from "./WaitlistSection";
import "@fontsource-variable/manrope";
import "./index.css";

const FarmTile3D = lazy(() => import("./FarmTile3D"));
const ids = ["problem", "services", "roadmap", "waitlist"];
const Logo = () => (
  <a href="#home">
    <img className="logo" src={logo} alt="PlantNext" />
  </a>
);

function Navbar({ t, lang, switchTo }) {
  const [open, toggle] = useState(false);
  return (
    <header>
      <div className="wrap flex items-center justify-between">
        <Logo />
        <nav className={open ? "open" : ""}>
          {t.nav.map((label, i) => (
            <a key={i} href={"#" + ids[i]} onClick={() => toggle(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3 lg:gap-5">
          <div className="lang">
            {["EN", "ಕನ್ನಡ"].map((label, i) => (
              <button
                key={i}
                aria-pressed={lang === (i ? "kn" : "en")}
                onClick={() => switchTo(i ? "kn" : "en")}
              >
                {label}
              </button>
            ))}
          </div>
          <a className="btn primary access" href="#waitlist">
            {t.early}
            <ArrowRight />
          </a>
          <button
            className="lg:hidden"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero({ t }) {
  return (
    <section className="hero relative overflow-hidden">
      <svg
        className="contours"
        viewBox="0 0 1440 300"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {Array.from({ length: 26 }, (_, i) => (
          <path
            key={i}
            transform={`translate(0 ${i * 7})`}
            d={`M-10 135 Q180 ${76 + i * 3} 430 207 T940 165 T1460 ${22 - i * 2}`}
          />
        ))}
      </svg>
      <div className="wrap duo">
        <div className="copy relative">
          <span className="badge">
            <i />
            {t.badge}
          </span>
          <h1>
            {t.title.map((line, i) => (
              <span className="block" key={i}>
                {line}
              </span>
            ))}
          </h1>
          <p>{t.intro}</p>
          <div className="actions flex flex-wrap gap-3">
            <a className="btn primary" href="#waitlist">
              {t.join}
              <ArrowRight />
            </a>
            <a className="btn secondary" href="#roadmap">
              <Map />
              {t.explore}
            </a>
          </div>
        </div>
        <div className="stage">
          <Suspense fallback={<div className="loader">{t.loading}</div>}>
            <FarmTile3D t={t} />
          </Suspense>
        </div>
      </div>
      <a className="scroll" href="#problem" aria-label={t.problem}>
        <Mouse size={23} />
        <ChevronDown size={15} />
      </a>
    </section>
  );
}

function ProblemGrid({ t }) {
  return (
    <section className="wrap blocksection" id="problem">
      <small>{t.problem}</small>
      <h2>
        {t.gap[0]}
        <br />
        <span>{t.gap[1]}</span>
      </h2>
      <div className="cards">
        {t.issues.map(([title, body], i) => {
          const Icon = [PhoneOff, Tractor, PanelsTopLeft][i];
          return (
            <article key={i}>
              <Icon />
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
function ServicesList({ t }) {
  return (
    <section id="services">
      <div className="wrap blocksection">
        <small>{t.nav[1]}</small>
        <h2>{t.connect}</h2>
        <div className="cards">
          {t.services.map((label, i) => {
            const Icon = [Users, Tractor, Wheat, Drone, Droplets, Truck][i];
            return (
              <article key={i} className="flex gap-4 items-center">
                <Icon />
                {label}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function Roadmap({ t }) {
  return (
    <section id="roadmap" className="wrap blocksection">
      <small>{t.nav[2]}</small>
      <h2>{t.rollout}</h2>
      <div className="cards">
        {t.phases.map(([label, title, body], i) => (
          <div key={i} className="phase">
            <b>{label}</b>
            <h3>{title}</h3>
            {body && <p>{body}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer className="wrap flex items-center justify-between flex-wrap gap-4">
      <Logo />
      <a href="mailto:hello@plantnext.in">hello@plantnext.in</a>© 2026 PlantNext
    </footer>
  );
}
export default function App() {
  const [lang, set] = useState("en");
  const t = translations[lang];
  return (
    <div id="home">
      <Navbar
        t={t}
        lang={lang}
        switchTo={(l) => {
          document.documentElement.lang = l;
          set(l);
        }}
      />
      <main>
        <Hero t={t} />
        <ProblemGrid t={t} />
        <ServicesList t={t} />
        <Roadmap t={t} />
        <WaitlistSection t={t} />
      </main>
      <Footer />
    </div>
  );
}
