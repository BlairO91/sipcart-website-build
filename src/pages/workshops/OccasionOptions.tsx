import { useEffect, useState } from "react";
import { THEMES } from "./shared";

// Three design options for the "Choose Your Occasion" section, compared on staging with
// ?occ=1|2|3 (no parameter shows the current round-photo design).

const Heading = () => (
  <>
    <h2 className="sc-section__heading">Choose Your Occasion</h2>
    <p className="sc-section__sub">Every workshop is customized to your celebration and theme.</p>
  </>
);

/** 1. Arches: tall arch-topped photos, three across, serif names beneath. */
export const OccasionArches = () => (
  <section className="sc-section wso1">
    <Heading />
    <div className="wso1__grid">
      {THEMES.map((t, i) => (
        <article className={`wso1__item sc-reveal${i % 3 ? ` sc-reveal--delay-${i % 3}` : ""}`} key={t.name}>
          <div className="wso1__arch">
            <img src={t.img} alt="" loading="lazy" />
          </div>
          <h3>{t.name}</h3>
          <p>{t.desc}</p>
        </article>
      ))}
    </div>
  </section>
);

/** 2. Editorial list: large serif names on the left; the photo on the right changes with the one you point at. */
export const OccasionList = () => {
  const [on, setOn] = useState(0);
  return (
    <section className="sc-section wso2">
      <Heading />
      <div className="wso2__wrap">
        <ul className="wso2__list">
          {THEMES.map((t, i) => (
            <li key={t.name}>
              <button type="button" className={i === on ? "is-on" : ""} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} aria-pressed={i === on}>
                <span className="wso2__name">{t.name}</span>
                <span className="wso2__desc">{t.desc}</span>
                <img className="wso2__thumb" src={t.img} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
        <div className="wso2__photo">
          {THEMES.map((t, i) => (
            <img key={t.name} src={t.img} alt={t.name} loading="lazy" style={{ opacity: i === on ? 1 : 0 }} />
          ))}
        </div>
      </div>
    </section>
  );
};

/** 3. Framed: photos in white mats with a thin black inner frame, like the homepage's bordered cards. */
export const OccasionFramed = () => (
  <section className="sc-section wso3">
    <Heading />
    <div className="wso3__grid">
      {THEMES.map((t, i) => (
        <article className={`wso3__item sc-reveal${i % 3 ? ` sc-reveal--delay-${i % 3}` : ""}`} key={t.name}>
          <div className="wso3__mat">
            <img src={t.img} alt="" loading="lazy" />
          </div>
          <h3>{t.name}</h3>
          <p>{t.desc}</p>
        </article>
      ))}
    </div>
  </section>
);

export const OccasionSwitcher = ({ current }: { current: number }) => (
  <nav className="wv-switch" aria-label="Occasion section options">
    <span>Occasions</span>
    {[0, 1, 2, 3].map((n) => (
      <a
        key={n}
        href={n ? `/cocktail-workshops?occ=${n}#occasions` : "/cocktail-workshops#occasions"}
        aria-current={n === current ? "page" : undefined}
        style={n ? undefined : { width: "auto", padding: "0 10px", borderRadius: 999 }}
      >
        {n || "Now"}
      </a>
    ))}
  </nav>
);

/** Scroll to #occasions after the page's own scroll-to-top on load. */
export const useScrollToOccasions = (dep: number) =>
  useEffect(() => {
    if (window.location.hash !== "#occasions") return;
    const t = window.setTimeout(() => {
      const el = document.getElementById("occasions");
      const navH = document.querySelector(".sc-nav")?.getBoundingClientRect().height || 80;
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH });
    }, 300);
    return () => window.clearTimeout(t);
  }, [dep]);
