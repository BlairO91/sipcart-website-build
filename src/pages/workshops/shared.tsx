import { RefObject, useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import BrandedDatePicker from "@/components/BrandedDatePicker";
import girlsNightImg from "@/assets/workshops/girls-night-margaritas.webp";
import birthdayImg from "@/assets/workshops/birthday.webp";
import bacheloretteImg from "@/assets/workshops/bachelorette.webp";
import bridalImg from "@/assets/workshops/bridal.webp";
import corporateImg from "@/assets/workshops/corporate.webp";
import seasonalImg from "@/assets/workshops/seasonal.webp";
import icon3 from "@/Icons/3.png";
import icon4 from "@/Icons/4.png";
import icon5 from "@/Icons/5.png";
import icon6 from "@/Icons/6.png";
import icon7 from "@/Icons/7.png";
import icon10 from "@/Icons/10.png";

// Shared copy, form and homepage behaviours for the three workshop page design options
// (/cocktail-workshops/1, /2, /3). Copy: Fern's "TSC: Cocktail Workshops" doc (Dec 10, 2026).

export const WORKSHOP = {
  fromPrice: 80, // per person, alcohol not included
  minGuests: 6, // CONFIRM with Fern: her doc suggests 6–8
};

export const LEAD =
  "The Sip Cart's Cocktail Workshops are designed to bring people together through a fun, interactive and elevated cocktail-making experience.";

export const ABOUT =
  "Perfect for girls' nights, birthday celebrations, bachelorette parties, bridal showers, corporate events and private gatherings, our workshops give guests the opportunity to step behind the bar and learn how to make their own cocktails in a relaxed, social setting.";

export const INCLUDES = [
  "A hands-on cocktail-making experience",
  "Three signature cocktails selected from our workshop menu",
  "Step-by-step guidance from a professional bartender",
  "All cocktail ingredients, mixers, garnishes and bar tools",
  "A customized experience tailored to your event theme",
  "A fun, interactive atmosphere with plenty of opportunities to sip, socialize and take photos",
];

export const THEMES = [
  { name: "Girls' Night In", desc: "A fun evening of cocktails, music and socializing.", img: girlsNightImg, icon: icon3 },
  { name: "Birthday Celebrations", desc: "Celebrate with a private cocktail-making experience.", img: birthdayImg, icon: icon6 },
  { name: "Bachelorette Parties", desc: "The perfect pre-wedding activity for the bride and her favourite people.", img: bacheloretteImg, icon: icon10 },
  { name: "Bridal Showers", desc: "An elevated and interactive addition to your bridal celebration.", img: bridalImg, icon: icon5 },
  { name: "Corporate Events", desc: "A creative team-building experience that brings colleagues together.", img: corporateImg, icon: icon4 },
  { name: "Seasonal & Holiday", desc: "Special themed menus inspired by the season, holidays and celebrations.", img: seasonalImg, icon: icon7 },
];

export const STEPS = [
  { name: "Choose Your Occasion", desc: "Tell us what you're celebrating and the experience you're envisioning." },
  { name: "Customize Your Menu", desc: "Select three cocktails from our workshop menu." },
  { name: "We Bring the Bar", desc: "We arrive with the ingredients, tools and everything needed to create your experience." },
  { name: "Shake, Stir & Sip", desc: "Our bartender guides guests through making their cocktails, with plenty of time to enjoy and socialize!" },
];

export const MENU_TEXT =
  "The menu can feature a variety of classics, contemporary favourites and seasonal signature creations. Menus can also be tailored to suit the theme, preferences and overall vibe of each event.";

export const ADD_ONS = ["Personalized cocktail menus", "Branded glassware", "Themed décor", "Mocktail workshops"];

export const GOOD_TO_KNOW = [
  "Alcohol is not included: you supply it, and we send you a detailed shopping list",
  `Minimum ${WORKSHOP.minGuests} guests`,
  "Additional travel fees may apply depending on location",
];

// Built from Fern's doc. CONFIRM wording with Fern.
export const FAQ = [
  { q: "Is alcohol included?", a: "Alcohol is not included. You supply the alcohol and we'll send you a detailed shopping list so you know exactly what to buy. We bring everything else: ingredients, mixers, garnishes and bar tools." },
  { q: "How many cocktails will we make?", a: "Each guest makes three signature cocktails, chosen from our curated workshop menu." },
  { q: "How many guests do you need?", a: `Workshops start at ${WORKSHOP.minGuests} guests, at $${WORKSHOP.fromPrice} per person.` },
  { q: "Can the menu match our theme?", a: "Yes. Menus can feature classics, contemporary favourites and seasonal signatures, tailored to your theme, preferences and the vibe of your event." },
  { q: "Do you travel outside Toronto?", a: "Yes, we come to you across the GTA. Additional travel fees may apply depending on location." },
  { q: "Can we add anything extra?", a: "Optional add-ons include personalized cocktail menus, branded glassware, themed décor and mocktail workshops." },
];

const OCCASIONS = ["Girls' Night In", "Birthday", "Bachelorette", "Bridal Shower", "Corporate Event", "Seasonal or Holiday", "Other"];

export const scrollToInquiry = () => {
  const el = document.getElementById("inquire");
  if (!el) return;
  const navH = document.querySelector(".sc-nav")?.getBoundingClientRect().height || 80;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH, behavior: "smooth" });
};

