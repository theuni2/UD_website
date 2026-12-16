"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { BASE_PATH, LOCALES } from "../config";

const NAMES = { en: "English", th: "ภาษาไทย" };

export default function LanguageSwitch({ locale, label }) {
  const pathname = usePathname();
  const rest = pathname.replace(/^\/thailand\/[^/]+/, "");

  // The root layout is shared with the main site, so keep <html lang> in step
  // when the visitor changes language without a full page load.
  useEffect(() => {
    document.documentElement.lang = locale;
    return () => {
      document.documentElement.lang = "en";
    };
  }, [locale]);

  return (
    <div className="lang" role="group" aria-label={label}>
      {LOCALES.map((code) => (
        <Link
          key={code}
          href={`${BASE_PATH}/${code}${rest}`}
          hrefLang={code}
          lang={code}
          scroll={false}
          aria-label={NAMES[code]}
          aria-current={code === locale ? "true" : undefined}
        >
          {code.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
