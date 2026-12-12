import { serviceScopes } from '../src/content/serviceScopes';
// Build step that writes every page of the site as its own HTML file, from the built English
// home page, so that Google, LinkedIn and WhatsApp (which may not run JavaScript) read each
// page in its language with its own title, description, canonical address and structured data:
//
//   dist/index.html, dist/fr/, dist/ar/             home pages, with their content as plain HTML
//   dist/<case study path>/index.html               each case study, in English, French, Arabic
//   dist/<expertise path>/index.html                each area of expertise, in English, French, Arabic
//   dist/<old /services/ path>/index.html            redirects to the expertise pages (renamed)
//   dist/sitemap.xml                                every page, with its language versions and videos
//   dist/llms.txt                                   a summary of the site for AI assistants
//   dist/404.html                                   the app, not indexed (GitHub Pages 404)
//
// It fails the build if a tag it must change is missing, rather than publish a half-done page.
import fs from 'fs';
import path from 'path';
import type { Plugin } from 'vite';
import { CASE_STUDIES } from '../src/content/caseStudies/all';
import type { CaseStudy, CaseStudyLang, CaseStudyText, CaseStudyVideo } from '../src/content/caseStudies/types';
import { conversionCopy, projectContactLabel } from '../src/content/conversion';
import { SERVICES } from '../src/content/services/all';
import type { Service, ServiceText } from '../src/content/services/types';
import { caseStudyPath, pathFor, servicePath, SITE_URL } from '../src/i18n/paths';
import { lastModified } from './lastModified';

const LANGS: { lng: CaseStudyLang; ogLocale: string; dir: 'ltr' | 'rtl' }[] = [
  { lng: 'en', ogLocale: 'en_US', dir: 'ltr' },
  { lng: 'fr', ogLocale: 'fr_FR', dir: 'ltr' },
  { lng: 'ar', ogLocale: 'ar_MA', dir: 'rtl' },
];
const SHARE_IMAGE = `${SITE_URL}images/share/og-image.jpg`;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (p: string) => `${SITE_URL}${p.replace(/^\//, '')}`;
const homeUrl = (lng: string) => abs(pathFor(lng));
const studyUrl = (lng: string, slug: string) => abs(caseStudyPath(lng, slug));
const serviceUrl = (lng: string, slug: string) => abs(servicePath(lng, slug));

type Alternate = { hreflang: string; href: string };

const root = (file: string) => path.resolve(__dirname, '..', file);
/** A case study changes when its text or its video does. */
const studyModified = (study: CaseStudy) =>
  lastModified([root(`src/content/caseStudies/${study.slug}.ts`), ...(study.video ? [root(`public${study.video.src}`)] : [])]);
const serviceModified = (service: Service) => lastModified([root(`src/content/services/${service.slug}.ts`)]);

/** ISO 8601 duration (PT1M56S) from seconds. */
const isoDuration = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `PT${m ? `${m}M` : ''}${s ? `${s}S` : ''}`;
};
/** Morocco is UTC+1: Google asks for a time zone with the date. */
const videoDate = (date: string) => `${date}T09:00:00+01:00`;

type PageOptions = {
  lng: CaseStudyLang;
  dir: 'ltr' | 'rtl';
  ogLocale: string;
  url: string;
  title: string;
  description: string;
  alternates?: Alternate[];
  ogType?: 'website' | 'article';
  jsonLd?: object;
  /** Static content placed in #root (replaced by the app once it renders). */
  body?: string;
};

/** Builds one page from the English home page by replacing its language-specific tags. */
const renderPage = (source: string, o: PageOptions) => {
  let html = source;
  const set = (pattern: RegExp, value: string) => {
    if (!pattern.test(html)) throw new Error(`pages (${o.url}): no match for ${pattern}`);
    html = html.replace(pattern, value);
  };
  set(/<html lang="[^"]*"[^>]*>/, `<html lang="${o.lng}" dir="${o.dir}">`);
  set(/<title>[^<]*<\/title>/, `<title>${esc(o.title)}</title>`);
  set(/(<link rel="canonical" href=")[^"]*/, `$1${o.url}`);
  set(/(<meta name="description" content=")[^"]*/, `$1${esc(o.description)}`);
  set(/(<meta property="og:url" content=")[^"]*/, `$1${o.url}`);
  set(/(<meta property="og:title" content=")[^"]*/, `$1${esc(o.title)}`);
  set(/(<meta property="og:description" content=")[^"]*/, `$1${esc(o.description)}`);
  set(/(<meta property="og:image:alt" content=")[^"]*/, `$1${esc(o.title)}`);
  set(/(<meta property="og:locale" content=")[^"]*/, `$1${o.ogLocale}`);
  set(/(<meta name="twitter:title" content=")[^"]*/, `$1${esc(o.title)}`);
  set(/(<meta name="twitter:description" content=")[^"]*/, `$1${esc(o.description)}`);
  if (o.ogType) set(/(<meta property="og:type" content=")[^"]*/, `$1${o.ogType}`);
  if (o.alternates) {
    // Replace the home page's language links with this page's own.
    const block = /(?:[ \t]*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>\n)+/;
    set(block, o.alternates.map((a) => `    <link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />\n`).join(''));
  }
  if (o.jsonLd) {
    set(/<\/head>/, `    <script type="application/ld+json">${JSON.stringify(o.jsonLd)}</script>\n  </head>`);
  }
  if (o.body) set(/<div id="root"><\/div>/, `<div id="root">${o.body}</div>`);
  return html;
};

