import { Bodoni_Moda, Hanken_Grotesk, Noto_Sans_Thai, Noto_Serif_Thai } from "next/font/google";
import { notFound } from "next/navigation";
import Footer from "@/thailand/components/Footer";
import Header from "@/thailand/components/Header";
import { LOCALES, getDictionary } from "@/thailand/config";
import "@/thailand/thailand.css";

const display = Bodoni_Moda({ subsets: ["latin"], variable: "--font-display", axes: ["opsz"] });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-body" });
const thaiDisplay = Noto_Serif_Thai({ subsets: ["thai"], variable: "--font-thai-display", preload: false });
const thaiBody = Noto_Sans_Thai({ subsets: ["thai"], variable: "--font-thai-body", preload: false });

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));
export const viewport = { themeColor: "#FBF8F0" };

export default async function ThailandLayout({ children, params }) {
  const { locale } = await params;
  if (!LOCALES.includes(locale)) notFound();
  const t = getDictionary(locale);
  const fonts = [display, body, thaiDisplay, thaiBody].map((font) => font.variable).join(" ");

  return (
    <div className={`ud ${fonts}`} lang={locale}>
      {/* The root layout is shared with the main site; declare the language before first paint. */}
      <script dangerouslySetInnerHTML={{ __html: `document.documentElement.lang=${JSON.stringify(locale)}` }} />
      <Header locale={locale} t={t.nav} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer locale={locale} t={t} />
    </div>
  );
}
