# maminegh.com

Portfolio of **Mohamed Amine Gharrab**, full-stack and AI developer based in Casablanca.

**Live site:** [www.maminegh.com](https://www.maminegh.com) · [LinkedIn](https://www.linkedin.com/in/m-amine-gharrab)

It presents my work through detailed case studies and expertise pages. Visitors can also book a meeting or send a message from the site. The interface is available in seven languages. English, French and Arabic each have their own indexed pages, and Arabic is laid out right to left.

## Stack

| Area | Tools |
| --- | --- |
| App | React 18, TypeScript (strict), React Router |
| Build | Vite 6 with SWC, plus a custom Vite plugin that generates static pages |
| Styling | Tailwind CSS, shadcn/ui on Radix primitives, dark and light themes |
| Motion and 3D | Framer Motion, three.js (WebGL carousel with a non-WebGL fallback), Swiper |
| Languages | i18next: 7 interface languages, RTL support for Arabic |
| Forms | EmailJS for the contact form and the booking requests |
| Quality | ESLint with zero warnings allowed, TypeScript checks, both run in CI before every deploy |
| Hosting | GitHub Pages, deployed by GitHub Actions |

## One HTML file per page, generated at build time

The site is a single-page React app. Search engines and link previews (LinkedIn, WhatsApp) may not run JavaScript, so after Vite builds the app, [`build/pagesPlugin.ts`](build/pagesPlugin.ts) writes a separate HTML file for each page:

- the home page, the case studies and the expertise pages, in English, French and Arabic;
- in each file: the title, meta description, canonical URL, Open Graph tags, `hreflang` links between the language versions, and the page's main content as plain HTML;
- JSON-LD structured data: `Person`, `WebSite`, `Article`, `Service`, `VideoObject` and `BreadcrumbList`;
- `sitemap.xml`, with the language versions and the videos of each page;
- `llms.txt`, a summary of the site for AI assistants;
- small redirect pages for URLs that were renamed.

The page content comes from typed data files in [`src/content/`](src/content). The React app and the build plugin read the same files, so the HTML that crawlers read matches what visitors see.

## Note on the case studies

The case studies describe client and employer projects. Client names, internal figures and identifying details have been removed or kept general.

## Contact journey measurement (GA4)

Uses the existing `G-WJ17T7CYTE` Google tag; no additional analytics library. Custom events are defined in `src/lib/analytics.ts` and respect Do Not Track. The existing Google tag configuration is otherwise unchanged.

| Event | Trigger |
| --- | --- |
| `case_study_view` | A known case-study route is opened, including client-side navigation |
| `contact_click` | A same-site link to `#contact` is activated |
| `contact_form_start` | First edit or step submission; prefilling alone does not count |
| `contact_form_step` | First reach of each input step (1–5) per attempt |
| `contact_form_review` | Review screen reached (step 6) |
| `contact_form_success` | EmailJS acknowledges the primary notification; not a guarantee of inbox delivery |
| `contact_form_error` | Primary notification fails; no error message or payload is recorded |
| `contact_form_exit` | An unfinished form leaves the page or unmounts; not emitted during sending or after success |

Custom dimensions contain only the fixed placement (`header`, `hero`, `article`, `other`), numeric project ID, numeric step, or supported language. No names, emails, messages, field values, or raw query strings are passed to these custom events. Custom event URLs omit query strings and fragments; their referrer is blank. No new visitor identifiers or form drafts are stored. These guarantees concern the custom events, not all behavior of the pre-existing GA tag or third-party widgets.

After publication, verify reception in GA4 Realtime/DebugView. Register event-scoped custom dimensions for `project_id`, `step_index`, `placement`, and `language`; mark `contact_form_success` as a key event if desired. In Explorations, use a session-scoped funnel: case-study view → contact click → start → review → success. Also inspect starts without success, so direct contact visits are not excluded. Do not subtract raw event totals: visitors may retry or return.

Exit events are best effort, not definitive abandonment: browser termination, network failures and blockers can prevent collection. A visitor may also return later. Use the funnel as the primary measure and exits only to help identify the last reached step.

In the GA4 web stream's Enhanced Measurement settings, turn off automatic **Form interactions** if enabled: this stepped form submits intermediate steps, so automatic `form_submit` does not represent a delivered enquiry. Use the explicit custom events above. This remote account setting has not been changed by the local implementation. Existing page-view tracking is not duplicated by this instrumentation.

References: [GA4 enhanced measurement](https://support.google.com/analytics/answer/9216061), [SPA measurement](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications).

Analytics scripts (Contentsquare and GA4) and custom journey events run only on HTTPS `maminegh.com` or `www.maminegh.com`. Localhost, loopback IPs and preview domains are excluded, including production builds served locally. For automated analytics QA, intercept all third-party requests and serve the app under a mocked production origin; never enable real collection on a local test run. Previously collected local sessions are not removed by this guard.