const write = (outDir: string, urlPath: string, html: string) => {
  const dir = path.join(outDir, urlPath);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
};

// ---------------------------------------------------------------------------------------------
// Prerendered markup. The top of each page (what is on screen before scrolling) uses the same
// elements and Tailwind classes as the React components, so the page looks final from the first
// paint and nothing moves when the app takes over. Mirrors: CaseStudyPage, ServicePage,
// ContextualContact, ProjectVideo, HeroSection, LetterSwapTitle. The rest of the content gets
// simple reading styles (.prerender in src/index.css).
// ---------------------------------------------------------------------------------------------

const svg = (cls: string, body: string, fill = 'none') =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${body}</svg>`;
const CHEVRON = svg('h-3.5 w-3.5 rtl:rotate-180', '<path d="m9 18 6-6-6-6"></path>');
const ARROW = svg('h-4 w-4 shrink-0 rtl:rotate-180', '<path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>');
const PLAY = svg('relative ms-1 h-7 w-7 fill-current', '<polygon points="6 3 20 12 6 21 6 3"></polygon>');
const CLOCK = svg('h-4 w-4 text-[#483dfb] dark:text-[#9b87f5]', '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>');

/** Root wrapper of the reading pages (CaseStudyPage, ServicePage). */
const readingPage = (dir: 'ltr' | 'rtl', article: string, wide = false) =>
  `<div class="relative min-h-screen bg-background text-foreground" dir="${dir}"><main><article class="mx-auto ${wide ? 'max-w-5xl' : 'max-w-3xl'} px-4 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-32">${article}</article></main></div>`;

const breadcrumb = (items: { label: string; href?: string }[]) =>
  `<nav aria-label="Breadcrumb" class="mb-8 text-sm text-muted-foreground"><ol class="flex flex-wrap items-center gap-1.5">${items
    .map((item, i) =>
      (i ? CHEVRON : '') +
      (item.href ? `<li><a href="${item.href}" class="hover:text-[#483dfb]">${esc(item.label)}</a></li>` : `<li aria-current="page" class="text-foreground/80">${esc(item.label)}</li>`)
    )
    .join('')}</ol></nav>`;

/** Chip, title, lead and the compact contact button. */
const pageHeader = (chip: string, title: string, lead: string, ctaHref: string, ctaLabel: string, media = '', mediaAfterLead = false) =>
  `<div><span class="rounded-full bg-[#483dfb]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#483dfb] dark:text-[#9b87f5]">${esc(chip)}</span>` +
  `<h1 class="mt-5 text-3xl font-bold leading-tight md:text-5xl">${esc(title)}</h1>` +
  (mediaAfterLead ? '' : media) +
  `<p class="${mediaAfterLead ? 'mt-4 text-lg leading-relaxed text-foreground/80' : 'mt-6 text-lg leading-relaxed text-foreground/80 md:text-xl'}">${esc(lead)}</p>` +
  (mediaAfterLead ? media : '') +
  `<div class="mt-6"><a href="${ctaHref}" class="inline-flex items-center justify-center gap-2 rounded-full bg-[#261bfb] px-5 py-3 text-sm font-medium text-white transition-[background-color,box-shadow,transform] duration-300 motion-safe:hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#261bfb]/20 motion-reduce:transition-none hover:bg-[#3e30fb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9b87f5] focus-visible:ring-offset-2">${esc(ctaLabel)}${ARROW}</a></div></div>`;

const formatDuration = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, '0')}`;

/** The case study screenshot, shown when there is no video. */
const imageFigure = (image: NonNullable<CaseStudy['image']>, alt: string) =>
  `<figure class="relative mt-10"><div aria-hidden="true" class="pointer-events-none absolute -inset-4 -z-10 rounded-[1.75rem] bg-gradient-to-br from-[#261bfb]/25 via-[#9b87f5]/15 to-transparent blur-2xl"></div>` +
  `<div class="rounded-2xl border border-[#483dfb]/20 bg-background/40 p-1.5 shadow-2xl shadow-[#483dfb]/10 backdrop-blur-sm md:p-2">` +
  `<img src="${image.src}"${image.srcSet ? ` srcset="${image.srcSet}" sizes="(min-width: 768px) 736px, 100vw"` : ''} width="${image.width}" height="${image.height}" alt="${esc(alt)}" fetchpriority="high" decoding="async" class="h-auto w-full rounded-xl"></div></figure>`;

