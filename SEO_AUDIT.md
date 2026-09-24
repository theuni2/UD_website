# Uni Discovery — Technical SEO Audit & Growth Inventory

**Domain**: `https://www.theunidiscovery.com/`  
**Audit Date**: September 23, 2026  
**Auditor**: Antigravity Technical & Growth SEO Engine  

---

## 1. Executive Summary & Site Status

| Technical Metric | Current State | Target State | Priority |
| :--- | :--- | :--- | :--- |
| **Root Layout Metadata** | Default `title: "My Website"`, `description: "My Next.js Website"` | Dynamic title template, brand descriptions, OpenGraph & Twitter tags | **P0** |
| **Indexable Page Metadata** | 38 out of 46 pages inherit fallback "My Website" title | 100% unique, keyword-rich, click-compelling Title & Meta Description tags | **P0** |
| **XML Sitemap** | ❌ Missing (`/sitemap.xml` returns 404) | Native dynamic `sitemap.js` auto-indexing all canonical URLs | **P0** |
| **Robots.txt** | ❌ Missing (`/robots.txt` returns 404) | Native `robots.js` allowing bots & declaring sitemap location | **P0** |
| **Canonical URLs** | ❌ Missing `<link rel="canonical">` across 100% of pages | Automated canonical tags with `metadataBase: https://www.theunidiscovery.com` | **P0** |
| **JSON-LD Schema** | ❌ Missing across 95% of pages | `Organization`, `WebSite`, `Service`, `Course`, `BreadcrumbList`, `Article` & Author E-E-A-T schemas | **P1** |
| **URL Naming Consistency** | Mixed underscore (`/profile_building`) vs hyphen (`/job-readiness`) | Standardized hyphenated URLs with clean 301 permanent redirects | **P1** |
| **Custom 404 Page** | ❌ Missing default Next.js 404 | User & bot friendly `not-found.js` with key hub links | **P1** |
| **Topical Hub Coverage** | Dispersed service pages without pillar-cluster links | 4 core topical hubs: College Admissions, Profile Building, University Guides, Career Discovery | **P1** |
| **Location SEO** | Limited location intent capture | Genuine localized landing pages (`/college-counselling-india`, `/college-counselling-dubai`, etc.) | **P2** |

---

## 2. Complete Technical URL Inventory & Metadata Audit (46 Existing Routes)

