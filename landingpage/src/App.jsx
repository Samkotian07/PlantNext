import { useState } from "react";
import {
  ArrowRight,
  Map,
  Sprout,
  Cpu,
  Handshake,
  Menu,
  X,
  Mouse,
  ChevronDown,
} from "lucide-react";
import logo from "./assets/PlantNext Agricultural Tech Logo.png";
import { translations } from "./translations";
import ContactSection from "./ContactSection";
import "@fontsource-variable/manrope";
import "./index.css";

import FarmStage from "./FarmStage";
import { Traction, Platform, Mission, Ecosystem, Commitment } from "./Platform";
const ids = ["mission", "platform", "ecosystem", "contact"];
const Logo = () => (
  <a href="#home">
    <img className="logo" src={logo} alt="PlantNext" />
  </a>
);

function Navbar({ t, lang, switchTo, requestDeck }) {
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
          <a
            className="btn primary access"
            href="#contact"
            onClick={requestDeck}
          >
            {t.deck}
            <ArrowRight />
          </a>
          <button
            className="lg:hidden"
            aria-expanded={open}
            aria-label={t.menu}
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero({ t, requestDeck }) {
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
          <ul className="pillars">
            {t.pillars.map(([heading, body], i) => {
              const Icon = [Sprout, Cpu, Handshake][i];
              return (
                <li key={i}>
                  <Icon aria-hidden="true" />
                  <div>
                    <strong>{heading}</strong>
                    <p>{body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="actions flex flex-wrap gap-3">
            <a className="btn primary" href="#contact" onClick={requestDeck}>
              {t.deck}
              <ArrowRight />
            </a>
            <a className="btn secondary" href="#platform">
              <Map />
              {t.explore}
            </a>
          </div>
        </div>
        <FarmStage t={t} />
      </div>
      <a className="scroll" href="#mission" aria-label={t.nav[0]}>
        <Mouse size={23} />
        <ChevronDown size={15} />
      </a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="wrap flex items-center justify-between flex-wrap gap-4">
      <Logo />
      <a href="mailto:hello@plantnext.in">hello@plantnext.in</a>© 2027 PlantNext
    </footer>
  );
}
export default function App() {
  const [lang, set] = useState("en");
  const t = translations[lang];
  const [role, setRole] = useState(0);
  const requestDeck = () => setRole(0);
  return (
    <div id="home">
      <Navbar
        requestDeck={requestDeck}
        t={t}
        lang={lang}
        switchTo={(l) => {
          document.documentElement.lang = l;
          set(l);
        }}
      />
      <main>
        <Hero requestDeck={requestDeck} t={t} />
        <Mission t={t} />
        <Platform t={t} />
        <Ecosystem t={t} />
        <Traction t={t} />
        <Commitment t={t} />
        <ContactSection role={role} setRole={setRole} t={t} />
      </main>
      <Footer />
    </div>
  );
}