/** The case study video with its poster, as ProjectVideo shows it before the first play. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const videoFigure = (video: CaseStudyVideo, title: string, l: any, caption?: string) => {
  const portrait = video.height > video.width;
  const label = String(l.projects.videoOf).replace('{{title}}', title);
  return (
    `<figure class="relative mt-10"><div aria-hidden="true" class="pointer-events-none absolute -inset-4 -z-10 rounded-[1.75rem] bg-gradient-to-br from-[#261bfb]/25 via-[#9b87f5]/15 to-transparent blur-2xl"></div>` +
    `<div class="rounded-2xl border border-[#483dfb]/20 bg-background/40 p-1.5 shadow-2xl shadow-[#483dfb]/10 backdrop-blur-sm md:p-2 ${portrait ? 'mx-auto max-w-[356px] md:max-w-[360px]' : ''}">` +
    `<div class="group relative w-full overflow-hidden ${portrait ? 'mx-auto aspect-[4/5] max-w-[340px]' : 'aspect-video'} rounded-xl border border-border bg-black shadow-xl shadow-[#483dfb]/10">` +
    `<video src="${video.src}" poster="${video.poster}" width="${video.width}" height="${video.height}" preload="none" playsinline aria-label="${esc(label)}" class="h-full w-full object-contain"></video>` +
    `<div class="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/50 via-black/10 to-transparent"><span class="relative flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#483dfb] shadow-2xl">${PLAY}</span>` +
    `<span class="absolute bottom-3 start-4 rounded-md bg-black/60 px-2.5 py-1 text-xs font-medium text-white">${esc(l.projects.playVideo)}</span></div></div></div>` +
    `<figcaption class="mt-3 flex items-center gap-2 px-1 text-sm text-muted-foreground ${portrait ? 'justify-center' : ''}">${CLOCK}<span>${esc(l.caseStudyPage.video)}</span><span aria-hidden="true">·</span><span dir="ltr">${formatDuration(video.duration)}</span></figcaption>` +
    (caption ? `<p class="mt-2 px-1 text-sm leading-relaxed text-muted-foreground">${esc(caption)}</p>` : '') + '</figure>'
  );
};

const scopeHtml = (lng: CaseStudyLang, key?: Service['key']) => {
  const copy = serviceScopes[lng];
  return `<section><h2>${esc(copy.title)}</h2><p>${esc(copy.intro)}</p><dl>${copy.items.filter((item) => !key || item.keys.includes(key)).map((item) => `<dt>${esc(item.title)}</dt><dd>${esc(item.text)}</dd>`).join('')}</dl><p>${esc(copy.note)}</p></section>`;
};

const contactHref = (lng: CaseStudyLang, topic: string) => `${pathFor(lng)}?topic=${encodeURIComponent(topic)}#contact`;

const conversionHtml = (lng: CaseStudyLang, topic: string, key?: Service['key']) => {
  const copy = conversionCopy[lng];
  const project = topic.startsWith('project:') ? CASE_STUDIES.find((study) => study.slug === topic.slice(8)) : undefined;
  const label = project ? projectContactLabel(lng, project.projectId) : key ? copy.services[key] : copy.project;
  return `<section><h2>${esc(copy.title)}</h2><p>${esc(copy.description)}</p><a href="${pathFor(lng)}?topic=${encodeURIComponent(topic)}#contact">${esc(label)}</a> <a href="${pathFor(lng)}#book">${esc(copy.book)}</a></section>`;
};

/** The article as plain HTML, for crawlers that do not run JavaScript. */
const articleHtml = (
  study: CaseStudy,
  related: { href: string; title: string }[],
  lng: CaseStudyLang,
  dir: 'ltr' | 'rtl',
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  l: any
) => {
  const t = study.text[lng];
  const slug = study.slug;
  const compact = !!t.highlights;
  const video = study.video ? videoFigure(study.video, l.projects.items[study.projectId]?.title ?? t.title, l, t.mediaCaption)
    : study.image ? imageFigure(study.image, t.imageAlt ?? '') : '';
  const role = t.delivery ? `<p class="mt-3 text-sm leading-relaxed text-muted-foreground"><strong class="font-semibold text-foreground">${esc(l.caseStudyPage.role)} : </strong>${esc(t.delivery)}</p>` : '';
  const highlights = t.highlights ? `<ul class="mt-5 grid gap-3 sm:grid-cols-3" aria-label="${esc(l.caseStudyPage.highlights)}">${t.highlights.map((item) => `<li class="rounded-xl border border-border bg-secondary/20 p-4 text-sm leading-relaxed">${esc(item)}</li>`).join('')}</ul>` : '';
  const status = t.status ? `<p class="mt-4 rounded-lg border border-border bg-secondary/20 px-4 py-3 text-sm text-muted-foreground">${esc(t.status)}</p>` : '';
  const professionalRole = study.professionalRole ? `<p lang="en" dir="ltr" class="mt-4 text-sm font-semibold text-[#483dfb] dark:text-[#9b87f5]">${esc(study.professionalRole)}</p>` : '';
  const media = professionalRole + status + role + video + highlights;
  const parts = [
    breadcrumb([
      { label: l.caseStudyPage.home, href: pathFor(lng) },
      { label: l.bonus.caseStudies.title, href: `${pathFor(lng)}#projects` },
      { label: l.projects.items[study.projectId]?.title ?? t.title },
    ]),
    pageHeader(t.sector, t.title, t.lead, contactHref(lng, `project:${slug}`), projectContactLabel(lng, study.projectId),
      media, compact),
  ];
  parts.push(`<div class="prerender mt-14">`);
  if (t.technical) {
    parts.push(compact ? `<details><summary>${esc(t.technical.heading)}</summary>` : `<section><h2>${esc(t.technical.heading)}</h2>`);
    for (const group of t.technical.groups) parts.push(`<h3>${esc(group.heading)}</h3><p>${esc(group.text)}</p>`);
    parts.push(compact ? '</details>' : '</section>');
  }
  for (const s of t.sections) {
    parts.push(`<h2>${esc(s.heading)}</h2>`);
    s.paragraphs?.forEach((p) => parts.push(`<p>${esc(p)}</p>`));
    if (s.architecture) {
      const a = s.architecture;
      parts.push(`<figure><ul>${a.nodes.map((node) => `<li>${esc(node)}</li>`).join('')}</ul><p>${esc(a.shared)}</p><ol>${[a.module, a.central, a.pos].map((node) => `<li>${esc(node)}</li>`).join('')}</ol><figcaption>${esc(a.scan)}</figcaption></figure>`);
    }
    if (s.contributions) parts.push(`<table><thead><tr>${s.contributions.headers.map((header) => `<th scope="col">${esc(header)}</th>`).join('')}</tr></thead><tbody>${s.contributions.rows.map(([domain, contribution]) => `<tr><th scope="row">${esc(domain)}</th><td>${esc(contribution)}</td></tr>`).join('')}</tbody></table>`);
    if (s.list) parts.push(`<ul>${s.list.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`);
    if (s.steps) {
      parts.push(
        `<ol>${s.steps.map((st) => `<li><h3>${esc(st.heading)}</h3>${st.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</li>`).join('')}</ol>`
      );
    }
  }
  if (study.secondaryVideo && t.secondaryVideoTitle) {
    parts.push(`<h2>${esc(t.secondaryVideoTitle)}</h2>`, videoFigure(study.secondaryVideo, t.secondaryVideoTitle, l));
  }
  if (t.resultHeading) parts.push(`<h2>${esc(t.resultHeading)}</h2>`);
  parts.push(`<p>${esc(t.result)}</p>`);
  const services = SERVICES.filter((service) => service.caseStudies.includes(slug));
  parts.push(`<nav><h2>${esc(conversionCopy[lng].related)}</h2><ul>${services.map((service) => `<li><a href="${servicePath(lng, service.slug)}">${esc(service.text[lng].title)}</a></li>`).join('')}</ul></nav>`);
  parts.push(conversionHtml(lng, `project:${slug}`));
  if (related.length) {
    parts.push(`<nav><h2>${esc(l.caseStudyPage.related)}</h2><ul>${related.map((r) => `<li><a href="${r.href}">${esc(r.title)}</a></li>`).join('')}</ul></nav>`);
  }
  parts.push(`</div>`);
  return readingPage(dir, parts.join(''), slug === 'prestashop-mobile-app');
};

/** An expertise page as plain HTML, for crawlers that do not run JavaScript. */
const serviceHtml = (
  service: Service,
  examples: { href: string; title: string }[],
  lng: CaseStudyLang,
  dir: 'ltr' | 'rtl',
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  l: any
) => {
  const t: ServiceText = service.text[lng];
  const list = (items: string[]) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
  const parts = [
    breadcrumb([
      { label: l.caseStudyPage.home, href: pathFor(lng) },
      { label: l.services.title, href: `${pathFor(lng)}#services` },
      { label: l.about.services[service.key].title },
    ]),
    pageHeader(l.services.title, t.title, t.lead, contactHref(lng, `service:${service.slug}`), conversionCopy[lng].services[service.key]),
    `<div class="prerender mt-14">`,
  ];
  parts.push(`<h2>${esc(t.audience.heading)}</h2>`, list(t.audience.items));
  parts.push(scopeHtml(lng, service.key));
  parts.push(`<h2>${esc(t.offer.heading)}</h2>`, list(t.offer.items));
  for (const level of t.offer.levels ?? []) {
    parts.push(`<h3>${esc(level.heading)}</h3>`, `<p>${esc(level.description)}</p>`, list(level.items));
  }
  if (t.offer.support) {
    parts.push(`<h3>${esc(t.offer.support.heading)}</h3>`, `<p>${esc(t.offer.support.text)}</p>`);
  }
  if (t.deliverables) {
    parts.push(`<h2>${esc(t.deliverables.heading)}</h2>`, `<p>${esc(t.deliverables.intro)}</p>`, list(t.deliverables.items),
      `<h3>${esc(t.deliverables.nextStep.heading)}</h3><p>${esc(t.deliverables.nextStep.text)}</p>`);
  }
  if (t.technicalCapabilities) {
    const capabilities = t.technicalCapabilities;
    parts.push(`<h2>${esc(capabilities.heading)}</h2>`, `<p>${esc(capabilities.intro)}</p>`);
    for (const group of capabilities.groups) {
      parts.push(`<h3>${esc(group.heading)}</h3>`, list(group.items));
    }
  }
  parts.push(
    `<h2>${esc(t.process.heading)}</h2>`,
    `<ol>${t.process.steps.map((st) => `<li><h3>${esc(st.heading)}</h3><p>${esc(st.text)}</p></li>`).join('')}</ol>`
  );
  if (examples.length) {
    parts.push(`<h2>${esc(l.servicePage.examples)}</h2><ul>${examples.map((e) => `<li><a href="${e.href}">${esc(e.title)}</a></li>`).join('')}</ul>`);
  }
  parts.push(conversionHtml(lng, `service:${service.slug}`, service.key));
  parts.push(`</div>`);
  return readingPage(dir, parts.join(''));
};

const EMAIL = 'contact.maminegh@gmail.com';
const PROFILES = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/m-amine-gharrab' },
  { name: 'GitHub', href: 'https://github.com/M-A-Gharr' },
];

