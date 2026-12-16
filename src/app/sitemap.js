// src/app/sitemap.js

import { LOCALES, PAGES, href } from "@/thailand/config";

export default async function sitemap() {
  const baseUrl = "https://www.theunidiscovery.com";
  const lastModified = new Date().toISOString().split("T")[0];

  const routes = [
    // Core Pillars
    { url: `${baseUrl}`, lastModified, changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/counselling`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/profile-building`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/job-readiness`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/masters-admissions`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/academic-prep`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/test-prep`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/admission`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/book`, lastModified, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/book-a-session`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/contact`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/faq`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/psychometric`, lastModified, changeFrequency: "monthly", priority: 0.7 },

    // SEO Priority Landing Pages
    { url: `${baseUrl}/us-college-admissions`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/uk-university-admissions`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    
    // Location Authority Landing Pages
    { url: `${baseUrl}/college-counselling-india`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/college-counselling-dubai`, lastModified, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/college-counselling-singapore`, lastModified, changeFrequency: "weekly", priority: 0.85 },

    // Study Abroad Guides
    { url: `${baseUrl}/study/us`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/study/uk`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/study/canada`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/study/germany`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/study/france`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/study/spain`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/study/switzerland`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/study/hongkong`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/study/china`, lastModified, changeFrequency: "monthly", priority: 0.8 },

    // Boarding Schools
    { url: `${baseUrl}/boardingschool/uk`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/boardingschool/singapore`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/boardingschool/switzerland`, lastModified, changeFrequency: "monthly", priority: 0.7 },

    // Summer Programs
    { url: `${baseUrl}/summer_pro`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/summer_pro/creative_problem_solving`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/summer_pro/digital_marketing`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/summer_pro/entrepreneur`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/summer_pro/interview`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/summer_pro/leadership`, lastModified, changeFrequency: "monthly", priority: 0.7 },

    // Career Discovery
    { url: `${baseUrl}/career/ai`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/career/business_management`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/career/cybersecurity`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/career/ds`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/career/economics`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/career/engineering`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/career/it`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/career/maths`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/career/medical`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/career/ml`, lastModified, changeFrequency: "monthly", priority: 0.7 },

    // Articles & Blog Guides
    { url: `${baseUrl}/blogs/how-to-study-medicine-in-the-uk-as-an-indian-student`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/blogs/ib-vs-cbse-which-is-better-board-selection-india`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/blogs/uk-university-admissions-for-indian-students-guide`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/blogs/sat-vs-act-for-indian-students`, lastModified, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blogs/college-application-essay-guide`, lastModified, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blogs/us-college-admissions-timeline-india`, lastModified, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blogs/extracurriculars-for-ivy-league-admissions`, lastModified, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blogs/ucas-personal-statement-guide-2026`, lastModified, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blogs/masters-us-vs-uk-india`, lastModified, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blogs/psychometric-test-career-guidance-students`, lastModified, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blogs/top-boarding-schools-uk-indian-students`, lastModified, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blogs/ib-vs-a-levels-vs-cbse-global-universities`, lastModified, changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/blogs/mba-admissions-2026-what-business-schools-want`, lastModified, changeFrequency: "monthly", priority: 0.75 },
  ];

  // Thailand site (English and Thai)
  const thailandRoutes = PAGES.flatMap((page) =>
    LOCALES.map((locale) => ({
      url: `${baseUrl}${href(locale, page)}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: Object.fromEntries(LOCALES.map((l) => [l, `${baseUrl}${href(l, page)}`])),
      },
    }))
  );

  return [...routes, ...thailandRoutes];
}
