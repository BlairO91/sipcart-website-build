import "../../styles/sip-cart.css";
import "../../styles/build-your-bar.css";
import "../../styles/workshops-options.css";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import heroImg from "@/assets/workshops/hero.webp";
import menuImg from "@/assets/workshops/menu.webp";
import howImg from "@/assets/gallery-10.webp";
import reviewBgImg from "@/assets/Photos/patrycja-jadach-qpR8meHYWKc-unsplash.webp";
import icon9 from "@/Icons/Untitled design - 2026-04-24T113823.919.png";
import quoteIcon from "@/assets/Photos/Untitled design - 2026-04-19T182505.669.webp";
import m2 from "@/assets/Photos/olivie-strauss-tZOpC47nebM-unsplash.webp";
import m3 from "@/assets/Photos/ecaterina-tanase-9Bth_LiiMoo-unsplash.webp";
import { ABOUT, ADD_ONS, FAQ, GOOD_TO_KNOW, INCLUDES, InquirySection, LEAD, MENU_TEXT, OptionSwitcher, STEPS, THEMES, WORKSHOP, scrollToInquiry, useHomepageEffects } from "./shared";

// Option 3, "Framed": leans on the homepage's signature white card with a black border and
// star icons (from the mid-page CTA and review banner), used for the hero and the price.

const Option3 = () => {
  useHomepageEffects();

  return (
    <div className="sip-cart byb wv wv3">
      <SiteHeader />

      <section className="wv3-hero" style={{ backgroundImage: `url(${heroImg})` }}>
        <div className="wv3-frame sc-fade-up">
          <img src={icon9} alt="" className="sc-mid-cta-icon sc-mid-cta-icon--top-right" />
          <img src={icon9} alt="" className="sc-mid-cta-icon sc-mid-cta-icon--bottom-right" />
          <p className="sc-hero__eyebrow">Cocktail Workshops</p>
          <h1 className="wv3-title">Shake, Stir &amp; Sip!</h1>
          <p className="wv3-lead">{LEAD}</p>
          <div className="wv3-cta">
            <button className="sc-btn sc-btn--primary" onClick={scrollToInquiry}>
              Book a Workshop
            </button>
            <p>
              Starting at <strong>${WORKSHOP.fromPrice}</strong> per person
            </p>
          </div>
        </div>
      </section>

      <section className="sc-section wv-white">
        <h2 className="sc-section__heading">About the Experience</h2>
        <p className="sc-section__sub">{ABOUT}</p>
        <div className="wv3-price sc-reveal">
          <div className="wv3-price__tag">
            <p>Starting at</p>
            <p className="wv3-price__amount">${WORKSHOP.fromPrice}</p>
            <p>per person</p>
          </div>
          <div className="wv3-price__body">
            <h3 className="wv-h3">Each guest enjoys</h3>
            <ul className="wv-ticks wv-ticks--2col">
              {INCLUDES.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <ul className="wv3-notes">
              {GOOD_TO_KNOW.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sc-section wv-cream">
        <h2 className="sc-section__heading">Workshop Themes &amp; Occasions</h2>
        <p className="sc-section__sub">Workshops can be customized for different celebrations and themes, including:</p>
        <div className="wv3-themes">
          {THEMES.map((t, i) => (
            <article className={`wv3-theme sc-reveal${i % 3 ? ` sc-reveal--delay-${i % 3}` : ""}`} key={t.name}>
              <img src={t.img} alt="" loading="lazy" />
              <div>
                <h3>{t.name}</h3>
                <p>{t.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sc-review-snippet" style={{ backgroundImage: `url(${reviewBgImg})` }}>
        <div className="sc-review-snippet__card sc-reveal">
          <img src={quoteIcon} className="sc-review-snippet__quote-icon" alt="" />
          <blockquote>It's never just about the drinks. It's about the vibe, the experience and the memories your guests take with them.</blockquote>
          <img src={quoteIcon} className="sc-review-snippet__quote-icon sc-review-snippet__quote-icon--end" alt="" />
        </div>
      </section>

      <section className="sc-section wv-white">
        <h2 className="sc-section__heading">The Cocktail Menu</h2>
        <p className="sc-section__sub">Guests will have the opportunity to choose three cocktails from our curated workshop menu.</p>
        <div className="wv3-menu">
          {[menuImg, m2, m3].map((src, i) => (
            <img key={i} src={src} alt="" loading="lazy" className={`sc-reveal${i ? ` sc-reveal--delay-${i}` : ""}`} />
          ))}
        </div>
        <p className="wv3-menu__text">{MENU_TEXT}</p>
        <h4 className="sc-addons__sub">Optional add-ons</h4>
        <div className="sc-addons__grid wv3-addons">
          {ADD_ONS.map((a) => (
            <div className="sc-addon" key={a}>
              <p className="sc-addon__name">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="sc-mid-cta-grid wv3-how">
        <div className="sc-mid-cta-grid__content" style={{ backgroundImage: `url(${reviewBgImg})` }}>
          <div className="sc-mid-cta-grid__inner sc-reveal">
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
            </div>
          </div>
        </div>
        <div className="sc-mid-cta-grid__img">
          <img src={howImg} alt="Cocktails on The Sip Cart" />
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

      <InquirySection className="wv-white" />
      <SiteFooter />
      <OptionSwitcher current={3} />
    </div>
  );
};

export default Option3;
