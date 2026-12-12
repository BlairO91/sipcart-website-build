import "../styles/sip-cart.css";
import "../styles/build-your-bar.css";
import "../styles/workshops-options.css";
import "../styles/workshops.css";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import aboutPhoto from "@/assets/workshops/bachelorette.webp";
import i3 from "@/Icons/3.png";
import i5 from "@/Icons/5.png";
import i6 from "@/Icons/6.png";
import i7 from "@/Icons/7.png";
import i8 from "@/Icons/8.png";
import i10 from "@/Icons/10.png";
import menuImg from "@/assets/workshops/menu.webp";
import smallImg from "@/assets/gallery-3.webp";
import howImg from "@/assets/gallery-10.webp";
import menuPhoto from "@/assets/Photos/olivie-strauss-tZOpC47nebM-unsplash.webp";
import { ABOUT, ADD_ONS, INCLUDES, MENU_TEXT, InquirySection, LEAD, STEPS, THEMES, WORKSHOP, scrollToInquiry, useHomepageEffects } from "./workshops/shared";

// Combined design (Dec 11): hero from mockup A (no sparkles, no rule, black heading),
// About from mockup C's list layout, occasions from mockup B's round-photo grid,
// How It Works and the closing call to action from mockup C (light version).
// Copy: Fern's "TSC: Cocktail Workshops" doc. Photos are placeholders until Fern's arrive.