// Entrance states of HeroSection's animations (framer-motion "hidden" variants), so the app takes
// over without a jump: these elements animate in from there. The subtitle, the page's largest
// text, is not animated and is visible from the first paint.

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const heroHtml = (l: any) => {
  const lines = String(l.hero.title).split('\n');
  const word = (w: string) =>
    `<span class="inline-flex whitespace-nowrap"><span class="relative -mb-[0.1em] -mt-[0.2em] inline-flex overflow-hidden"><span class="relative block pb-[0.22em] pt-[0.2em]">${esc(w)}</span></span></span>`;
  const title = lines
    .map((line) => `<span aria-hidden="true" class="-mt-[0.2em] block overflow-hidden pt-[0.2em]"><span class="block">${line.split(' ').filter(Boolean).map(word).join(' ')}</span></span>`)
    .join('');
  const button = 'relative cursor-pointer inline-flex items-center justify-center px-6 py-3 overflow-hidden font-medium rounded-md';
  return (
    `<header id="hero" class="relative min-h-screen flex items-center justify-center py-20 overflow-hidden">` +
    `<div class="absolute inset-0 bg-gradient-to-br from-background via-background/70 to-background/90 z-10"></div>` +
    `<div aria-hidden="true" class="absolute top-40 left-20 w-72 h-72 bg-[#483dfb]/20 rounded-full blur-3xl z-10"></div>` +
    `<div aria-hidden="true" class="absolute bottom-40 right-20 w-72 h-72 bg-[#9b87f5]/20 rounded-full blur-3xl z-10"></div>` +
    `<div class="container mx-auto px-4 text-center relative z-10">` +
    `<p class="text-xl md:text-2xl font-semibold text-foreground mb-3">Mohamed Amine Gharrab</p>` +
    `<p class="text-sm md:text-base font-medium text-foreground/70 mb-7">${esc(l.hero.eyebrow)}</p>` +
    `<h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-foreground"><span class="inline-block"><span class="sr-only">${esc(lines.join(' '))}</span>${title}</span></h1>` +
    `<p class="text-lg md:text-xl leading-relaxed text-foreground/80 max-w-3xl mx-auto mb-10 whitespace-pre-line">${esc(l.hero.subtitle)}</p>` +
    `<div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">` +
    `<a href="#contact" class="${button} text-white bg-[#261bfb] shadow-lg shadow-[#261bfb]/25">${esc(l.hero.cta.discover)}</a>` +
    `<a href="#projects" class="${button} border border-[#261bfb] text-[#261bfb] bg-transparent">${esc(l.hero.cta.projects)}</a>` +
    `</div></div></header>`
  );
};

