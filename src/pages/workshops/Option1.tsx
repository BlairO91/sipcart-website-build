import { useEffect, useRef, useState } from "react";
import "../../styles/sip-cart.css";
import "../../styles/build-your-bar.css";
import "../../styles/workshops-options.css";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import heroImg from "@/assets/workshops/hero.webp";
import girlsNightImg from "@/assets/workshops/girls-night.webp";
import bacheloretteImg from "@/assets/workshops/bachelorette.webp";
import menuImg from "@/assets/workshops/menu.webp";
import reviewBgImg from "@/assets/Photos/patrycja-jadach-qpR8meHYWKc-unsplash.webp";
import howImg from "@/assets/gallery-10.webp";
import icon9 from "@/Icons/Untitled design - 2026-04-24T113823.919.png";
import g1 from "@/assets/Photos/ferals-studio-8l45X115t9E-unsplash.webp";
import g2 from "@/assets/Photos/olivie-strauss-eUrGZhIeHao-unsplash.webp";
import g3 from "@/assets/Photos/pinar-kucuk-_qf7KGWyAes-unsplash.webp";
import g4 from "@/assets/Photos/toa-heftiba-FpjYO4a-PP8-unsplash.webp";
import g5 from "@/assets/Photos/olena-bohovyk-JjGLEN7T8xI-unsplash.webp";
import g6 from "@/assets/gallery-3.webp";
import g7 from "@/assets/gallery-5.webp";
import g8 from "@/assets/gallery-7.webp";
import { ABOUT, ADD_ONS, FAQ, GOOD_TO_KNOW, INCLUDES, InquirySection, LEAD, MENU_TEXT, OptionSwitcher, STEPS, THEMES, WORKSHOP, scrollToInquiry, useHomepageEffects } from "./shared";

// Option 1, "Homepage twin": the homepage's own sections in the homepage's order
// (split hero, flip cards, quote banner, package cards, bordered mid-page card, photo bar, FAQ, form).

const heroSlides = [heroImg, girlsNightImg, bacheloretteImg, menuImg];
const gallery = [g1, g6, g2, g7, g3, g8, g4, g5, menuImg, girlsNightImg];