const Sparkle = ({ size = 18 }: { size?: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 40 40" style={{ flex: "none" }}>
    <path d="M20 0 C21 13 27 19 40 20 C27 21 21 27 20 40 C19 27 13 21 0 20 C13 19 19 13 20 0Z" fill="#F5C96B" />
  </svg>
);

const FINE = `Alcohol is not included: you supply it and we send a detailed shopping list. Minimum ${WORKSHOP.minGuests} guests. Travel fees may apply.`;

// ── About the Experience: three design options to compare on staging (?about=1|2|3) ──

/** 1: centred homepage heading, then one white card with a pink price panel beside the list. */
const AboutPriceCard = () => (
  <section className="sc-section wv-white">
    <h2 className="sc-section__heading">About the Experience</h2>
    <p className="sc-section__sub">{ABOUT}</p>
    <div className="wsa1 sc-reveal">
      <div className="wsa1__price">
        <p>Starting at</p>
        <p className="wsa1__amount">${WORKSHOP.fromPrice}</p>
        <p>per person</p>
        <button type="button" className="sc-btn sc-btn--primary" onClick={scrollToInquiry}>
          Book a Workshop
        </button>
      </div>
      <div className="wsa1__body">
        <h3 className="wv-h3">Each guest enjoys</h3>
        <ul className="wsa1__list">
          {INCLUDES.map((i) => (
            <li key={i}>
              <Sparkle size={14} />
              <span>{i}</span>
            </li>
          ))}
        </ul>
        <p className="ws-fine">{FINE}</p>
      </div>
    </div>
  </section>
);

/** 2: Meet Your Bartender layout: photo on the left, heading, paragraph and list on the right. */
const AboutPhoto = () => (
  <section className="sc-section wv-white">
    <div className="wsa2">
      <img src={aboutPhoto} alt="Friends celebrating with cocktails" loading="lazy" />
      <div>
        <h2 className="ws-h2">About the Experience</h2>
        <p className="ws-about__text">{ABOUT}</p>
        <h3 className="wv-h3">Each guest enjoys</h3>
        <ul className="wsa2__list">
          {INCLUDES.map((i) => (
            <li key={i}>
              <Sparkle size={14} />
              <span>{i}</span>
            </li>
          ))}
        </ul>
        <div className="ws-hero__cta wsa2__cta">
          <button type="button" className="sc-btn sc-btn--primary" onClick={scrollToInquiry}>
            Book a Workshop
          </button>
          <p>
            From <strong>${WORKSHOP.fromPrice}</strong> per person
          </p>
        </div>
        <p className="ws-fine">{FINE}</p>
      </div>
    </div>
  </section>
);

// hands cheersing, two glasses, cocktail, bottle, balloons, party popper
const INCLUDE_ICONS = [i5, i3, i8, i10, i6, i7];
const INCLUDES_SHORT = [
  { t: "Hands-on", d: "A hands-on cocktail-making experience" },
  { t: "Three cocktails", d: "Three signature cocktails selected from our workshop menu" },
  { t: "A pro bartender", d: "Step-by-step guidance from a professional bartender" },
  { t: "Everything supplied", d: "All cocktail ingredients, mixers, garnishes and bar tools" },
  { t: "Your theme", d: "A customized experience tailored to your event theme" },
  { t: "Sip and socialize", d: "Plenty of opportunities to sip, socialize and take photos" },
];

/** 3: centred heading, then the six inclusions as icon cards, with a price band beneath. */
const AboutIcons = () => (
  <section className="sc-section wv-white">
    <h2 className="sc-section__heading">About the Experience</h2>
    <p className="sc-section__sub">{ABOUT}</p>
    <div className="wsa3">
      {INCLUDES_SHORT.map((x, i) => (
        <div className={`wsa3__card sc-reveal${i % 3 ? ` sc-reveal--delay-${i % 3}` : ""}`} key={x.t}>
          <img src={INCLUDE_ICONS[i]} alt="" />
          <h3>{x.t}</h3>
          <p>{x.d}</p>
        </div>
      ))}
    </div>
    <div className="wsa3__band">
      <p>
        Starting at <strong>${WORKSHOP.fromPrice}</strong> per person
      </p>
      <button type="button" className="sc-btn sc-btn--primary" onClick={scrollToInquiry}>
        Book a Workshop
      </button>
    </div>
    <p className="ws-fine wsa3__fine">{FINE}</p>
  </section>
);

/** 4: like 3, but one column of horizontal cards with the icon on the left. */
const AboutIconRows = () => (
  <section className="sc-section wv-white">
    <h2 className="sc-section__heading">About the Experience</h2>
    <p className="sc-section__sub">{ABOUT}</p>
    <div className="wsa4">
      {INCLUDES_SHORT.map((x, i) => (
        <div className="wsa4__card sc-reveal" key={x.t}>
          <img src={INCLUDE_ICONS[i]} alt="" />
          <div>
            <h3>{x.t}</h3>
            <p>{x.d}</p>
          </div>
        </div>
      ))}
      <div className="wsa3__band">
        <p>
          Starting at <strong>${WORKSHOP.fromPrice}</strong> per person
        </p>
        <button type="button" className="sc-btn sc-btn--primary" onClick={scrollToInquiry}>
          Book a Workshop
        </button>
      </div>
      <p className="ws-fine wsa3__fine">{FINE}</p>
    </div>
  </section>
);

/** 5: the current two-column layout (heading and paragraph left) with option 4's icon cards on the right. */
const AboutTwoColIcons = () => (
  <section className="sc-section wv-white">
    <div className="ws-about">
      <div>
        <h2 className="ws-h2">About the Experience</h2>
        <p className="ws-about__text">{ABOUT}</p>
      </div>
      <div className="wsa4 wsa5">
        {INCLUDES_SHORT.map((x, i) => (
          <div className="wsa4__card sc-reveal" key={x.t}>
            <img src={INCLUDE_ICONS[i]} alt="" />
            <div>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </div>
          </div>
        ))}
        <p className="ws-fine">
          Starting at ${WORKSHOP.fromPrice} per person. {FINE}
        </p>
      </div>
    </div>
  </section>
);

const AboutSwitcher = ({ current }: { current: number }) => (
  <nav className="wv-switch" aria-label="About section options">
    <span>About section</span>
    {[0, 1, 2, 3, 4, 5].map((n) => (
      <a key={n} href={n ? `/cocktail-workshops?about=${n}#about` : "/cocktail-workshops#about"} aria-current={n === current ? "page" : undefined} style={n ? undefined : { width: "auto", padding: "0 10px", borderRadius: 999 }}>
        {n || "Now"}
      </a>
    ))}
  </nav>
);

const CocktailWorkshops = () => {
  useHomepageEffects();
  const about = Number(new URLSearchParams(useLocation().search).get("about")) || 0;
  useEffect(() => {
    if (window.location.hash !== "#about") return;
    const t = window.setTimeout(() => {
      const el = document.getElementById("about");
      const navH = document.querySelector(".sc-nav")?.getBoundingClientRect().height || 80;
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH });
    }, 300);
    return () => window.clearTimeout(t);
  }, [about]);

  return (
    <div className="sip-cart byb wv ws">
      <SiteHeader />

      {/* Hero (A) */}
      <section className="ws-hero">
        <div className="ws-hero__text">
          <h1 className="ws-hero__title">Cocktail Workshops</h1>
          <p className="ws-hero__tag">Shake, stir and sip!</p>
          <p className="ws-hero__lead">{LEAD}</p>
          <div className="ws-hero__cta">
            <button type="button" className="sc-btn sc-btn--primary" onClick={scrollToInquiry}>
              Book a Workshop
            </button>
            <p>
              From <strong>${WORKSHOP.fromPrice}</strong> per person
            </p>
          </div>
        </div>
        <div className="ws-hero__photos">
          <img src={menuImg} alt="Passionfruit cocktails with sugared rims" className="ws-hero__big" />
          <img src={smallImg} alt="A cocktail being garnished" className="ws-hero__small" />
        </div>
      </section>

      <div id="about">
      {/* About the Experience: current design is C's list */}
      {about === 1 ? <AboutPriceCard /> : about === 2 ? <AboutPhoto /> : about === 3 ? <AboutIcons /> : about === 4 ? <AboutIconRows /> : about === 5 ? <AboutTwoColIcons /> : (
        <section className="sc-section wv-white">
        <div className="ws-about">
          <div>
            <h2 className="ws-h2">About the Experience</h2>
            <p className="ws-about__text">{ABOUT}</p>
          </div>
          <div>
            <ul className="ws-checklist">
              {INCLUDES.map((i) => (
                <li key={i}>
                  <span>{i}</span>
                  <Sparkle />
                </li>
              ))}
            </ul>
            <p className="ws-fine">
              Starting at ${WORKSHOP.fromPrice} per person. Alcohol is not included: you supply it and we send a detailed shopping list. Minimum {WORKSHOP.minGuests} guests.
              Travel fees may apply.
            </p>
          </div>
        </div>
      </section>
      )}
      </div>

      {/* Choose your occasion (B) */}
      <section className="sc-section">
        <h2 className="sc-section__heading">Choose Your Occasion</h2>
        <p className="sc-section__sub">Every workshop is customized to your celebration and theme.</p>
        <div className="ws-occasions">
          {THEMES.map((t) => (
            <div className="ws-occasion sc-reveal" key={t.name}>
              <img src={t.img} alt="" loading="lazy" />
              <div>
                <h3>{t.name}</h3>
                <p>{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The Cocktail Menu */}
      <section className="sc-section wv-white">
        <div className="ws-how ws-menu">
          <div>
            <h2 className="ws-h2">The Cocktail Menu</h2>
            <p className="ws-menu__text">Guests will have the opportunity to choose three cocktails from our curated workshop menu.</p>
            <p className="ws-menu__text">{MENU_TEXT}</p>
            <h3 className="wv-h3">Optional add-ons</h3>
            <ul className="wv-pills wv-pills--left">
              {ADD_ONS.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <img src={menuPhoto} alt="A cocktail garnished with lime and edible flowers" loading="lazy" />
        </div>
      </section>

      {/* How it works (C) */}
      <section className="sc-section wv-pink">
        <div className="ws-how">
          <img src={howImg} alt="Cocktails on The Sip Cart" loading="lazy" />
          <div>
            <h2 className="ws-h2">How It Works</h2>
            <ol className="ws-how__steps">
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

      {/* Call to action + form (C) */}
      <InquirySection className="ws-cta" />
      <SiteFooter />
      <AboutSwitcher current={about} />
    </div>
  );
};

export default CocktailWorkshops;
