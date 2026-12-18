import { useEffect, useState } from "react";
import { Instagram, Mail } from "lucide-react";
import logo from "@/assets/logo.png";
import footerTitle from "@/assets/Photos/Title (1920 x 400 px) (1920 x 250 px).webp";

// Header and footer for pages other than the homepage. Same markup and classes as the
// homepage (Index.tsx), but section links go to "/#section" (Index scrolls to the hash on load).

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Packages", href: "/#packages" },
  { label: "Workshops", href: "/cocktail-workshops" },
  { label: "Testimonials", href: "/#testimonials" },
  { label: "Meet Your Bartender", href: "/#bartender" },
  { label: "FAQ", href: "/#faq" },
];

export const SiteHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <nav className={`sc-nav${scrolled ? " sc-nav--scrolled" : ""}`}>
        <div className="sc-nav__inner">
          <a href="/" aria-label="The Sip Cart home">
            <img src={logo} alt="The Sip Cart logo" className="logo-img" style={{ height: "clamp(3rem, 6vw, 5.5rem)" }} />
          </a>
          <div className="sc-nav__links">
            {LINKS.map((l) => (
              <a key={l.label} href={l.href} aria-current={typeof window !== "undefined" && window.location.pathname === l.href ? "page" : undefined}>
                {l.label}
              </a>
            ))}
          </div>
          <a className="sc-btn sc-btn--primary sc-nav__cta" href="/#quote">
            Request a Quote
          </a>
          <button className="sc-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu" aria-expanded={menuOpen}>
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`sc-mobile-menu${menuOpen ? " sc-mobile-menu--open" : ""}`}>
        <button className="sc-mobile-menu__close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
          ×
        </button>
        <div className="sc-mobile-menu__links">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
          <a className="sc-btn sc-btn--primary" href="/#quote" onClick={() => setMenuOpen(false)}>
            Request a Quote
          </a>
        </div>
        <div className="sc-mobile-menu__social">
          <a href="https://www.instagram.com/thesipcarttoronto" target="_blank" rel="noreferrer" aria-label="Instagram">
            <Instagram />
          </a>
          <a href="mailto:sipnslushto@gmail.com" aria-label="Email">
            <Mail />
          </a>
        </div>
        <img src={logo} alt="The Sip Cart" className="sc-mobile-menu__logo" />
      </div>
    </>
  );
};

export const SiteFooter = () => (
  <footer className="sc-footer">
    <div className="sc-footer__brand-overlay">
      <img src={logo} alt="The Sip Cart logo" className="logo-img-footer" style={{ height: "clamp(8rem, 20vw, 12rem)" }} />
    </div>
    <div className="sc-footer__inner">
      <div className="sc-footer__contact">
        <a href="https://www.instagram.com/thesipcarttoronto" target="_blank" rel="noreferrer" aria-label="Instagram" className="sc-footer__social">
          <Instagram />
        </a>
        <a href="mailto:sipnslushto@gmail.com" aria-label="Email us" className="sc-footer__social">
          <Mail />
        </a>
      </div>
      <div className="sc-footer__links">
        {LINKS.map((l) => (
          <a key={l.label} href={l.href}>
            {l.label}
          </a>
        ))}
        <a href="/#quote">Request a Quote</a>
      </div>
    </div>
    <img src={footerTitle} alt="The Sip Cart" className="sc-footer__big-text" />
    <div className="sc-footer__bottom">
      <p>© 2026 The Sip Cart. All rights reserved.</p>
      <p>
        <a href="/terms" style={{ textDecoration: "underline" }}>
          Terms & Conditions
        </a>
      </p>
      <p>
        Website designed by{" "}
        <a href="https://origincreative.ca" target="_blank" rel="noreferrer" style={{ textDecoration: "underline" }}>
          Origin Creative
        </a>
      </p>
    </div>
  </footer>
);
