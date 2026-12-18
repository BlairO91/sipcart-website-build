import "../styles/sip-cart.css";
import "../styles/build-your-bar.css";
import "../styles/workshops-options.css";
import "../styles/workshops.css";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import i3 from "@/Icons/3.png";
import i5 from "@/Icons/5.png";
import i6 from "@/Icons/6.png";
import i7 from "@/Icons/7.png";
import i8 from "@/Icons/8.png";
import i10 from "@/Icons/10.png";
import menuImg from "@/assets/Photos/passionfruit-margaritas.webp";
import reviewBgImg from "@/assets/Photos/patrycja-jadach-qpR8meHYWKc-unsplash.webp";
import sparkleIcon from "@/Icons/Untitled design - 2026-04-24T113823.919.png";
import quoteIcon from "@/assets/Photos/Untitled design - 2026-04-19T182505.669.webp";
import smallImg from "@/assets/Photos/margarita-tray.webp";
import howImg from "@/assets/Photos/workshop-table-setup.webp";
import menuPhoto from "@/assets/Photos/lights-camera-cocktails.webp";
import { ADD_ONS, MENU_TEXT, InquirySection, LEAD, STEPS, THEMES, WORKSHOP, scrollToInquiry, useHomepageEffects } from "./workshops/shared";

// Combined design (Dec 11): hero from mockup A (no sparkles, no rule, black heading),
// About from mockup C's list layout, occasions from mockup B's round-photo grid,
// How It Works and the closing call to action from mockup C (light version).
// Copy: Fern's "TSC: Cocktail Workshops" doc. Photos are placeholders until Fern's arrive.

const FINE = `Alcohol is not included: you supply it and we send a detailed shopping list. Minimum ${WORKSHOP.minGuests} guests. Travel fees may apply.`;

const INCLUDE_ICONS = [i5, i3, i8, i10, i6, i7];
const INCLUDES_SHORT = [
  { t: "Hands-on", d: "A hands-on cocktail-making experience" },
  { t: "Three cocktails", d: "Three signature cocktails selected from our workshop menu" },
  { t: "A pro bartender", d: "Step-by-step guidance from a professional bartender" },
  { t: "Everything supplied", d: "All cocktail ingredients, mixers, garnishes and bar tools" },
  { t: "Your theme", d: "A customized experience tailored to your event theme" },
  { t: "Sip and socialize", d: "Plenty of opportunities to sip, socialize and take photos" },
];

/** About the Experience on its own, then What's Included as icon cards with the price band. */
const AboutSections = () => (
  <>
    <section className="sc-section wv-cream wsa-included">
      <h2 className="sc-section__heading">What's Included</h2>
      <p className="sc-section__sub">Our workshops give guests the opportunity to step behind the bar and learn how to make their own cocktails in a relaxed, social setting. Everything your group needs to shake, stir and sip.</p>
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
  </>
);

const CocktailWorkshops = () => {
  useHomepageEffects();

  return (
    <div className="sip-cart byb wv ws">
      <SiteHeader />

      {/* Hero (A) */}
      <section className="ws-hero">
        <div className="ws-hero__text">
          <h1 className="ws-hero__title">
            <span className="ws-hero__title-pink">Shake, Stir &amp; Sip!</span>
            <span>Cocktail Workshops</span>
          </h1>
          <p className="ws-hero__lead">{LEAD}</p>
          <div className="ws-hero__cta">
            <button type="button" className="sc-btn sc-btn--primary" onClick={scrollToInquiry}>
              Book a Workshop
            </button>
          </div>
        </div>
        <div className="ws-hero__photos">
          <img src={menuImg} alt="Two passionfruit margaritas with spiced rims and gold picks" className="ws-hero__big" />
          <img src={smallImg} alt="Passionfruit and dragonfruit margaritas on a tray" className="ws-hero__small" />
        </div>
      </section>

      {/* Testimonial, as on the homepage */}
      <section className="sc-review-snippet" style={{ backgroundImage: `url(${reviewBgImg})` }}>
        <div className="sc-review-snippet__card sc-reveal">
          <img src={quoteIcon} className="sc-review-snippet__quote-icon" alt="" />
          <blockquote>We loved having the Sip Cart at our event. From the minute we started to plan our event they were professional, thoughtful and creative! The services was exceptional and they helped to create a unique and engaging atmosphere for all of our guests. We would highly recommend them for any event you are hosting! They truly provided an elevated experience.</blockquote>
          <img src={quoteIcon} className="sc-review-snippet__quote-icon sc-review-snippet__quote-icon--end" alt="" />
          <p className="sc-review-snippet__name">— Jennie K.</p>
        </div>
      </section>

      <AboutSections />

      {/* Choose your occasion (B, with rectangular photos) */}
      <section className="sc-section wv-white" id="occasions">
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
      <section className="sc-section wv-cream">
        <div className="ws-how ws-menu">
          <div>
            <h2 className="ws-h2">The Cocktail Menu</h2>
            <p className="ws-menu__text">{MENU_TEXT}</p>
          </div>
          <img src={menuPhoto} alt="Signature margaritas and mojitos beside a custom cocktail menu sign and champagne on ice" loading="lazy" />
        </div>
      </section>

      {/* Optional add-ons */}
      <section className="sc-section wv-white ws-addons">
        <h2 className="sc-section__heading">Optional Add-Ons</h2>
        <p className="sc-section__sub">Make your workshop even more memorable.</p>
        <div className="sc-addons__grid">
          {ADD_ONS.map((a) => (
            <div className="sc-addon sc-reveal" key={a}>
              <p className="sc-addon__name">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works: homepage mid-page card layout, ruled steps from option 3 */}
      <section className="sc-mid-cta-grid ws-how2" id="how">
        <div className="sc-mid-cta-grid__img">
          <img src={howImg} alt="A cocktail workshop table set with menus, shakers, garnishes and pink gin" loading="lazy" />
        </div>
        <div className="sc-mid-cta-grid__content" style={{ backgroundImage: `url(${reviewBgImg})` }}>
          <div className="sc-mid-cta-grid__inner sc-reveal">
            <img src={sparkleIcon} alt="" className="sc-mid-cta-icon sc-mid-cta-icon--top-right" />
            <img src={sparkleIcon} alt="" className="sc-mid-cta-icon sc-mid-cta-icon--bottom-right" />
            <div className="sc-mid-cta-grid__text">
              <h2>How It Works</h2>
              <ol className="ws-how2__steps">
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
              <button type="button" className="sc-btn sc-btn--primary" onClick={scrollToInquiry}>
                Book a Workshop
              </button>
            </div>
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