const Option1 = () => {
  const photoBarRef = useRef<HTMLElement>(null);
  useHomepageEffects(photoBarRef);
  const [slide, setSlide] = useState(0);
  const [flipped, setFlipped] = useState<number | null>(null);
  useEffect(() => {
    const t = window.setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 5000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <div className="sip-cart byb wv wv1">
      <SiteHeader />

      <div className="sc-hero-split wv-hero">
        <div className="sc-hero-video-wrap sc-wipe-reveal">
          {heroSlides.map((src, i) => (
            <img key={i} src={src} alt="" className="hero-video" style={{ opacity: slide === i ? 1 : 0, transition: "opacity 1.2s ease-in-out" }} />
          ))}
        </div>
        <div className="sc-hero__content">
          <div className="sc-hero__content-inner">
            <p className="sc-hero__eyebrow sc-slide-in" style={{ color: "#000", animationDelay: "0.6s" }}>
              Cocktail Workshops in Toronto &amp; GTA
            </p>
            <h1 className="sc-hero__headline">
              <span className="sc-slide-in" style={{ display: "block", color: "var(--sc-blush)", animationDelay: "0.9s" }}>
                Shake, Stir &amp; Sip
              </span>
              <span className="sc-slide-in" style={{ display: "block", animationDelay: "1.2s" }}>
                Your Own Cocktails
              </span>
            </h1>
            <p className="sc-hero__sub sc-slide-in" style={{ animationDelay: "1.5s" }}>
              {LEAD} Starting at ${WORKSHOP.fromPrice} per person.
            </p>
            <button className="sc-btn sc-btn--gold sc-slide-in" style={{ animationDelay: "1.8s" }} onClick={scrollToInquiry}>
              Book a Workshop
            </button>
          </div>
        </div>
      </div>

      <section className="sc-section sc-services">
        <h2 className="sc-section__heading">Workshop Themes &amp; Occasions</h2>
        <p className="sc-section__sub">{ABOUT}</p>
        <div className="sc-services__grid">
          {THEMES.map((t, i) => (
            <div className="sc-reveal" key={t.name}>
              <div className={`sc-services__card${flipped === i ? " sc-services__card--flipped" : ""}`} onClick={() => setFlipped(flipped === i ? null : i)}>
                <div className="sc-services__card-desc">
                  <img src={t.icon} alt="" className="sc-services__card-icon" />
                  <p>{t.desc}</p>
                </div>
                <div className="sc-services__card-front">
                  <div className="sc-services__img-wrap">
                    <img src={t.img} alt={t.name} className="event-photo" loading="lazy" />
                  </div>
                  <div className="sc-services__card-body">
                    <h5>{t.name}</h5>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sc-review-snippet" style={{ backgroundImage: `url(${reviewBgImg})` }}>
        <div className="sc-review-snippet__card sc-reveal">
          <blockquote>Step behind the bar and learn how to make your own cocktails in a relaxed, social setting.</blockquote>
        </div>
      </section>

      <section className="sc-section sc-packages">
        <h2 className="sc-section__heading">About the Experience</h2>
        <p className="sc-section__sub">Starting at ${WORKSHOP.fromPrice} per person. Every workshop is customized to your group, your theme and your favourite drinks.</p>
        <div className="sc-packages__grid">
          <div className="sc-pkg sc-reveal">
            <h3 className="sc-pkg__name">The Cocktails</h3>
            <p className="sc-pkg__best">Three, chosen from our workshop menu</p>
            <p className="wv-pkg__text">{MENU_TEXT}</p>
            <ul className="wv-pills">
              {ADD_ONS.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
          <div className="sc-pkg sc-pkg--popular sc-reveal sc-reveal--delay-1">
            <span className="sc-pkg__badge">${WORKSHOP.fromPrice} per person</span>
            <h3 className="sc-pkg__name">Each Guest Enjoys</h3>
            <p className="sc-pkg__best">Everything you need to shake, stir and sip</p>
            <ul className="sc-pkg__list">
              {INCLUDES.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <button className="sc-btn sc-btn--primary" onClick={scrollToInquiry}>
              Book a Workshop
            </button>
          </div>
          <div className="sc-pkg sc-reveal sc-reveal--delay-2">
            <h3 className="sc-pkg__name">Good to Know</h3>
            <p className="sc-pkg__best">Before you book</p>
            <ul className="sc-pkg__list">
              {GOOD_TO_KNOW.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sc-mid-cta-grid">
        <div className="sc-mid-cta-grid__img">
          <img src={howImg} alt="Cocktails on The Sip Cart" />
        </div>
        <div className="sc-mid-cta-grid__content" style={{ backgroundImage: `url(${reviewBgImg})` }}>
          <div className="sc-mid-cta-grid__inner sc-reveal">
            <img src={icon9} alt="" className="sc-mid-cta-icon sc-mid-cta-icon--top-right" />
            <img src={icon9} alt="" className="sc-mid-cta-icon sc-mid-cta-icon--bottom-right" />
            <div className="sc-mid-cta-grid__text">
              <h2>How It Works</h2>
              <ol className="wv-steps">
                {STEPS.map((s, i) => (
                  <li key={s.name}>
                    <span className="wv-steps__n">{i + 1}</span>
                    <div>
                      <h3>{s.name}</h3>
                      <p>{s.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <button className="sc-btn sc-btn--primary" onClick={scrollToInquiry}>
                Book a Workshop
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="sc-photo-bar" ref={photoBarRef}>
        <div className="sc-photo-bar__track">
          {gallery.map((src, i) => (
            <img key={i} src={src} alt="" loading="lazy" />
          ))}
        </div>
      </section>

      <section className="sc-section sc-faq">
        <h2 className="sc-section__heading">Workshop Questions</h2>
        <Accordion type="single" collapsible className="sc-faq__wrap sc-reveal">
          {[FAQ.slice(0, 3), FAQ.slice(3)].map((col, c) => (
            <div className="sc-faq__col" key={c}>
              {col.map((f, i) => (
                <AccordionItem value={`faq-${c}-${i}`} key={f.q} className="sc-faq__item">
                  <AccordionTrigger className="sc-faq__q">{f.q}</AccordionTrigger>
                  <AccordionContent className="sc-faq__a">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </div>
          ))}
        </Accordion>
      </section>

      <InquirySection />
      <SiteFooter />
      <OptionSwitcher current={1} />
    </div>
  );
};

export default Option1;
