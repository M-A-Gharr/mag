// A case study on its own page: breadcrumb, summary, the story section by section, the result
// and a call to action. Its HTML, meta tags and structured data are also written at build time
// (vite.config.ts), so crawlers that do not run JavaScript read the same text.
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, ChevronRight, Clock, Trophy } from 'lucide-react';
import '@/i18n/config';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SectionLink from '@/components/SectionLink';
import ArticleReveal from '@/components/ArticleReveal';
import { CASE_STUDY_PAGES, caseStudyLang, loadCaseStudy, loadedCaseStudy, relatedCaseStudies, type CaseStudy } from '@/content/caseStudies';
import { caseStudyPath, pathFor, servicePath, SITE_URL } from '@/i18n/paths';
import { servicesForCaseStudy } from '@/content/services';
import NotFound from './NotFound';
import { conversionCopy } from '@/content/conversion';
import ContextualContact from '@/components/ContextualContact';
import ProjectVideo from '@/components/ProjectVideo';

const OG_LOCALES: Record<string, string> = { en: 'en_US', fr: 'fr_FR', ar: 'ar_MA' };

/** 116 → "1:56" */
const formatDuration = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, '0')}`;

const setMeta = (selector: string, value: string) =>
  document.head.querySelector(selector)?.setAttribute(selector.startsWith('link') ? 'href' : 'content', value);

const CaseStudyPage = () => {
  const { slug = '' } = useParams();
  const { t, i18n } = useTranslation();
  const entry = CASE_STUDY_PAGES.find((p) => p.slug === slug);
  // Already downloaded on a first visit (src/preload.ts): rendered on the first frame.
  const [study, setStudy] = useState<CaseStudy | null>(() => loadedCaseStudy(slug));

  useEffect(() => {
    window.scrollTo(0, 0);
    let cancelled = false;
    const cached = loadedCaseStudy(slug);
    setStudy(cached);
    if (!cached) loadCaseStudy(slug).then((s) => { if (!cancelled) setStudy(s); });
    return () => { cancelled = true; };
  }, [slug]);

  const lang = caseStudyLang(i18n.language);
  const text = study?.text[lang];
  const rtl = lang === 'ar';
  const compact = !!text?.highlights;
  const mobileCommerce = slug === 'prestashop-mobile-app';

  // Title, description, canonical and share tags of this page, in the current language.
  useEffect(() => {
    if (!text) return;
    const url = `${SITE_URL}${caseStudyPath(lang, slug).slice(1)}`;
    document.documentElement.lang = lang;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.title = text.metaTitle;
    setMeta('meta[name="description"]', text.metaDescription);
    setMeta('link[rel="canonical"]', url);
    setMeta('meta[property="og:url"]', url);
    setMeta('meta[property="og:title"]', text.metaTitle);
    setMeta('meta[property="og:description"]', text.metaDescription);
    setMeta('meta[property="og:locale"]', OG_LOCALES[lang]);
    setMeta('meta[property="og:type"]', 'article');
    setMeta('meta[name="twitter:title"]', text.metaTitle);
    setMeta('meta[name="twitter:description"]', text.metaDescription);
  }, [text, lang, rtl, slug]);

  if (!entry) return <NotFound />;

  // Short sector and result of every case study, from the home page cards (all 7 languages).
  const cardsRaw = t('bonus.caseStudies.items', { returnObjects: true });
  const cards = Array.isArray(cardsRaw) ? (cardsRaw as { projectId: number; sector: string; result: string }[]) : [];
  const relevantServices = servicesForCaseStudy(slug);
  const relevantSlugs = new Set(relevantServices.flatMap((service) => service.caseStudies));
  const explicitRelated = (study?.relatedSlugs ?? []).flatMap((relatedSlug) => CASE_STUDY_PAGES.filter((page) => page.slug === relatedSlug));
  const related = [...explicitRelated, ...CASE_STUDY_PAGES.filter((page) => page.slug !== slug && relevantSlugs.has(page.slug)), ...relatedCaseStudies(slug)]
    .filter((page, index, pages) => pages.findIndex((candidate) => candidate.slug === page.slug) === index).slice(0, 2);

  const raw = study ? t(`projects.items.${study.projectId}.technologies`, { returnObjects: true }) : [];
  const technologies = Array.isArray(raw) ? (raw as string[]) : [];

  const presentationImage = !study?.video && study?.image && (
    <figure className="relative mt-10">
      <div aria-hidden className="pointer-events-none absolute -inset-4 -z-10 rounded-[1.75rem] bg-gradient-to-br from-[#261bfb]/25 via-[#9b87f5]/15 to-transparent blur-2xl" />
      <div className="rounded-2xl border border-[#483dfb]/20 bg-background/40 p-1.5 shadow-2xl shadow-[#483dfb]/10 backdrop-blur-sm md:p-2">
        <img src={study.image.src} srcSet={study.image.srcSet} sizes="(min-width: 768px) 736px, 100vw" width={study.image.width} height={study.image.height}
          alt={text?.imageAlt ?? ''} fetchPriority="high" decoding="async" className="h-auto w-full rounded-xl" />
      </div>
    </figure>
  );

  const presentationVideo = (
    study?.video && (
      <figure className="relative mt-10">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-4 -z-10 rounded-[1.75rem] bg-gradient-to-br from-[#261bfb]/25 via-[#9b87f5]/15 to-transparent blur-2xl"
        />
        <div className={`rounded-2xl border border-[#483dfb]/20 bg-background/40 p-1.5 shadow-2xl shadow-[#483dfb]/10 backdrop-blur-sm md:p-2 ${study.video.height > study.video.width ? 'mx-auto max-w-[356px] md:max-w-[360px]' : ''}`}>
          <ProjectVideo
            src={study.video.src}
            poster={study.video.poster}
            portrait={study.video.height > study.video.width}
            label={t('projects.videoOf', { title: t(`projects.items.${study.projectId}.title`) })}
            playLabel={t('projects.playVideo')}
          />
        </div>
        <figcaption className={`mt-3 flex items-center gap-2 px-1 text-sm text-muted-foreground ${study.video.height > study.video.width ? 'justify-center' : ''}`}>
          <Clock className="h-4 w-4 text-[#483dfb] dark:text-[#9b87f5]" aria-hidden />
          <span>{t('caseStudyPage.video')}</span>
          <span aria-hidden>·</span>
          <span dir="ltr">{formatDuration(study.video.duration)}</span>
        </figcaption>
        {text?.mediaCaption && <p className="mt-2 px-1 text-sm leading-relaxed text-muted-foreground">{text.mediaCaption}</p>}
      </figure>
              )
  );

  return (
    <div className="relative min-h-screen bg-background text-foreground" dir={rtl ? 'rtl' : 'ltr'}>
      <Header />
      <main>
        <article key={`${slug}:${lang}`} className={`mx-auto ${mobileCommerce ? 'max-w-5xl' : 'max-w-3xl'} px-4 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-32`}>
          {!text ? (
            <div className="space-y-4" aria-busy="true">
              <div className="h-4 w-48 animate-pulse rounded bg-secondary/40" />
              <div className="h-12 w-3/4 animate-pulse rounded bg-secondary/40" />
              <div className="h-24 animate-pulse rounded-2xl bg-secondary/30" />
            </div>
          ) : (
            <>
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
                <ol className="flex flex-wrap items-center gap-1.5">
                  <li>
                    <a href={pathFor(i18n.language)} className="hover:text-[#483dfb]">
                      {t('caseStudyPage.home')}
                    </a>
                  </li>
                  <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
                  <li>
                    <SectionLink to="projects" className="hover:text-[#483dfb]">
                      {t('bonus.caseStudies.title')}
                    </SectionLink>
                  </li>
                  <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden />
                  <li aria-current="page" className="text-foreground/80">
                    {t(`projects.items.${entry.projectId}.title`)}
                  </li>
                </ol>
              </nav>

              {/* Not animated: the same markup is prerendered (build/pagesPlugin.ts) and shown before the app loads */}
              <div>
                <span className="rounded-full bg-[#483dfb]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#483dfb] dark:text-[#9b87f5]">
                  {text.sector}
                </span>
                {study?.comingSoon && !text.status && (
                  <span className="ms-2 rounded-full bg-[#483dfb] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                    {t('projects.comingSoon')}
                  </span>
                )}
                <h1 className="mt-5 text-3xl font-bold leading-tight md:text-5xl">{text.title}</h1>
              </div>

              {compact && <p className="mt-4 text-lg leading-relaxed text-foreground/80">{text.lead}</p>}
              {study?.professionalRole && <p lang="en" dir="ltr" className="mt-4 text-sm font-semibold text-[#483dfb] dark:text-[#9b87f5]">{study.professionalRole}</p>}
              {text.status && <p className="mt-4 rounded-lg border border-border bg-secondary/20 px-4 py-3 text-sm text-muted-foreground">{text.status}</p>}
              {text.delivery && <p className="mt-3 text-sm leading-relaxed text-muted-foreground"><strong className="font-semibold text-foreground">{t('caseStudyPage.role')} : </strong>{text.delivery}</p>}
              {presentationVideo}
              {presentationImage}
              {!compact && <p className="mt-6 text-lg leading-relaxed text-foreground/80 md:text-xl">{text.lead}</p>}
              {text.highlights && (
                <ul className="mt-5 grid gap-3 sm:grid-cols-3" aria-label={t('caseStudyPage.highlights')}>
                  {text.highlights.map((item) => <li key={item} className="rounded-xl border border-border bg-secondary/20 p-4 text-sm leading-relaxed">{item}</li>)}
                </ul>
              )}
              <ContextualContact topic={`project:${slug}`} compact />

              {/* At a glance */}
              {!compact && <ArticleReveal delay={0.1} className="panel mt-10 grid gap-6 p-6 md:grid-cols-3 md:p-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t('caseStudyPage.sector')}</p>
                  <p className="mt-1.5 font-medium">{text.sector}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t('caseStudyPage.mission')}</p>
                  <p className="mt-1.5 font-medium">{text.brief.mission}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t('caseStudyPage.result')}</p>
                  <p className="mt-1.5 font-medium text-[#483dfb] dark:text-[#9b87f5]">{text.brief.result}</p>
                </div>
                {relevantServices.length > 0 && (
                  <div className="md:col-span-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{conversionCopy[lang].related}</p>
                    <div className="mt-2 flex flex-wrap gap-4">
                      {relevantServices.map((service) => (
                        <Link key={service.slug} to={servicePath(i18n.language, service.slug)} className="inline-flex items-center gap-1 font-medium text-[#483dfb] underline-offset-4 hover:underline dark:text-[#9b87f5]">
                          {t(`about.services.${service.key}.title`)}
                          <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
                {technologies.length > 0 && (
                  <div className="md:col-span-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t('projects.technologies')}</p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {technologies.map((tech, i) => (
                        <li key={i} className="rounded-full border border-border bg-background/60 px-3 py-1 text-sm">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </ArticleReveal>}

              {/* Short reveals keep the reading pace independent of section length. */}
              <div className="mt-14 space-y-12">
                {text.technical && (
                  <details open={mobileCommerce || !compact} className="rounded-xl border border-border p-5">
                    <summary className="cursor-pointer font-semibold">{text.technical.heading}</summary>
                    <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                      {text.technical.groups.map((group, index) => (
                        <ArticleReveal key={group.heading} delay={(index % 2) * 0.08} className="panel p-5 md:p-6">
                          <dt className="font-semibold text-[#483dfb] dark:text-[#9b87f5]">{group.heading}</dt>
                          <dd className="mt-3 leading-relaxed text-foreground/85">{group.text}</dd>
                        </ArticleReveal>
                      ))}
                    </dl>
                  </details>
                )}
                {text.sections.map((section, s) => (
                  <section key={s} className={mobileCommerce ? "border-t border-border pt-8 md:pt-12" : undefined}>
                    {mobileCommerce && <span aria-hidden className="mb-3 block font-mono text-sm text-[#483dfb] dark:text-[#9b87f5]">{String(s + 1).padStart(2, '0')}</span>}
                    <ArticleReveal as="h2" className="text-2xl font-semibold md:text-3xl">{section.heading}</ArticleReveal>
                    {section.paragraphs?.map((p, i) => (
                      <ArticleReveal as="p" key={i} className="mt-4 text-lg leading-relaxed text-foreground/85">
                        {p}
                      </ArticleReveal>
                    ))}
                    {section.architecture && (
                      <figure className="mt-6 rounded-2xl border border-[#483dfb]/25 bg-gradient-to-br from-[#483dfb]/10 to-background p-5 md:p-8">
                        <div className="grid gap-4 sm:grid-cols-2">
                          {section.architecture.nodes.map((node) => (
                            <div key={node} className="rounded-xl border border-border bg-background p-5 text-center font-semibold">{node}</div>
                          ))}
                        </div>
                        <p className="mt-4 text-center text-sm text-muted-foreground">{section.architecture.shared}</p>
                        {[section.architecture.module, section.architecture.central, section.architecture.pos].map((node, index) => (
                          <div key={node}>
                            <div aria-hidden="true" className="py-2 text-center text-2xl text-[#483dfb] dark:text-[#9b87f5]">↕</div>
                            <div className={`mx-auto max-w-xl rounded-xl border p-5 text-center font-medium ${index === 0 ? 'border-[#483dfb]/40 bg-[#483dfb]/10' : 'border-border bg-background'}`}>{node}</div>
                          </div>
                        ))}
                        <figcaption className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">{section.architecture.scan}</figcaption>
                      </figure>
                    )}
                    {section.contributions && (
                      <div className="mt-6 overflow-x-auto rounded-xl border border-border">
                        <table className="w-full text-start text-sm md:text-base">
                          <thead className="bg-secondary/30"><tr>{section.contributions.headers.map((header) => <th key={header} scope="col" className="p-4 text-start font-semibold">{header}</th>)}</tr></thead>
                          <tbody>{section.contributions.rows.map(([domain, contribution]) => (
                            <tr key={domain} className="border-t border-border">
                              <th scope="row" className="p-4 text-start align-top font-semibold text-[#483dfb] dark:text-[#9b87f5]">{domain}</th>
                              <td className="p-4 leading-relaxed text-foreground/85">{contribution}</td>
                            </tr>
                          ))}</tbody>
                        </table>
                      </div>
                    )}
                    {section.list && (
                      <ul className={mobileCommerce ? "mt-6 grid gap-3 sm:grid-cols-2" : "mt-4 space-y-2"}>
                        {section.list.map((item, i) => (
                          <li key={i} className={`flex gap-3 text-lg leading-relaxed text-foreground/85 ${mobileCommerce ? 'rounded-xl border border-border bg-secondary/20 p-5' : ''}`}>
                            <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#483dfb]" aria-hidden />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                    {section.steps && (
                      <ol className="mt-6 space-y-8">
                        {section.steps.map((step, i) => (
                          <ArticleReveal as="li" key={i} className="relative ps-14">
                            <span
                              aria-hidden
                              className="absolute start-0 top-0 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#261bfb] to-[#9b87f5] text-sm font-semibold text-white"
                            >
                              {i + 1}
                            </span>
                            <h3 className="text-xl font-semibold leading-snug">{step.heading}</h3>
                            {step.paragraphs.map((p, j) => (
                              <p key={j} className="mt-3 text-lg leading-relaxed text-foreground/85">
                                {p}
                              </p>
                            ))}
                          </ArticleReveal>
                        ))}
                      </ol>
                    )}
                  </section>
                ))}
              </div>

              {study?.secondaryVideo && text.secondaryVideoTitle && (
                <section className="mt-12">
                  <h2 className="mb-5 text-2xl font-semibold">{text.secondaryVideoTitle}</h2>
                  <ProjectVideo src={study.secondaryVideo.src} poster={study.secondaryVideo.poster} label={text.secondaryVideoTitle} playLabel={t('projects.playVideo')} />
                  <p className="mt-3 text-sm text-muted-foreground">{formatDuration(study.secondaryVideo.duration)}</p>
                </section>
              )}

              {/* Result */}
              <ArticleReveal className="mt-14 rounded-2xl border border-[#483dfb]/25 bg-gradient-to-br from-[#483dfb]/10 to-[#9b87f5]/5 p-6 md:p-8">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#483dfb] dark:text-[#9b87f5]">
                  <Trophy className="h-4 w-4" aria-hidden />
                  {text.resultHeading ? <h2>{text.resultHeading}</h2> : t('bonus.caseStudies.result')}
                </div>
                <p className="text-lg font-medium leading-relaxed md:text-xl">{text.result}</p>
              </ArticleReveal>

              {compact && relevantServices.length > 0 && (
                <nav aria-label={conversionCopy[lang].related} className="mt-8">
                  <h2 className="text-lg font-semibold">{conversionCopy[lang].related}</h2>
                  <ul className="mt-3 flex flex-wrap gap-4">
                    {relevantServices.map((service) => (
                      <li key={service.slug}><Link to={servicePath(i18n.language, service.slug)} className="font-medium text-[#483dfb] underline underline-offset-4 dark:text-[#9b87f5]">{t(`about.services.${service.key}.title`)}</Link></li>
                    ))}
                  </ul>
                </nav>
              )}
              <ContextualContact topic={`project:${slug}`} />
              {/* Other case studies: the internal links between the case study pages */}
              <nav aria-labelledby="related-title" className="mt-16">
                <ArticleReveal as="h2" id="related-title" className="mb-5 text-xl font-semibold">
                  {t('caseStudyPage.related')}
                </ArticleReveal>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {related.map((page, index) => {
                    const card = cards.find((c) => c.projectId === page.projectId);
                    return (
                      <ArticleReveal as="li" key={page.slug} delay={(index % 2) * 0.08}>
                        <Link
                          to={caseStudyPath(i18n.language, page.slug)}
                          className="panel card-lift group flex h-full flex-col p-5 transition-[border-color,box-shadow,transform] duration-300 motion-reduce:transition-none hover:shadow-lg hover:shadow-[#483dfb]/5 hover:border-[#483dfb]/40"
                        >
                          {card && (
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#483dfb] dark:text-[#9b87f5]">
                              {card.sector}
                            </span>
                          )}
                          <span className="mt-2 font-semibold leading-snug">{t(`projects.items.${page.projectId}.title`)}</span>
                          {card && <span className="mt-2 line-clamp-3 text-sm text-muted-foreground">{card.result}</span>}
                          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#483dfb] dark:text-[#9b87f5]">
                            {t('caseStudyPage.readFull')}
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" aria-hidden />
                          </span>
                        </Link>
                      </ArticleReveal>
                    );
                  })}
                </ul>
              </nav>
            </>
          )}
        </article>
      </main>
      {/* Footer only once the content is in: shown under the short skeleton, it would jump down (layout shift) */}
      {text && <Footer />}
    </div>
  );
};

export default CaseStudyPage;