type ResumeItem = { period: string; role: string; company?: string; companyUrl?: string; desc?: string; responsibilities?: string[] };

const resumeHtml = (items: ResumeItem[]) => `<ul>${items.map((item) =>
  `<li><p>${esc(item.period)}</p><h4>${esc(item.role)}</h4>${item.company ? `<p>${item.companyUrl ? `<a href="${esc(item.companyUrl)}">${esc(item.company)}</a>` : esc(item.company)}</p>` : ''}${item.desc ? `<p>${esc(item.desc)}</p>` : ''}${item.responsibilities?.length ? `<ul>${item.responsibilities.map((responsibility) => `<li>${esc(responsibility)}</li>`).join('')}</ul>` : ''}</li>`
).join('')}</ul>`;

/**
 * The home page as plain HTML, for crawlers that do not run JavaScript: who I am, the areas of
 * expertise, the case studies, my experience and how to reach me, with links to every page.
 * Same texts as the app (locale files and content files), so what crawlers read is what visitors see.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const homeHtml = (lng: CaseStudyLang, dir: 'ltr' | 'rtl', l: any) => {
  const parts = [`<div class="relative min-h-screen bg-background text-foreground" dir="${dir}">`, `<main>`, heroHtml(l), `<div class="prerender container mx-auto px-4 py-16">`];

  parts.push(`<section id="services"><h2>${esc(l.services.needsTitle)}</h2><p>${esc(l.services.needsSubtitle)}</p><ul>`);
  for (const s of SERVICES) {
    parts.push(
      `<li><p>${esc(l.about.services[s.key].title)}</p><h3><a href="${servicePath(lng, s.slug)}">${esc(l.services.needs[s.key].title)}</a></h3><p>${esc(l.services.needs[s.key].description)}</p><a href="${servicePath(lng, s.slug)}">${esc(l.services.needsCta)}</a></li>`
    );
  }
  parts.push(`</ul>${scopeHtml(lng)}</section>`);

  parts.push(`<section id="projects"><h2>${esc(l.bonus.caseStudies.title)}</h2><ul>`);
  for (const c of CASE_STUDIES) {
    const t = c.text[lng];
    parts.push(`<li><h3><a href="${caseStudyPath(lng, c.slug)}">${esc(t.title)}</a></h3><p>${esc(t.metaDescription)}</p></li>`);
  }
  parts.push(`</ul></section>`);

  const resume = (l.about.resume?.items ?? []) as ResumeItem[];
  parts.push(`<section id="about"><h2>${esc(l.about.title)}</h2><p>${esc(l.about.subtitle)}</p>`);
  parts.push(`<h3>${esc(l.about.resume.title)}</h3>`, resumeHtml(resume));
  parts.push(
    `<h3>${esc(l.about.collaboration.title)}</h3>`,
    `<ul>${l.about.collaboration.items.map((item: string) => `<li>${esc(item)}</li>`).join('')}</ul>`,
    `<h3>${esc(l.about.entrepreneurial.title)}</h3>`,
    resumeHtml(l.about.entrepreneurial.items),
    `<p>${esc(l.about.available)}</p>`
  );
  const academic = l.certificates.academic;
  const education = l.certificates.education;
  const continuous = l.certificates.continuous;
  parts.push(`<h3>${esc(l.about.education.title)}</h3>`, resumeHtml([
    { period: academic.hndYears, role: academic.hnd, desc: academic.hndDesc },
    { period: education.years, role: education.degree, company: `${education.university} · ${education.specialization}`, companyUrl: 'https://uic.ac.ma/', desc: education.internship },
    { period: academic.bachelorYears, role: academic.bachelor, company: academic.bachelorSchool, companyUrl: 'https://www.enscasa.ac.ma/', desc: academic.bachelorDesc },
    { period: continuous.onlineYears, role: continuous.online, desc: continuous.onlineDesc },
  ]), '</section>');

  parts.push(
    `<section id="contact"><h2>${esc(l.contact.title)}</h2><p>${esc(l.contact.subtitle)}</p><ul>`,
    `<li>${esc(l.contact.info.email)} : <a href="mailto:${EMAIL}">${EMAIL}</a></li>`,
    `<li>${esc(l.contact.info.address)} : ${esc(l.contact.info.addressValue)}</li>`,
    ...PROFILES.map((p) => `<li><a href="${p.href}">${p.name}</a></li>`),
    `</ul></section>`,
    `</div></main></div>`
  );
  return parts.join('');
};

/**
 * /llms.txt: a short Markdown summary of the site for AI assistants (ChatGPT, Perplexity,
 * Claude…), following the llms.txt proposal. English, with the French and Arabic pages listed.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const llmsTxt = (en: any) => {
  const lines = [
    '# Mohamed Amine Gharrab (M.A.G)',
    '',
    `> ${en.about.subtitle}`,
    '',
    en.hero.subtitle,
    '',
    'Languages: Arabic, French, English. Based in Casablanca, Morocco.',
    `Contact: ${EMAIL} · ${PROFILES.map((p) => `${p.name}: ${p.href}`).join(' · ')}`,
    '',
    '## Areas of expertise',
    '',
    ...SERVICES.map(
      (s) => `- [${s.text.en.title}](${serviceUrl('en', s.slug)}): ${s.text.en.metaDescription} Tools: ${s.tools.join(', ')}.`
    ),
    '',
    '## Case studies',
    '',
    ...CASE_STUDIES.map((c) => `- [${c.text.en.title}](${studyUrl('en', c.slug)}): ${c.text.en.metaDescription}`),
    '',
    '## Experience',
    '',
    ...((en.about.resume?.items ?? []) as ResumeItem[]).map(
      (r) => `- ${r.period}: ${r.role}${r.company ? `, ${r.company}` : ''}. ${r.desc ?? ''}`.trim()
    ),
    '',
    '## Other languages',
    '',
    `- [Accueil en français](${homeUrl('fr')})`,
    ...SERVICES.map((s) => `- [${s.text.fr.title}](${serviceUrl('fr', s.slug)})`),
    ...CASE_STUDIES.map((c) => `- [${c.text.fr.title}](${studyUrl('fr', c.slug)})`),
    `- [الصفحة الرئيسية بالعربية](${homeUrl('ar')})`,
    ...SERVICES.map((s) => `- [${s.text.ar.title}](${serviceUrl('ar', s.slug)})`),
    ...CASE_STUDIES.map((c) => `- [${c.text.ar.title}](${studyUrl('ar', c.slug)})`),
    '',
    '## Optional',
    '',
    `- [Sitemap](${SITE_URL}sitemap.xml)`,
    `- [CV (English, PDF)](${SITE_URL}cv/Mohamed-Amine-Gharrab-CV-EN.pdf)`,
    `- [CV (French, PDF)](${SITE_URL}cv/Mohamed-Amine-Gharrab-CV-FR.pdf)`,
    '',
  ];
  return lines.join('\n');
};

const serviceAlternates = (slug: string): Alternate[] => [
  ...LANGS.map(({ lng }) => ({ hreflang: lng, href: serviceUrl(lng, slug) })),
  { hreflang: 'x-default', href: serviceUrl('en', slug) },
];

const serviceJsonLd = (service: Service, lng: CaseStudyLang, sectionName: string, homeName: string) => {
  const t = service.text[lng];
  const url = serviceUrl(lng, service.slug);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: t.title,
        description: t.metaDescription,
        url,
        inLanguage: lng,
        about: { '@id': `${SITE_URL}#person` },
        mainEntity: { '@id': `${url}#service` },
        keywords: service.tools.join(', '),
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: t.title,
        description: t.metaDescription,
        url,
        provider: { '@id': `${SITE_URL}#person` },
        areaServed: [
          { '@type': 'City', name: 'Casablanca' },
          { '@type': 'Country', name: 'Morocco' },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: homeName, item: homeUrl(lng) },
          { '@type': 'ListItem', position: 2, name: sectionName, item: `${homeUrl(lng)}#services` },
          { '@type': 'ListItem', position: 3, name: t.title, item: url },
        ],
      },
    ],
  };
};

const studyAlternates = (slug: string): Alternate[] => [
  ...LANGS.map(({ lng }) => ({ hreflang: lng, href: studyUrl(lng, slug) })),
  { hreflang: 'x-default', href: studyUrl('en', slug) },
];

const videoJsonLd = (video: CaseStudyVideo, t: CaseStudyText, lng: CaseStudyLang, url: string) => ({
  '@type': 'VideoObject',
  '@id': `${url}#video`,
  name: t.title,
  description: t.metaDescription,
  thumbnailUrl: abs(video.poster),
  uploadDate: videoDate(video.uploadDate),
  duration: isoDuration(video.duration),
  contentUrl: abs(video.src),
  width: video.width,
  height: video.height,
  inLanguage: lng,
  author: { '@id': `${SITE_URL}#person` },
});

const studyJsonLd = (study: CaseStudy, lng: CaseStudyLang, sectionName: string, homeName: string, modified: string) => {
  const t = study.text[lng];
  const url = studyUrl(lng, study.slug);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: t.title,
        description: t.metaDescription,
        inLanguage: lng,
        datePublished: study.published,
        dateModified: modified,
        image: study.video ? abs(study.video.poster) : SHARE_IMAGE,
        mainEntityOfPage: url,
        author: { '@id': `${SITE_URL}#person` },
        publisher: { '@id': `${SITE_URL}#person` },
        ...(study.video ? { video: { '@id': `${url}#video` } } : {}),
      },
      ...(study.video ? [videoJsonLd(study.video, t, lng, url)] : []),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: homeName, item: homeUrl(lng) },
          { '@type': 'ListItem', position: 2, name: sectionName, item: `${homeUrl(lng)}#projects` },
          { '@type': 'ListItem', position: 3, name: t.title, item: url },
        ],
      },
    ],
  };
};

type SitemapVideo = { video: CaseStudyVideo; title: string; description: string };
type SitemapEntry = { url: string; alternates: Alternate[]; lastmod: string; video?: SitemapVideo };

const sitemapVideo = ({ video, title, description }: SitemapVideo) => [
  '    <video:video>',
  `      <video:thumbnail_loc>${abs(video.poster)}</video:thumbnail_loc>`,
  `      <video:title>${esc(title)}</video:title>`,
  `      <video:description>${esc(description)}</video:description>`,
  `      <video:content_loc>${abs(video.src)}</video:content_loc>`,
  `      <video:duration>${Math.round(video.duration)}</video:duration>`,
  `      <video:publication_date>${videoDate(video.uploadDate)}</video:publication_date>`,
  '      <video:family_friendly>yes</video:family_friendly>',
  '    </video:video>',
];

const sitemap = (entries: SitemapEntry[]) =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">',
    '  <!-- Generated at build time by build/pagesPlugin.ts -->',
    ...entries.map((e) =>
      [
        '  <url>',
        `    <loc>${e.url}</loc>`,
        `    <lastmod>${e.lastmod}</lastmod>`,
        ...e.alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`),
        ...(e.video ? sitemapVideo(e.video) : []),
        '  </url>',
      ].join('\n')
    ),
    '</urlset>',
    '',
  ].join('\n');

/** The next two case studies, in home-page order (same rule as relatedCaseStudies in the app). */
const relatedOf = (slug: string) => {
  const relevant = new Set(SERVICES.filter((service) => service.caseStudies.includes(slug)).flatMap((service) => service.caseStudies));
  const index = CASE_STUDIES.findIndex((study) => study.slug === slug);
  const explicit = (CASE_STUDIES[index]?.relatedSlugs ?? []).flatMap((relatedSlug) => CASE_STUDIES.filter((study) => study.slug === relatedSlug));
  const fallback = [1, 2].map((offset) => CASE_STUDIES[(index + offset) % CASE_STUDIES.length]);
  return [...explicit, ...CASE_STUDIES.filter((study) => study.slug !== slug && relevant.has(study.slug)), ...fallback]
    .filter((study, i, studies) => studies.findIndex((candidate) => candidate.slug === study.slug) === i).slice(0, 2);
};

