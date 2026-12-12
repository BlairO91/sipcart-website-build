import { useRef } from "react";
import "../../styles/sip-cart.css";
import "../../styles/build-your-bar.css";
import "../../styles/workshops-options.css";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import heroImg from "@/assets/workshops/bridal.webp";
import aboutImg from "@/assets/workshops/girls-night.webp";
import menuImg from "@/assets/workshops/menu.webp";
import icon8 from "@/Icons/8.png";
import icon9 from "@/Icons/Untitled design - 2026-04-24T113823.919.png";
import g1 from "@/assets/Photos/ferals-studio-8l45X115t9E-unsplash.webp";
import g2 from "@/assets/Photos/olivie-strauss-eUrGZhIeHao-unsplash.webp";
import g3 from "@/assets/Photos/pinar-kucuk-_qf7KGWyAes-unsplash.webp";
import g4 from "@/assets/Photos/toa-heftiba-FpjYO4a-PP8-unsplash.webp";
import g5 from "@/assets/gallery-3.webp";
import g6 from "@/assets/gallery-5.webp";
import g7 from "@/assets/gallery-7.webp";
import g8 from "@/assets/gallery-10.webp";
import { ABOUT, ADD_ONS, GOOD_TO_KNOW, INCLUDES, InquirySection, LEAD, MENU_TEXT, OptionSwitcher, STEPS, THEMES, WORKSHOP, scrollToInquiry, useHomepageEffects } from "./shared";

// Option 2, "Story rows": built from the homepage's Meet Your Bartender layout. Hero with the
// photo on the right, then alternating photo-and-text rows with the homepage's icon headings.

const gallery = [g1, g5, g2, g6, g3, g7, g4, g8, menuImg, aboutImg];

const Option2 = () => {
  const photoBarRef = useRef<HTMLElement>(null);
  useHomepageEffects(photoBarRef);

  return (
    <div className="sip-cart byb wv wv2">
      <SiteHeader />

      <div className="sc-hero-split wv-hero wv-hero--reverse">
        <div className="sc-hero__content">
          <div className="sc-hero__content-inner">
            <p className="sc-hero__eyebrow sc-slide-in" style={{ color: "#000", animationDelay: "0.6s" }}>
              Cocktail Workshops
            </p>
            <h1 className="sc-hero__headline wv2-title">
              <span className="sc-slide-in" style={{ display: "block", animationDelay: "0.9s" }}>
                Shake, Stir
              </span>
              <span className="sc-slide-in" style={{ display: "block", color: "var(--sc-blush)", animationDelay: "1.2s" }}>
                &amp; Sip!
              </span>
            </h1>
            <p className="sc-hero__sub sc-slide-in" style={{ animationDelay: "1.5s" }}>
              {LEAD}
            </p>
            <div className="wv2-hero__cta sc-slide-in" style={{ animationDelay: "1.8s" }}>
              <button className="sc-btn sc-btn--primary" onClick={scrollToInquiry}>
                Book a Workshop
              </button>
              <p>
                Starting at <strong>${WORKSHOP.fromPrice}</strong> per person
              </p>
            </div>
          </div>
        </div>
        <div className="sc-hero-video-wrap sc-wipe-reveal">
          <img src={heroImg} alt="Guests celebrating a bridal shower" className="hero-video" />
        </div>
      </div>

      <div className="wv2-band" aria-label="Occasions">
        {THEMES.map((t) => (
          <span key={t.name}>{t.name}</span>
        ))}
      </div>

      <section className="sc-section sc-about">
        <div className="sc-about__grid">
          <div className="sc-about__photo">
            <img src={aboutImg} alt="Friends making cocktails together" />
          </div>
          <div className="sc-about__content">
            <div className="sc-about__heading-row sc-reveal">
              <img src={icon8} alt="" className="sc-about__icon" />
              <h2 className="sc-about__heading">About the Experience</h2>
            </div>
            <p>{ABOUT}</p>
            <h3 className="wv-h3">Each guest enjoys</h3>
            <ul className="wv-ticks">
              {INCLUDES.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sc-section wv-cream">
        <div className="sc-about__grid wv2-row--flip">
          <div className="sc-about__photo">
            <img src={menuImg} alt="Two passionfruit cocktails with sugared rims" />
          </div>
          <div className="sc-about__content">
            <div className="sc-about__heading-row sc-reveal">
              <img src={icon9} alt="" className="sc-about__icon" />
              <h2 className="sc-about__heading">The Cocktail Menu</h2>
            </div>
            <p>Guests will have the opportunity to choose three cocktails from our curated workshop menu.</p>
            <p>{MENU_TEXT}</p>
            <h3 className="wv-h3">Optional add-ons</h3>
            <ul className="wv-pills wv-pills--left">
              {ADD_ONS.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sc-section wv-white">
        <h2 className="sc-section__heading">Workshop Themes &amp; Occasions</h2>
        <p className="sc-section__sub">Workshops can be customized for different celebrations and themes, including:</p>
        <div className="wv2-themes">
          {THEMES.map((t, i) => (
            <article className={`wv2-theme sc-reveal${i % 3 ? ` sc-reveal--delay-${i % 3}` : ""}`} key={t.name}>
              <img src={t.img} alt="" loading="lazy" />
              <h3>{t.name}</h3>
              <p>{t.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sc-section wv-pink">
        <h2 className="sc-section__heading">How It Works</h2>
        <ol className="wv2-steps">
          {STEPS.map((s, i) => (
            <li key={s.name} className={`sc-reveal${i ? ` sc-reveal--delay-${Math.min(i, 3)}` : ""}`}>
              <span className="wv2-steps__n">{i + 1}</span>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
        <ul className="wv2-notes">
          {GOOD_TO_KNOW.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
      </section>

      <section className="sc-photo-bar" ref={photoBarRef}>
        <div className="sc-photo-bar__track">
          {gallery.map((src, i) => (
            <img key={i} src={src} alt="" loading="lazy" />
          ))}
        </div>
      </section>

      <InquirySection />
      <SiteFooter />
      <OptionSwitcher current={2} />
    </div>
  );
};

export default Option2;