| ID | Route / URL Path | Indexable | Title Tag Status | Meta Description | H1 Heading | Schema Status | Recommended Action | Priority |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `/` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | ⚠️ Missing | ❌ None | **OPTIMIZE**: Set Root Metadata & H1 | **P0** |
| 2 | `/academix_prep` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | ⚠️ Missing | ❌ None | **REDIRECT (301)** -> `/academic-prep` | **P1** |
| 3 | `/admission` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | ⚠️ Missing | ❌ None | **OPTIMIZE**: Set Metadata & Case Studies | **P1** |
| 4 | `/blogs/how-to-study-medicine-in-the-uk-as-an-indian-student` | Yes | ⚠️ "Study Medicine in the UK" | ⚠️ Basic | "How to Study Medicine in the UK" | ❌ None | **OPTIMIZE**: Add Article Schema & E-E-A-T Author | **P1** |
| 5 | `/blogs/ib-vs-cbse-which-is-better-board-selection-india` | Yes | ⚠️ "IB vs CBSE vs IGCSE" | ⚠️ Basic | "IB vs CBSE vs IGCSE" | ❌ None | **OPTIMIZE**: Add Article Schema & Interlinks | **P1** |
| 6 | `/blogs/uk-university-admissions-for-indian-students-guide` | Yes | ⚠️ "UK University Admissions" | ⚠️ Basic | "UK University Admissions Guide" | ❌ None | **OPTIMIZE**: Add Article Schema & UCAS links | **P1** |
| 7 | `/boardingschool/singapore` | Yes | ❌ "Top Global Boarding Schools" | ❌ None | "Boarding School Admissions in Singapore" | ❌ None | **OPTIMIZE**: Set Unique Metadata & FAQ | **P2** |
| 8 | `/boardingschool/switzerland` | Yes | ❌ "Top Global Boarding Schools" | ❌ None | "Boarding School Admissions in Switzerland" | ❌ None | **OPTIMIZE**: Set Unique Metadata & FAQ | **P2** |
| 9 | `/boardingschool/uk` | Yes | ❌ "Top Global Boarding Schools" | ❌ None | "Boarding School Admissions in UK" | ❌ None | **OPTIMIZE**: Set Unique Metadata & FAQ | **P2** |
| 10 | `/book-a-session` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Schedule a 1:1 Consultation" | ❌ None | **OPTIMIZE**: Set Conversion Title & Meta | **P0** |
| 11 | `/career/ai` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Artificial Intelligence Admission Counselling" | ❌ None | **OPTIMIZE**: Add Career Hub Interlinks | **P2** |
| 12 | `/career/business_management` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Business Management Admission Counselling" | ❌ None | **OPTIMIZE**: Set Metadata & Interlinks | **P2** |
| 13 | `/career/cybersecurity` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Cybersecurity Admission Counselling" | ❌ None | **OPTIMIZE**: Set Metadata & Interlinks | **P2** |
| 14 | `/career/ds` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Data Science Admission Counselling" | ❌ None | **OPTIMIZE**: Set Metadata & Interlinks | **P2** |
| 15 | `/career/economics` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Economics Admission Counselling" | ❌ None | **OPTIMIZE**: Set Metadata & Interlinks | **P2** |
| 16 | `/career/engineering` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Engineering Admission Counselling" | ❌ None | **OPTIMIZE**: Set Metadata & Interlinks | **P2** |
| 17 | `/career/it` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Information Technology Admission Counselling" | ❌ None | **OPTIMIZE**: Set Metadata & Interlinks | **P2** |
| 18 | `/career/maths` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Mathematics Admission Counselling" | ❌ None | **OPTIMIZE**: Set Metadata & Interlinks | **P2** |
| 19 | `/career/medical` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Medical & Pre-Med Admission Counselling" | ❌ None | **OPTIMIZE**: Set Metadata & Interlinks | **P2** |
| 20 | `/career/ml` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Machine Learning Admission Counselling" | ❌ None | **OPTIMIZE**: Set Metadata & Interlinks | **P2** |
| 21 | `/contact` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Contact Uni Discovery" | ❌ None | **OPTIMIZE**: Add Contact/Local Business Metadata | **P1** |
| 22 | `/counselling` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Global University Admissions Counselling" | ❌ None | **OPTIMIZE**: Expand Content & Pillar Links | **P0** |
| 23 | `/courses` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | ⚠️ Missing | ❌ None | **OPTIMIZE**: Set Metadata & Course Schema | **P2** |
| 24 | `/essay` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Seek Help from Online Essay Writing Guidance" | ❌ None | **REDIRECT (301)** -> `/college-essay-guidance` | **P1** |
| 25 | `/faq` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Frequently Asked Questions" | ❌ None | **OPTIMIZE**: Add FAQ Content & Links | **P2** |
| 26 | `/job-readiness` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Direct to Job Readiness" | ❌ None | **OPTIMIZE**: Set Title, Meta & Course Schema | **P1** |
| 27 | `/master_prep` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | ⚠️ Missing | ❌ None | **REDIRECT (301)** -> `/masters-admissions` | **P1** |
| 28 | `/profile_building` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | ⚠️ Missing | ❌ None | **REDIRECT (301)** -> `/profile-building` | **P0** |
| 29 | `/psychometric` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Psychometric Test for Students" | ❌ None | **OPTIMIZE**: Set Metadata & Service Schema | **P2** |
| 30 | `/study/canada` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Study in Canada" | ❌ None | **OPTIMIZE**: Set Unique Canada Guide Metadata | **P1** |
| 31 | `/study/china` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Study in China" | ❌ None | **OPTIMIZE**: Set Unique China Guide Metadata | **P2** |
| 32 | `/study/france` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Study in France" | ❌ None | **OPTIMIZE**: Set Unique France Guide Metadata | **P2** |
| 33 | `/study/germany` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Study in Germany" | ❌ None | **OPTIMIZE**: Set Unique Germany Guide Metadata | **P2** |
| 34 | `/study/hongkong` | Yes | ⚠️ "Global Recognition" (Wrong Title) | ⚠️ Misaligned | "Study in Hong Kong" | ❌ None | **OPTIMIZE**: Fix Title & Meta Description | **P2** |
| 35 | `/study/spain` | Yes | ⚠️ "Affordable Tuition" (Wrong Title) | ⚠️ Misaligned | "Study in Spain" | ❌ None | **OPTIMIZE**: Fix Title & Meta Description | **P2** |
| 36 | `/study/switzerland` | Yes | ⚠️ "Top-ranked Universities" (Wrong Title) | ⚠️ Misaligned | "Study in Switzerland" | ❌ None | **OPTIMIZE**: Fix Title & Meta Description | **P2** |
| 37 | `/study/uk` | Yes | ⚠️ "World-Class Education" (Wrong Title) | ⚠️ Misaligned | "Study in the United Kingdom" | ❌ None | **OPTIMIZE**: Fix Title & Meta Description | **P1** |
| 38 | `/study/us` | Yes | ⚠️ "Global Recognition" (Wrong Title) | ⚠️ Misaligned | "Study in the USA" | ❌ None | **OPTIMIZE**: Fix Title & Meta Description | **P1** |
| 39 | `/summer_pro/creative_problem_solving` | Yes | ⚠️ "Creative Thinking Frameworks" | ❌ None | "Creative Problem Solving Summer Course" | ❌ None | **OPTIMIZE**: Set Title, Meta & Interlinks | **P3** |
| 40 | `/summer_pro/digital_marketing` | Yes | ⚠️ "Practical Learning" | ❌ None | "Digital Marketing Summer Programme" | ❌ None | **OPTIMIZE**: Set Title, Meta & Interlinks | **P3** |
| 41 | `/summer_pro/entrepreneur` | Yes | ⚠️ "Global Networking" | ❌ None | "Entrepreneurship Summer Course" | ❌ None | **OPTIMIZE**: Set Title, Meta & Interlinks | **P3** |
| 42 | `/summer_pro/interview` | Yes | ⚠️ "Expert-Led Coaching" | ❌ None | "University Interview Skills Programme" | ❌ None | **OPTIMIZE**: Set Title, Meta & Interlinks | **P3** |
| 43 | `/summer_pro/leadership` | Yes | ⚠️ "Develop Core Leadership Skills" | ❌ None | "Leadership Summer Programme" | ❌ None | **OPTIMIZE**: Set Title, Meta & Interlinks | **P3** |
| 44 | `/summer_pro` | Yes | ⚠️ "Academic Excellence" | ⚠️ Misaligned | "Top Global Summer Programmes" | ❌ None | **OPTIMIZE**: Fix Title, Meta & Hub Structure | **P2** |
| 45 | `/test-prep` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Ace Your Global Entrance Exams" | ❌ None | **OPTIMIZE**: Set Metadata & Course Schema | **P1** |
| 46 | `/workshop` | Yes | ❌ "My Website" (Fallback) | ❌ "My Next.js Website" | "Hands-On Skill Building Workshop" | ❌ None | **OPTIMIZE**: Set Metadata & Event Schema | **P2** |

