"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { href } from "../config";
import LanguageSwitch from "./LanguageSwitch";
import Logo from "./Logo";

export default function Header({ locale, t }) {
  const dialog = useRef(null);
  const pathname = usePathname();
  const close = () => dialog.current?.close();

  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  const links = [
    ["/services", t.services],
    ["#programmes", t.programmes],
    ["#destinations", t.destinations],
    ["/about", t.about],
  ].map(([path, label]) => ({ url: href(locale, path), label }));

  const renderLinks = (onClick) =>
    links.map(({ url, label }) => (
      <Link key={url} href={url} onClick={onClick} aria-current={pathname === url ? "page" : undefined}>
        {label}
      </Link>
    ));

  return (
    <header className="header">
      <a className="skip" href="#main">{t.skip}</a>
      <div className="header__bar wrap">
        <Link href={href(locale)} aria-label={t.home}>
          <Logo />
        </Link>
        <nav className="header__nav" aria-label={t.label}>{renderLinks()}</nav>
        <div className="header__actions">
          <LanguageSwitch locale={locale} label={t.language} />
          <Link className="btn btn--gold header__cta" href={href(locale, "/contact")}>{t.cta}</Link>
          <button
            type="button"
            className="header__toggle"
            aria-label={t.open}
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            <span /><span />
          </button>
        </div>
      </div>

      <dialog ref={dialog} className="menu" aria-label={t.label}>
        <div className="menu__top wrap">
          <Logo inverse />
          <button type="button" className="menu__close" aria-label={t.close} onClick={close}>
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <path d="M4 4l16 16M20 4L4 20" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>
        <nav className="menu__nav wrap" aria-label={t.label}>
          {renderLinks(close)}
          <Link href={href(locale, "/contact")} onClick={close}>{t.contact}</Link>
        </nav>
        <div className="menu__foot wrap">
          <Link className="btn btn--gold" href={href(locale, "/contact")} onClick={close}>{t.cta}</Link>
        </div>
      </dialog>
    </header>
  );
}
