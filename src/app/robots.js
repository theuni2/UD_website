// src/app/robots.js

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/", "/static/"],
      },
    ],
    sitemap: "https://www.theunidiscovery.com/sitemap.xml",
    host: "https://www.theunidiscovery.com",
  };
}