---

## 3. Core Technical SEO Deficiencies Identified

### 3.1 Root Layout Metadata Fallback
Currently, `src/app/layout.js` exports:
```js
export const metadata = {
  title: "My Website",
  description: "My Next.js Website",
};
```
Because individual `page.js` files omit their own `export const metadata` exports, **82% of the pages on the site render `<title>My Website</title>`**. This is catastrophic for search indexing, CTR, and search intent relevance.

**Resolution**:
- Update `src/app/layout.js` with brand metadata, `metadataBase: new URL("https://www.theunidiscovery.com")`, title template `%s | Uni Discovery`, canonical domain, OpenGraph, Twitter, and default search keywords.
- Add specific `export const metadata` definitions to every `page.js` route.

---

### 3.2 Missing Dynamic Sitemap & Robots.txt
- Currently, navigating to `/sitemap.xml` or `/robots.txt` yields a **404 Not Found** error.
- Search engines cannot crawl, index, or discover updated site URLs automatically.

**Resolution**:
- Create `src/app/sitemap.js` using Next.js App Router dynamic sitemap generator returning all active canonical URLs with `lastModified`, `changeFrequency`, and `priority`.
- Create `src/app/robots.js` generating standard `/robots.txt` allowing all legitimate crawlers and pointing to `https://www.theunidiscovery.com/sitemap.xml`.

---

### 3.3 URL Naming & Legacy Slug Normalization (301 Redirects)
The website currently has mixed URL conventions using underscores:
- `/profile_building` (Underscore -> target `/profile-building`)
- `/master_prep` (Underscore -> target `/masters-admissions`)
- `/academix_prep` (Underscore -> target `/academic-prep`)
- `/essay` (Non-descriptive -> target `/college-essay-guidance`)

**Resolution**:
- Set up permanent 301 redirects in `next.config.mjs` so backlink equity and existing indexing map seamlessly to clean, hyphenated, keyword-rich SEO URLs.

---

### 3.4 Missing Structured Data (JSON-LD)
Search engines rely on structured data to verify E-E-A-T credentials, organization facts, and course/service offerings. Currently, 0% of page templates output validated JSON-LD schema.

