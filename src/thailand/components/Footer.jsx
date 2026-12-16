import Link from "next/link";
import { CONTACT, SITE_URL, href } from "../config";
import LanguageSwitch from "./LanguageSwitch";
import Logo from "./Logo";

export default function Footer({ locale, t }) {
  const { nav, footer, contactPage } = t;
  const translateUrl = `https://translate.google.com/translate?sl=en&u=${encodeURIComponent(SITE_URL + href("en"))}`;

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div>
            <Logo inverse />
            <p className="footer__line">{footer.line}</p>
          </div>
          <nav aria-label={footer.explore}>
            <h2>{footer.explore}</h2>
            <Link href={href(locale, "/services")}>{nav.services}</Link>
            <Link href={href(locale, "#programmes")}>{nav.programmes}</Link>
            <Link href={href(locale, "#destinations")}>{nav.destinations}</Link>
            <Link href={href(locale, "/about")}>{nav.about}</Link>
          </nav>
          <div>
            <h2>{footer.contact}</h2>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            <Link href={href(locale, "/contact")}>{nav.cta}</Link>
          </div>
          <div>
            <h2>{footer.follow}</h2>
            <a href={CONTACT.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
        <div className="footer__base">
          <p>© {new Date().getFullYear()} {footer.rights}</p>
          <Link href={href(locale, "/privacy")}>{footer.privacy}</Link>
          <a href={translateUrl} target="_blank" rel="noreferrer">{footer.translate}</a>
          <LanguageSwitch locale={locale} label={nav.language} />
        </div>
      </div>
    </footer>
  );
}
