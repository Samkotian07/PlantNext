import { useState } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import emblem from "./assets/Glossy Tech-Agriculture P Emblem.png";

export default function WaitlistSection({ t }) {
  const [role, setRole] = useState(0);
  const [state, setState] = useState("");
  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    data.role = ["farmer", "provider", "partner"][role];
    data.contact = data.contact.trim();
    if (!data.contact.includes("@"))
      data.contact = data.contact.replace(/[ ()-]/g, "");
    if (!/^(?:[^\s@]+@[^\s@]+\.[^\s@]+|\+?\d{8,15})$/.test(data.contact))
      return setState("invalid");
    setState("saving");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setState(res.status === 204 ? "success" : "error");
    } catch {
      setState("error");
    }
  }
  return (
    <section
      className="wrap panel relative overflow-hidden text-center"
      id="waitlist"
    >
      <img
        src={emblem}
        alt=""
        className="absolute opacity-10 -right-24 -bottom-20 w-96 pointer-events-none"
      />
      <div className="relative">
        {state === "success" ? (
          <div role="status">
            <CircleCheck className="mx-auto mb-6" size={48} />
            <h2>{t.success}</h2>
          </div>
        ) : (
          <>
            <h2>{t.join}</h2>
            <form onSubmit={submit}>
              <fieldset disabled={state === "saving"}>
                <div className="roles flex justify-center flex-wrap gap-1">
                  {t.roles.map((r, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-pressed={role === i}
                      onClick={() => setRole(i)}
                    >
                      {r}
                    </button>
                  ))}
                </div>
                <div className="grid md:grid-cols-3 gap-3">
                  {t.fields.map((f, i) => (
                    <input
                      key={i}
                      required
                      pattern=".*\S.*"
                      maxLength={150}
                      name={["name", "contact", "district"][i]}
                      placeholder={f}
                      aria-label={f}
                    />
                  ))}
                </div>
                {["invalid", "error"].includes(state) && (
                  <p role="alert" className="mt-4">
                    {t[state]}
                  </p>
                )}
                <button className="btn primary mt-7">
                  {t.join}
                  <ArrowRight />
                </button>
              </fieldset>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