/** The homepage's heading fade-in, content reveal and scroll-linked photo bar. */
export const useHomepageEffects = (photoBarRef?: RefObject<HTMLElement>) => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Cocktail Workshops in Toronto | The Sip Cart";
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("sc-heading--in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0, rootMargin: "-10% 0px 0px 0px" },
    );
    document.querySelectorAll(".sc-section__heading").forEach((h) => io.observe(h));
    const ro = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("sc-reveal--in");
            ro.unobserve(e.target);
          }
        }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll(".sc-reveal").forEach((el) => ro.observe(el));
    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, []);
  useEffect(() => {
    if (!photoBarRef) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const bar = photoBarRef.current;
        if (bar) {
          const rect = bar.getBoundingClientRect();
          const viewH = window.innerHeight;
          const progress = Math.min(Math.max((viewH - rect.top) / (viewH + rect.height), 0), 1);
          const track = bar.querySelector(".sc-photo-bar__track") as HTMLElement | null;
          if (track) track.style.transform = `translate3d(-${progress * (track.scrollWidth - window.innerWidth) * 0.33}px, 0, 0)`;
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [photoBarRef]);
};

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

/** Workshop inquiry form, as the homepage's last section (cream, room for the footer logo). */
export const InquirySection = ({ className = "" }: { className?: string }) => {
  const [f, setF] = useState({ name: "", email: "", phone: "", date: "", location: "", guests: "", occasion: "", notes: "" });
  const [showErrors, setShowErrors] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [sendError, setSendError] = useState(false);
  const set = (k: keyof typeof f, v: string) => setF((p) => ({ ...p, [k]: v }));

  const guests = parseInt(f.guests, 10) || 0;
  const valid = {
    name: !!f.name.trim(),
    email: isEmail(f.email),
    phone: f.phone.replace(/\D/g, "").length >= 10,
    guests: guests > 0,
    occasion: !!f.occasion,
  };
  const err = (ok: boolean, msg: string) => (showErrors && !ok ? <p className="byb-error">{msg}</p> : null);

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
    <section id="inquire" className={`sc-section sc-quote ${className}`}>
      {sent ? (
        <>
          <h2 className="sc-section__heading sc-heading--in">Thank you, {f.name.trim().split(" ")[0]}!</h2>
          <p className="sc-section__sub">Your workshop inquiry is on its way to Fern. She'll be in touch within 24–48 hours to help create a customized experience for your group.</p>
          <a className="sc-btn sc-btn--primary" href="/">
            Back to The Sip Cart
          </a>
        </>
      ) : (
        <>
          <h2 className="sc-section__heading">Let's Make Something Worth Celebrating</h2>
          <p className="sc-section__sub">
            Interested in hosting a cocktail workshop? Tell us your preferred date, location, number of guests and occasion. We'll help create a customized experience for your group.
          </p>
          <div className="wv-form sc-reveal">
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
            <div className="wv-submit">
              <button type="button" className="sc-btn sc-btn--primary" onClick={submit} disabled={sending}>
                {sending ? "Sending…" : "Send My Inquiry"}
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

/** Floating switcher so Blair and Fern can flip between the design options on staging. */
export const OptionSwitcher = ({ current }: { current: 1 | 2 | 3 }) => (
  <nav className="wv-switch" aria-label="Design options">
    <span>Design option</span>
    {[1, 2, 3].map((n) => (
      <a key={n} href={`/cocktail-workshops/${n}`} aria-current={n === current ? "page" : undefined}>
        {n}
      </a>
    ))}
  </nav>
);
