import en from "./i18n/en.json";
import th from "./i18n/th.json";

export const LOCALES = ["en", "th"];
export const DEFAULT_LOCALE = "en";
export const BASE_PATH = "/thailand";
export const SITE_URL = "https://www.theunidiscovery.com";

// Pages of the Thailand site, relative to /thailand/{locale}. Used by the sitemap.
export const PAGES = ["", "/services", "/about", "/contact"];

const dictionaries = { en, th };

export const getDictionary = (locale) => dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];

export const href = (locale, path = "") => `${BASE_PATH}/${locale}${path}`;

export const CONTACT = {
  email: "info@theunidiscovery.com",
  phone: "+91 81467 68347",
  phoneHref: "tel:+918146768347",
  whatsapp: "https://chat.whatsapp.com/I1uH8uAx1fVCSeAgAxZ0B8?s=cl&p=i&mlu=4&ilr=4",
  instagram: "https://www.instagram.com/theunidiscovery/",
  linkedin: "https://www.linkedin.com/company/88430357/",
};

export function buildMetadata(locale, page, path = "") {
  const { title, description } = getDictionary(locale).meta[page];
  const url = `${SITE_URL}${href(locale, path)}`;

  return {
    title: { absolute: title },
    description,
    keywords: null,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_URL}${href("en", path)}`,
        th: `${SITE_URL}${href("th", path)}`,
        "x-default": `${SITE_URL}${href(DEFAULT_LOCALE, path)}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Uni Discovery Thailand",
      type: "website",
      locale: locale === "th" ? "th_TH" : "en_US",
      alternateLocale: locale === "th" ? "en_US" : "th_TH",
      images: [{ url: "/thailand/og.jpg", width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/thailand/og.jpg"] },
  };
}