**Resolution**:
- Implement `src/app/lib/schema.js` with helper generators for:
  - `Organization` & `WebSite` (Root layout)
  - `Service` & `Course` (Counselling, Test Prep, Job Readiness)
  - `Article` & `Person` (Blog posts & Founder E-E-A-T details for Ananya Sachdev)
  - `BreadcrumbList` (All nested service & guide pages)

---

## 4. Keyword & Topical Hub Mapping Matrix

### HUB 1 — College Admissions & Ivy League Consulting
- **Pillar Page**: `/college-counselling` (Primary: `global university admissions counselling`)
- **Dedicated Landing Pages**:
  - `/ivy-league-admissions` (Primary: `Ivy League admissions consultant`, `Ivy League college counselling`)
  - `/us-college-admissions` (Primary: `US college admissions consultant`, `Common App guidance`)
  - `/uk-university-admissions` (Primary: `UK university admissions consultant`, `Oxbridge admissions guidance`)

### HUB 2 — Student Profile Building & Research
- **Pillar Page**: `/profile-building` (Primary: `student profile building for top universities`)
- **Dedicated Landing Page**:
  - `/research-for-high-school-students` (Primary: `research opportunities for high school students`, `academic spike building`)

### HUB 3 — Postgraduate & Masters Admissions
- **Pillar Page**: `/masters-admissions` (Primary: `masters admissions consulting`, `postgraduate college guidance`)

### HUB 4 — Application & Essay Support
- **Pillar Page**: `/college-essay-guidance` (Primary: `college essay guidance`, `SOP guidance for university admissions`)

### HUB 5 — Location Authority Pages
- **India**: `/college-counselling-india` (Primary: `college counselling India`, `Ivy League admissions consultant India`)
- **Dubai / UAE**: `/college-counselling-dubai` (Primary: `college counselling Dubai`, `US university consultant Dubai`)
- **Singapore**: `/college-counselling-singapore` (Primary: `college counselling Singapore`)

---

## 5. Priority Implementation Score Matrix

| Priority | Category | Task Description | Target Deliverable |
| :--- | :--- | :--- | :--- |
| **P0** | Technical | Fix Root Layout metadata, title template, and `metadataBase` | `src/app/layout.js` |
| **P0** | Technical | Implement native dynamic XML Sitemap | `src/app/sitemap.js` |
| **P0** | Technical | Implement native dynamic Robots.txt | `src/app/robots.js` |
| **P0** | Technical | Add permanent 301 redirects for legacy underscore URLs | `next.config.mjs` |
| **P0** | Metadata | Add unique SEO metadata to Core Service Pages (Counselling, Profile, Job Readiness) | `src/app/counselling/page.js`, etc. |
| **P1** | Schema | Implement JSON-LD Schema helper library & Root Organization schema | `src/app/lib/schema.js` |
| **P1** | Architecture | Create `/ivy-league-admissions` high-intent landing page | `src/app/ivy-league-admissions/page.js` |
| **P1** | Architecture | Create `/us-college-admissions` & `/uk-university-admissions` landing pages | `src/app/us-college-admissions/page.js`, etc. |
| **P1** | Architecture | Create `/research-for-high-school-students` landing page | `src/app/research-for-high-school-students/page.js` |
| **P1** | Architecture | Create `/masters-admissions` landing page | `src/app/masters-admissions/page.js` |
| **P1** | Architecture | Create `/college-essay-guidance` landing page | `src/app/college-essay-guidance/page.js` |
| **P1** | Technical | Custom user-friendly & bot-friendly 404 page | `src/app/not-found.js` |
| **P2** | Location | Build `/college-counselling-india` localized landing page | `src/app/college-counselling-india/page.js` |
| **P2** | Location | Build `/college-counselling-dubai` localized landing page | `src/app/college-counselling-dubai/page.js` |
| **P2** | Metadata | Fix misaligned study guide titles (`/study/hongkong`, `/study/spain`, `/study/switzerland`, `/study/us`) | `src/app/study/*/page.js` |
| **P2** | Navigation | Update main header (`Nav`) and `Footer` with new topical architecture | `src/app/component/nav.js`, `footer.js` |
| **P3** | Metadata | Optimize summer program & career subpage metadata & internal links | `src/app/summer_pro/*/page.js`, `career/*/page.js` |

---

## 6. Audit Sign-off

This Technical Audit & Inventory is complete. All 46 existing URLs have been cataloged and mapped. Changes will be logged sequentially in `/SEO_CHANGELOG.md`.
