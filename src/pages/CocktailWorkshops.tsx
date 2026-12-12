import { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import "../styles/sip-cart.css";
import "../styles/build-your-bar.css";
import "../styles/workshops.css";
import BrandedDatePicker from "@/components/BrandedDatePicker";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import heroImg from "@/assets/workshops/hero.webp";
import girlsNightImg from "@/assets/workshops/girls-night.webp";
import birthdayImg from "@/assets/workshops/birthday.webp";
import bacheloretteImg from "@/assets/workshops/bachelorette.webp";
import bridalImg from "@/assets/workshops/bridal.webp";
import corporateImg from "@/assets/workshops/corporate.webp";
import seasonalImg from "@/assets/workshops/seasonal.webp";
import menuImg from "@/assets/workshops/menu.webp";
import howImg from "@/assets/gallery-10.webp";

// Copy: Fern's "TSC: Cocktail Workshops" doc (Dec 10, 2026).
// Design: direction C ("after dark" hero, light sections) from the Dec 11 design canvas,
// following the live homepage's conventions (centred uppercase black headings, sc-section spacing).
// Photos are placeholders from the existing site until Fern's workshop photos are added.
export const WORKSHOP = {
  fromPrice: 80, // per person, alcohol not included
  minGuests: 6, // CONFIRM with Fern: her doc suggests 6–8
};

const INCLUDES = [
  "A hands-on cocktail-making experience",
  "Three signature cocktails selected from our workshop menu",
  "Step-by-step guidance from a professional bartender",
  "All cocktail ingredients, mixers, garnishes and bar tools",
  "A customized experience tailored to your event theme",
  "A fun, interactive atmosphere with plenty of opportunities to sip, socialize and take photos",
];

const THEMES = [
  { name: "Girls' Night In", desc: "A fun evening of cocktails, music and socializing.", img: girlsNightImg },
  { name: "Birthday Celebrations", desc: "Celebrate with a private cocktail-making experience.", img: birthdayImg },
  { name: "Bachelorette Parties", desc: "The perfect pre-wedding activity for the bride and her favourite people.", img: bacheloretteImg },
  { name: "Bridal Showers", desc: "An elevated and interactive addition to your bridal celebration.", img: bridalImg },
  { name: "Corporate Events", desc: "A creative team-building experience that brings colleagues together.", img: corporateImg },
  { name: "Seasonal & Holiday", desc: "Special themed menus inspired by the season, holidays and celebrations.", img: seasonalImg },
];

const STEPS = [
  { name: "Choose Your Occasion", desc: "Tell us what you're celebrating and the experience you're envisioning." },
  { name: "Customize Your Menu", desc: "Select three cocktails from our workshop menu." },
  { name: "We Bring the Bar", desc: "We arrive with the ingredients, tools and everything needed to create your experience." },
  { name: "Shake, Stir & Sip", desc: "Our bartender guides guests through making their cocktails, with plenty of time to enjoy and socialize!" },
];

const ADD_ONS = ["Personalized cocktail menus", "Branded glassware", "Themed décor", "Mocktail workshops"];
const OCCASIONS = ["Girls' Night In", "Birthday", "Bachelorette", "Bridal Shower", "Corporate Event", "Seasonal or Holiday", "Other"];

const Sparkle = ({ size = 16, color = "#F5C96B" }: { size?: number; color?: string }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 40 40" style={{ flex: "none" }}>
    <path d="M20 0 C21 13 27 19 40 20 C27 21 21 27 20 40 C19 27 13 21 0 20 C13 19 19 13 20 0Z" fill={color} />
  </svg>
);

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

const CocktailWorkshops = () => {
  const [f, setF] = useState({ name: "", email: "", phone: "", date: "", location: "", guests: "", occasion: "", notes: "" });
  const [showErrors, setShowErrors] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState(false);
  const set = (k: keyof typeof f, v: string) => setF((p) => ({ ...p, [k]: v }));

  useEffect(() => {
    document.title = "Cocktail Workshops in Toronto | The Sip Cart";
  }, []);

  const guests = parseInt(f.guests, 10) || 0;
  const valid = {
    name: !!f.name.trim(),
    email: isEmail(f.email),
    phone: f.phone.replace(/\D/g, "").length >= 10,
    guests: guests > 0,
    occasion: !!f.occasion,
  };
  const err = (ok: boolean, msg: string) => (showErrors && !ok ? <p className="byb-error">{msg}</p> : null);

  const scrollToInquiry = () => {
    const el = document.getElementById("inquire");
    if (!el) return;
    const navH = document.querySelector(".sc-nav")?.getBoundingClientRect().height || 80;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH, behavior: "smooth" });
  };

  const submit = async () => {
    if (!Object.values(valid).every(Boolean)) {
      setShowErrors(true);
      return;
    }
    if (sending) return;
    setSending(true);
    setSendError(false);
    const fields = {
      name: f.name.trim(),
      email: f.email.trim(),
      phone: f.phone.trim(),
      eventDate: f.date,
      location: f.location.trim(),
      guests: String(guests),
      occasion: f.occasion,
      notes: f.notes.trim() || "None",
    };
    // Same pattern as the other forms: Netlify Forms keeps a copy, EmailJS notifies Fern.
    const toNetlify = fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ "form-name": "workshop-inquiry", "bot-field": "", ...fields }).toString(),
    }).then((r) => {
      if (!r.ok) throw new Error(`Netlify form responded ${r.status}`);
    });
    const toEmail = emailjs.send(
      "service_6g62zty",
      "template_cd13zac",
      {
        name: fields.name,
        email: fields.email,
        phone: fields.phone,
        eventDate: fields.eventDate || "Not set",
        eventType: `Cocktail Workshop: ${fields.occasion}`,
        guests: fields.guests,
        budget: `Workshop from $${WORKSHOP.fromPrice}/person (alcohol not included)`,
        notes: `COCKTAIL WORKSHOP INQUIRY\nLocation: ${fields.location || "Not given"}\n\nNotes: ${fields.notes}`,
      },
      "Emied8aa-JrZ-uZxp",
    );
    const results = await Promise.allSettled([toNetlify, toEmail]);
    setSending(false);
    if (results.some((r) => r.status === "fulfilled")) setSent(true);
    else {
      results.forEach((r) => r.status === "rejected" && console.error("Workshop inquiry failed:", r.reason));
      setSendError(true);
    }
  };

  return (
    <div className="sip-cart byb ws">
      <SiteHeader />

      {/* Hero: full-bleed photo, light type */}
      <section className="ws-hero">
        <img src={heroImg} alt="Friends celebrating with drinks" className="ws-hero__img" />
        <div className="ws-hero__shade" aria-hidden="true" />
        <div className="ws-hero__inner">
          <p className="ws-hero__eyebrow">
            <Sparkle size={16} color="#FFE2A1" />
            Cocktail Workshops
          </p>
          <h1 className="ws-hero__title">
            Shake, stir
            <br />
            and sip!
          </h1>
          <div className="ws-hero__row">
            <p className="ws-hero__lead">
              The Sip Cart's Cocktail Workshops are designed to bring people together through a fun, interactive and elevated cocktail-making experience.
            </p>
            <div className="ws-hero__cta">
              <p className="ws-hero__price">
                Starting at <strong>${WORKSHOP.fromPrice}</strong> per person
              </p>
              <button type="button" className="sc-btn sc-btn--primary" onClick={scrollToInquiry}>
                Book a Workshop
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About + what's included */}
      <section className="sc-section">
        <h2 className="sc-section__heading sc-heading--in">About the Experience</h2>
        <p className="sc-section__sub">
          Perfect for girls' nights, birthday celebrations, bachelorette parties, bridal showers, corporate events and private gatherings, our workshops give guests the opportunity to
          step behind the bar and learn how to make their own cocktails in a relaxed, social setting.
        </p>
        <div className="ws-card ws-includes">
          <div className="ws-includes__price">
            <p className="ws-includes__from">Starting at</p>
            <p className="ws-includes__amount">${WORKSHOP.fromPrice}</p>
            <p className="ws-includes__per">per person</p>
          </div>
          <div className="ws-includes__body">
            <h3 className="ws-h3">Each guest enjoys</h3>
            <ul className="ws-list">
              {INCLUDES.map((i) => (
                <li key={i}>
                  <Sparkle size={14} />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <p className="ws-fine">
              <strong>Alcohol is not included.</strong> Workshops are dry-hire: you supply the alcohol and we'll send you a detailed shopping list. Minimum {WORKSHOP.minGuests} guests.
              Additional travel fees may apply depending on location.
            </p>
          </div>
        </div>
      </section>

      {/* Themes */}
      <section className="sc-section ws-white">
        <h2 className="sc-section__heading sc-heading--in">Workshop Themes &amp; Occasions</h2>
        <p className="sc-section__sub">Workshops can be customized for different celebrations and themes, including:</p>
        <div className="ws-themes">
          {THEMES.map((t) => (
            <article className="ws-theme" key={t.name}>
              <img src={t.img} alt="" loading="lazy" />
              <div className="ws-theme__shade" aria-hidden="true" />
              <div className="ws-theme__text">
                <h3>{t.name}</h3>
                <p>{t.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Menu */}
      <section className="sc-section">
        <h2 className="sc-section__heading sc-heading--in">The Cocktail Menu</h2>
        <p className="sc-section__sub">Guests will have the opportunity to choose three cocktails from our curated workshop menu.</p>
        <div className="ws-split">
          <img src={menuImg} alt="Two passionfruit cocktails with sugared rims" className="ws-split__img" loading="lazy" />
          <div className="ws-split__body">
            <p>
              The menu can feature a variety of classics, contemporary favourites and seasonal signature creations. Menus can also be tailored to suit the theme, preferences and overall
              vibe of each event.
            </p>
            <h3 className="ws-h3">Optional add-ons</h3>
            <ul className="ws-tags">
              {ADD_ONS.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="sc-section ws-pink">
        <h2 className="sc-section__heading sc-heading--in">How It Works</h2>
        <div className="ws-split ws-split--how">
          <img src={howImg} alt="Cocktails on The Sip Cart" className="ws-split__img" loading="lazy" />
          <ol className="ws-steps">
            {STEPS.map((s, i) => (
              <li key={s.name}>
                <span className="ws-steps__n">{i + 1}</span>
                <div>
                  <h3>{s.name}</h3>
                  <p>{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Inquiry */}
      <section className="sc-section ws-white" id="inquire">
        {sent ? (
          <div className="ws-card ws-form ws-sent">
            <Sparkle size={32} />
            <h2 className="sc-section__heading sc-heading--in">Thank you, {f.name.trim().split(" ")[0]}!</h2>
            <p className="sc-section__sub">
              Your workshop inquiry is on its way to Fern. She'll be in touch within 24–48 hours to help create a customized experience for your group.
            </p>
            <a className="sc-btn sc-btn--primary" href="/">
              Back to The Sip Cart
            </a>
          </div>
        ) : (
          <>
            <h2 className="sc-section__heading sc-heading--in">Let's Make Something Worth Celebrating</h2>
            <p className="sc-section__sub">
              Interested in hosting a cocktail workshop? Tell us your preferred date, location, number of guests and occasion. We'll help create a customized experience for your group.
            </p>
            <div className="ws-card ws-form">
              <fieldset className="byb-field">
                <legend>What's the occasion?</legend>
                <div className="byb-chips">
                  {OCCASIONS.map((o) => (
                    <button type="button" key={o} className={`byb-chip${f.occasion === o ? " is-on" : ""}`} aria-pressed={f.occasion === o} onClick={() => set("occasion", o)}>
                      {o}
                    </button>
                  ))}
                </div>
                {err(valid.occasion, "Choose an occasion.")}
              </fieldset>
              <div className="byb-grid2">
                <div className="byb-field">
                  <span className="byb-label" id="ws-date-label">
                    Preferred date
                  </span>
                  <BrandedDatePicker value={f.date} onChange={(v) => set("date", v)} labelledBy="ws-date-label" />
                </div>
                <label className="byb-field">
                  <span>Number of guests</span>
                  <input type="number" inputMode="numeric" min={1} placeholder={`${WORKSHOP.minGuests} or more`} value={f.guests} onChange={(e) => set("guests", e.target.value)} />
                  {err(valid.guests, "Enter your number of guests.")}
                </label>
                <label className="byb-field">
                  <span>Location</span>
                  <input type="text" placeholder="City, venue or home" value={f.location} onChange={(e) => set("location", e.target.value)} />
                </label>
                <label className="byb-field">
                  <span>Full name</span>
                  <input type="text" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} />
                  {err(valid.name, "Enter your name.")}
                </label>
                <label className="byb-field">
                  <span>Email</span>
                  <input type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} />
                  {err(valid.email, "Enter a valid email.")}
                </label>
                <label className="byb-field">
                  <span>Phone</span>
                  <input type="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} />
                  {err(valid.phone, "Enter a phone number.")}
                </label>
              </div>
              <label className="byb-field">
                <span>Anything else we should know?</span>
                <textarea rows={4} placeholder="Theme, favourite drinks, add-ons you're interested in…" value={f.notes} onChange={(e) => set("notes", e.target.value)} />
              </label>
              {sendError && (
                <p className="byb-error">
                  That didn't send. Please try again, or email <a href="mailto:sipnslushto@gmail.com">sipnslushto@gmail.com</a>.
                </p>
              )}
              <div className="ws-submit">
                <button type="button" className="sc-btn sc-btn--primary" onClick={submit} disabled={sending}>
                  {sending ? "Sending…" : "Send My Inquiry"}
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      <SiteFooter />
    </div>
  );
};

export default CocktailWorkshops;