/**
 * Old addresses of the expertise pages (they were published under /services/ before being
 * renamed): a tiny page that sends visitors and search engines straight to the new address.
 * GitHub Pages has no server-side redirects; Google treats an immediate meta refresh with a
 * canonical link as a permanent redirect.
 */
const oldServicePath = (lng: string, slug: string) => (lng === 'fr' || lng === 'ar' ? `/${lng}/services/${slug}/` : `/services/${slug}/`);
const redirectHtml = (lng: string, target: string) =>
  [
    '<!doctype html>',
    `<html lang="${lng}">`,
    '<head>',
    '<meta charset="utf-8" />',
    `<link rel="canonical" href="${target}" />`,
    `<meta http-equiv="refresh" content="0; url=${target}" />`,
    `<title>${target}</title>`,
    '</head>',
    `<body><a href="${target}">${target}</a></body>`,
    '</html>',
    '',
  ].join('\n');

export function pagesPlugin(): Plugin {
  let outDir = 'dist';
  return {
    name: 'site-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      let source = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      // Start the detected locale download before the application bundle discovers it.
      const localeAssets = Object.fromEntries(fs.readdirSync(path.join(outDir, 'assets'))
        .flatMap((file) => /^(fr|ar|es|it|ru|hi)-[^/]+\.js$/.test(file) ? [[file.split('-')[0], `/assets/${file}`]] : []));
      const localePreload = `<script>(function(){try{var assets=${JSON.stringify(localeAssets)};var segment=location.pathname.split('/')[1];var lng=['fr','ar'].includes(segment)?segment:(localStorage.getItem('mag-lang')||navigator.language||'en').split('-')[0];if(assets[lng]){var link=document.createElement('link');link.rel='modulepreload';link.href=assets[lng];document.head.appendChild(link);}}catch(e){}})();</script>`;
      source = source.replace('</head>', `${localePreload}</head>`);

      const locales = Object.fromEntries(
        LANGS.map(({ lng }) => [lng, JSON.parse(fs.readFileSync(path.resolve(__dirname, `../src/i18n/locales/${lng}.json`), 'utf8'))])
      );
      const today = new Date().toISOString().slice(0, 10);

      // Home pages in French and Arabic, and the English one (the built index.html itself) with
      // its content added. Every other page below is built from the untouched `source`.
      for (const { lng, ogLocale, dir } of LANGS) {
        const { title, description } = locales[lng].hero.meta as { title: string; description: string };
        write(
          outDir,
          pathFor(lng),
          renderPage(source, { lng, dir, ogLocale, url: homeUrl(lng), title, description, body: homeHtml(lng, dir, locales[lng]) })
        );
      }
      const homeAlternates: Alternate[] = [
        ...LANGS.map(({ lng }) => ({ hreflang: lng, href: homeUrl(lng) })),
        { hreflang: 'x-default', href: homeUrl('en') },
      ];
      const entries: SitemapEntry[] = LANGS.map(({ lng }) => ({ url: homeUrl(lng), alternates: homeAlternates, lastmod: today }));

      // Case studies, one page per language.
      for (const study of CASE_STUDIES) {
        const modified = studyModified(study);
        for (const { lng, ogLocale, dir } of LANGS) {
          const t = study.text[lng];
          const url = studyUrl(lng, study.slug);
          write(
            outDir,
            caseStudyPath(lng, study.slug),
            renderPage(source, {
              lng,
              dir,
              ogLocale,
              url,
              title: t.metaTitle,
              description: t.metaDescription,
              alternates: studyAlternates(study.slug),
              ogType: 'article',
              jsonLd: studyJsonLd(study, lng, locales[lng].bonus.caseStudies.title, locales[lng].caseStudyPage.home, modified),
              body: articleHtml(
                study,
                relatedOf(study.slug).map((r) => ({ href: caseStudyPath(lng, r.slug), title: r.text[lng].title })),
                lng,
                dir,
                locales[lng]
              ),
            })
          );
          entries.push({
            url,
            alternates: studyAlternates(study.slug),
            lastmod: modified,
            video: study.video && { video: study.video, title: t.title, description: t.metaDescription },
          });
        }
      }

      // Services, one page per language.
      for (const service of SERVICES) {
        const modified = serviceModified(service);
        for (const { lng, ogLocale, dir } of LANGS) {
          const t = service.text[lng];
          const url = serviceUrl(lng, service.slug);
          const examples = service.caseStudies
            .map((slug) => CASE_STUDIES.find((c) => c.slug === slug))
            .filter((c): c is CaseStudy => Boolean(c))
            .map((c) => ({ href: caseStudyPath(lng, c.slug), title: c.text[lng].title }));
          write(
            outDir,
            servicePath(lng, service.slug),
            renderPage(source, {
              lng,
              dir,
              ogLocale,
              url,
              title: t.metaTitle,
              description: t.metaDescription,
              alternates: serviceAlternates(service.slug),
              jsonLd: serviceJsonLd(service, lng, locales[lng].services.title, locales[lng].caseStudyPage.home),
              body: serviceHtml(service, examples, lng, dir, locales[lng]),
            })
          );
          entries.push({ url, alternates: serviceAlternates(service.slug), lastmod: modified });
        }
      }

      // Redirects from the old /services/ addresses.
      for (const service of SERVICES) {
        for (const { lng } of LANGS) write(outDir, oldServicePath(lng, service.slug), redirectHtml(lng, serviceUrl(lng, service.slug)));
      }

      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap(entries));
      fs.writeFileSync(path.join(outDir, 'llms.txt'), llmsTxt(locales.en));

      // GitHub Pages serves 404.html (with a 404 status) for unknown addresses: give it the app,
      // which renders its own 404 page in the visitor's language. Kept out of search results.
      const notFound = source.replace('<head>', '<head>\n    <meta name="robots" content="noindex" />');
      if (notFound === source) throw new Error('pages: no <head> in index.html');
      fs.writeFileSync(path.join(outDir, '404.html'), notFound);
    },
  };
}
