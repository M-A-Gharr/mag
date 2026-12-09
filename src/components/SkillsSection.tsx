
import { useTranslation } from 'react-i18next';
import { Code, Database, Layout, Lightbulb, ShoppingCart, Bot } from 'lucide-react';
import { lazy, Suspense, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { caseStudyPath } from '@/i18n/paths';
import { motion, useInView, useReducedMotion } from 'framer-motion';
const SkillConstellation = lazy(() => import('./SkillConstellation'));
import { EASE_OUT, Reveal, SectionHeading } from './motion';
import Certifications from './Certifications';

type Level = 'expert' | 'advanced' | 'intermediate';

type Skill = {
  id: string;
  name: string;
  level: Level;
};

// Filled segments out of 3 for each level.
const LEVEL_STEPS: Record<Level, number> = { intermediate: 1, advanced: 2, expert: 3 };

type SkillCategory = {
  id: string;
  name: string;
  icon: JSX.Element;
  skills: Skill[];
};

// Links between related skills across categories, drawn in the constellation.
const CROSS_LINKS: [string, string][] = [
  ['js', 'react'], ['ts', 'react'], ['js', 'node'], ['ts', 'node'], ['react', 'vite'], ['react', 'reactnative'], ['ts', 'reactnative'], ['reactnative', 'expo'], ['reactnative', 'prestashop'], ['react', 'tailwind'],
  ['php', 'prestashop'], ['php', 'wordpress'], ['csharp', 'aspnet'], ['aspnet', 'mssql'], ['node', 'postgres'],
  ['node', 'restapi'], ['python', 'workflow'], ['claude', 'contentgen'], ['workflow', 'processauto'],
  ['crm', 'restapi'], ['leadintel', 'react'], ['seo', 'multilingual'], ['i18n', 'multilingual'],
  ['shopify', 'seo'], ['gsc', 'seo'], ['ga', 'seo'], ['surfer', 'seo'], ['semrush', 'seo'],
  ['ga', 'gsc'], ['surfer', 'contentgen'], ['perplexity', 'claude'], ['perplexity', 'contentgen'], ['contentgen', 'seo'], ['aitraining', 'multilingual'],
];

/** One skill row: its level as a word and a 3-segment meter that fills as it scrolls into view. */
const SkillBar = ({ skill, index }: { skill: Skill; index: number }) => {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();
  const steps = LEVEL_STEPS[skill.level];
  const delay = 0.15 + index * 0.07;
  const label = t(`skills.levels.${skill.level}`);

  return (
    <div ref={ref} className="flex items-center justify-between gap-4">
      <span className="min-w-0 text-sm font-medium">{skill.name}</span>
      <div className="flex shrink-0 items-center gap-3" role="img" aria-label={`${skill.name}: ${label}`}>
        <motion.span
          aria-hidden
          className={`text-xs font-medium ${skill.level === 'expert' ? 'text-[#483dfb] dark:text-[#9b87f5]' : 'text-muted-foreground'}`}
          initial={{ opacity: 0, x: -6 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: reduce ? 0 : 0.5, ease: EASE_OUT, delay: reduce ? 0 : delay + 0.35 }}
        >
          {label}
        </motion.span>
        <span aria-hidden className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <span key={i} className="relative h-2 w-5 overflow-hidden rounded-full bg-secondary/60 sm:w-6">
              {i < steps && (
                <motion.span
                  className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-[#483dfb] to-[#9b87f5] rtl:origin-right"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: inView ? 1 : 0 }}
                  transition={{ duration: reduce ? 0 : 0.45, ease: EASE_OUT, delay: reduce ? 0 : delay + i * 0.14 }}
                />
              )}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
};

const SkillsSection = () => {
  const { t, i18n } = useTranslation();
  const [expanded, setExpanded] = useState(false);
  // The skills map is shown first on tablets and desktops; phones always get the levels.
  const [view, setView] = useState<'levels' | 'map'>('levels');

  const skillCategories: SkillCategory[] = [
    {
      id: 'cat-languages',
      name: t('skills.languages'),
      icon: <Code className="h-5 w-5 text-[#483dfb] dark:text-[#9b87f5]" aria-label='Languages Icon'/>,
      skills: [
        { id: 'js', name: 'JavaScript', level: 'expert' },
        { id: 'ts', name: 'TypeScript', level: 'advanced' },
        { id: 'python', name: 'Python', level: 'advanced' },
        { id: 'php', name: 'PHP', level: 'advanced' },
        { id: 'csharp', name: 'C#', level: 'advanced' },
        { id: 'java', name: 'Java', level: 'advanced' },
        { id: 'htmlcss', name: 'HTML / CSS', level: 'expert' },
      ]
    },
    {
      id: 'cat-frontend',
      name: t('skills.frontend'),
      icon: <Layout className="h-5 w-5 text-[#483dfb] dark:text-[#9b87f5]" aria-label='Frontend Icon'/>,
      skills: [
        { id: 'react', name: 'React.js', level: 'expert' },
        { id: 'vite', name: 'Vite', level: 'advanced' },
        { id: 'reactnative', name: 'React Native', level: 'advanced' },
        { id: 'expo', name: 'Expo', level: 'advanced' },
        { id: 'tailwind', name: 'Tailwind CSS', level: 'expert' },
        { id: 'responsive', name: t('skills.responsive'), level: 'expert' },
        { id: 'i18n', name: 'i18n', level: 'expert' },
        { id: 'git', name: 'Git & GitHub', level: 'expert' },
      ]
    },
    {
      id: 'cat-backend',
      name: t('skills.backend'),
      icon: <Database className="h-5 w-5 text-[#483dfb] dark:text-[#9b87f5]" aria-label='Backend Icon'/>,
      skills: [
        { id: 'node', name: 'Node.js', level: 'advanced' },
        { id: 'aspnet', name: 'ASP.NET', level: 'advanced' },
        { id: 'postgres', name: 'PostgreSQL', level: 'advanced' },
        { id: 'mssql', name: 'MSSQL', level: 'advanced' },
        { id: 'mysql', name: 'MySQL', level: 'advanced' },
      ]
    },
    {
      id: 'cat-ecommerce',
      name: t('skills.ecommerce'),
      icon: <ShoppingCart className="h-5 w-5 text-[#483dfb] dark:text-[#9b87f5]" aria-label='E-commerce Icon'/>,
      skills: [
        { id: 'prestashop', name: 'PrestaShop', level: 'expert' },
        { id: 'wordpress', name: 'WordPress', level: 'advanced' },
        { id: 'shopify', name: 'Shopify', level: 'advanced' },
        { id: 'seo', name: t('skills.seo'), level: 'advanced' },
        { id: 'gsc', name: 'Google Search Console', level: 'advanced' },
        { id: 'ga', name: 'Google Analytics', level: 'advanced' },
        { id: 'surfer', name: 'Surfer SEO', level: 'advanced' },
        { id: 'semrush', name: 'Semrush', level: 'advanced' },
      ]
    },
    {
      id: 'cat-ai',
      name: t('skills.ai'),
      icon: <Bot className="h-5 w-5 text-[#483dfb] dark:text-[#9b87f5]" aria-label='AI Icon'/>,
      skills: [
        { id: 'claude', name: 'Claude (Skills)', level: 'expert' },
        { id: 'make', name: 'Make', level: 'advanced' },
        { id: 'perplexity', name: 'Perplexity', level: 'advanced' },
        { id: 'workflow', name: t('skills.workflow'), level: 'advanced' },
        { id: 'contentgen', name: t('skills.contentGen'), level: 'advanced' },
        { id: 'aitraining', name: t('skills.aiTraining'), level: 'expert' },
      ]
    },
    {
      id: 'cat-professional',
      name: t('skills.professional'),
      icon: <Lightbulb className="h-5 w-5 text-[#483dfb] dark:text-[#9b87f5]" />,
      skills: [
        { id: 'crm', name: t('skills.crm'), level: 'advanced' },
        { id: 'leadintel', name: t('skills.leadIntel'), level: 'advanced' },
        { id: 'processauto', name: t('skills.processAutomation'), level: 'advanced' },
        { id: 'restapi', name: t('skills.restApi'), level: 'advanced' },
        { id: 'curiosity', name: t('skills.curiosity'), level: 'expert' },
        { id: 'multilingual', name: t('skills.multilingual'), level: 'expert' },
      ]
    },
  ];

  return (
    <section id="skills" className="section-container">
      <SectionHeading title={t('skills.title')} subtitle={t('skills.subtitle')} />

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        {[
          { key: 'webapps', stack: 'React · TypeScript · API', slug: 'b2b-lead-intelligence-platform' },
          { key: 'ai', stack: 'Claude · Skills · Python', slug: 'claude-team-training' },
          { key: 'ecommerce', stack: 'PrestaShop · WordPress · Shopify', slug: 'migration-woocommerce-prestashop-9' },
        ].map(({ key, stack, slug }) => <Link key={key} to={caseStudyPath(i18n.language, slug)} className="rounded-2xl border border-border p-6 transition-colors hover:border-[#483dfb]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#483dfb]">
          <h3 className="text-lg font-semibold">{t(`about.services.${key}.title`)}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{stack}</p>
          <span className="mt-5 block text-sm font-medium text-[#483dfb] dark:text-[#9b87f5]">{t('caseStudyPage.readFull')}</span>
        </Link>)}
      </div>
      <button type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls="skills-detail" className="mb-8 min-h-11 rounded-full border border-border px-5 py-2 text-sm font-medium hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#483dfb]">{t(expanded ? 'skills.hideDetails' : 'skills.showDetails')}</button>
      {expanded && <div id="skills-detail">
      {/* Tablet and up: switch between the levels and the map of how skills connect */}
      <div className="mb-8 hidden justify-center md:flex">
        <div role="group" aria-label={t('skills.title')} className="panel inline-flex gap-1 rounded-full p-1">
          {(['map', 'levels'] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={view === key}
              onClick={() => setView(key)}
              className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300 ${
                view === key ? 'text-white' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {view === key && (
                <motion.span
                  layoutId="skills-tab"
                  className="absolute inset-0 rounded-full bg-[#261bfb]"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{t(`skills.view.${key}`)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Levels: always on phones, on the second tab from tablets */}
      <div className={view === 'levels' ? 'block' : 'block md:hidden'}>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <Reveal key={category.id} delay={(index % 2) * 0.12} className="h-full">
              <div className="panel card-lift group h-full p-6">
                <div className="mb-6 flex items-center gap-3">
                  <span className="rounded-lg bg-[#483dfb]/10 p-2 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-rotate-6">
                    {category.icon}
                  </span>
                  <h3 className="text-xl font-semibold">{category.name}</h3>
                </div>
                <div className="space-y-4">
                  {category.skills.map((skill, i) => (
                    <SkillBar key={skill.id} skill={skill} index={i} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Map of how skills connect (tablet and up, first tab) */}
      {view === 'map' && (
        <div className="hidden md:block">
          <Suspense fallback={<div className="h-[560px] lg:h-[620px]" aria-busy="true" />}><SkillConstellation
            centerLabel="M.A.G"
            categories={skillCategories.map(({ id, name, skills }) => ({ id, name, skills: skills.map(({ id, name }) => ({ id, name })) }))}
            crossLinks={CROSS_LINKS}
            className="h-[560px] lg:h-[620px]"
          /></Suspense>
          <p className="mt-4 text-center text-sm text-muted-foreground">{t('skills.constellationHint')}</p>
        </div>
      )}

      </div>}
      <Certifications />
    </section>
  );
};

export default SkillsSection;
