// app/layout.js

import "./globals.css";
import Script from "next/script";

export const metadata = {
  metadataBase: new URL("https://www.theunidiscovery.com"),
  title: {
    default: "Uni Discovery | Global University Admissions & Profile Building",
    template: "%s | Uni Discovery",
  },
  description:
    "Personalized Ivy League, US, UK, and global university admissions consulting, student profile building, research mentorship, and test preparation.",
  keywords: [
    "University Admissions Consultant",
    "Ivy League Admissions Guidance",
    "Profile Building High School",
    "US College Admissions",
    "UK University Admissions",
    "Oxbridge Admissions Consultant",
    "College Counselling India",
    "College Counselling Dubai",
    "Research Opportunities High School",
    "Uni Discovery",
  ],
  authors: [{ name: "Ananya Sachdev", url: "https://www.theunidiscovery.com" }],
  creator: "Uni Discovery",
  publisher: "Uni Discovery",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    title: "Uni Discovery | Global University Admissions & Profile Building",
    description:
      "Personalized Ivy League, US, UK, and global university admissions consulting, student profile building, research mentorship, and test preparation.",
    url: "https://www.theunidiscovery.com",
    siteName: "Uni Discovery",
    images: [
      {
        url: "/images/hero.png",
        width: 1200,
        height: 630,
        alt: "Uni Discovery - Global University Admissions & Profile Building",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Uni Discovery | Global University Admissions & Profile Building",
    description:
      "Personalized Ivy League, US, UK, and global university admissions consulting, student profile building, research mentorship, and test preparation.",
    images: ["/images/hero.png"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/images/logo.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Uni Discovery",
    url: "https://www.theunidiscovery.com",
    logo: "https://www.theunidiscovery.com/images/Uni%20Discovery-02.png",
    sameAs: [
      "https://www.instagram.com/theunidiscovery/",
      "https://www.linkedin.com/company/88430357/",
    ],
    description:
      "Global university admissions counselling, student profile building, research mentorship, and career exploration.",
    founder: {
      "@type": "Person",
      name: "Ananya Sachdev",
      jobTitle: "Founder",
      alumniOf: "Columbia University",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-8146768347",
      contactType: "customer service",
      email: "info@theunidiscovery.com",
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="apple-touch-icon" href="/images/logo.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body>
        {children}

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-GXZ0MVTYP0"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-GXZ0MVTYP0');
          `}
        </Script>
      </body>
    </html>
  );
}


// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata = {
//   title: "The Uni Discovery",
//   description: "Discover Your Perfect University Match with The Uni Discovery",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body
//         className={`${geistSans.variable} ${geistMono.variable} antialiased`}
//       >
//         {children}
//       </body>
//     </html>
//   );
// }
