import "../styles/sip-cart.css";
import "../styles/build-your-bar.css";
import "../styles/workshops-options.css";
import "../styles/workshops.css";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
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

const CocktailWorkshops = () => {
  useHomepageEffects();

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

      {/* About the Experience (C's list) */}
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
    </div>
  );
};

export default CocktailWorkshops;
