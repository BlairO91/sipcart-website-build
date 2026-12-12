import { useEffect } from "react";
import { STEPS } from "./shared";

// Three design options for "How It Works" on the pink background, compared on staging
// with ?how=1|2|3 (no parameter shows the current photo-and-list design).

/** 1. Cards: four white cards in a row, large serif numerals. */
export const HowCards = () => (
  <section className="sc-section wv-pink wsh1">
    <h2 className="sc-section__heading">How It Works</h2>
    <ol className="wsh1__grid">
      {STEPS.map((s, i) => (
        <li key={s.name} className={`sc-reveal${i ? ` sc-reveal--delay-${Math.min(i, 3)}` : ""}`}>
          <span className="wsh1__n">{i + 1}</span>
          <h3>{s.name}</h3>
          <p>{s.desc}</p>
        </li>
      ))}
    </ol>
  </section>
);

/** 2. Timeline: a fine line joining four numbered white circles, text beneath each. */
export const HowTimeline = () => (
  <section className="sc-section wv-pink wsh2">
    <h2 className="sc-section__heading">How It Works</h2>
    <ol className="wsh2__line">
      {STEPS.map((s, i) => (
        <li key={s.name} className={`sc-reveal${i ? ` sc-reveal--delay-${Math.min(i, 3)}` : ""}`}>
          <span className="wsh2__dot">{i + 1}</span>
          <h3>{s.name}</h3>
          <p>{s.desc}</p>
        </li>
      ))}
    </ol>
  </section>
);

/** 3. Framed card: arch photo beside a white card with the homepage's black border; steps divided by fine rules. */
export const HowFramed = ({ img }: { img: string }) => (
  <section className="sc-section wv-pink wsh3">
    <div className="wsh3__wrap">
      <div className="wsh3__photo">
        <img src={img} alt="Cocktails on The Sip Cart" loading="lazy" />
      </div>
      <div className="wsh3__card sc-reveal">
        <h2 className="ws-h2">How It Works</h2>
        <ol>
          {STEPS.map((s, i) => (
            <li key={s.name}>
              <span>{i + 1}</span>
              <div>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export const HowSwitcher = ({ current }: { current: number }) => (
  <nav className="wv-switch" aria-label="How It Works options">
    <span>How it works</span>
    {[0, 1, 2, 3].map((n) => (
      <a
        key={n}
        href={n ? `/cocktail-workshops?how=${n}#how` : "/cocktail-workshops#how"}
        aria-current={n === current ? "page" : undefined}
        style={n ? undefined : { width: "auto", padding: "0 10px", borderRadius: 999 }}
      >
        {n || "Now"}
      </a>
    ))}
  </nav>
);

/** Scroll to #how after the page's own scroll-to-top on load. */
export const useScrollToHow = (dep: number) =>
  useEffect(() => {
    if (window.location.hash !== "#how") return;
    const t = window.setTimeout(() => {
      const el = document.getElementById("how");
      const navH = document.querySelector(".sc-nav")?.getBoundingClientRect().height || 80;
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH });
    }, 300);
    return () => window.clearTimeout(t);
  }, [dep]);
