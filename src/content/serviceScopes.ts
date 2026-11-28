import type { Service } from './services/types';
import type { CaseStudyLang } from './caseStudies/types';

type Scope = { title: string; text: string; keys: Service['key'][] };
export const serviceScopes: Record<CaseStudyLang, { title: string; intro: string; note: string; items: Scope[] }> = {
  fr: {
    title: 'À quel stade est votre projet ?',
    intro: 'Un nouveau besoin, un outil à reprendre ou une équipe à accompagner : voici comment je peux intervenir.',
    note: 'Le périmètre, les livrables et le suivi sont définis avant le démarrage. Pour un existant, une première analyse précise les interventions possibles. La maintenance fait l’objet d’un accord distinct.',
    items: [
      { title: 'Créer', text: 'Concevoir et développer un site, une boutique, une application métier ou un produit IA, du cadrage à la mise en production.', keys: ['webapps', 'ai', 'ecommerce'] },
      { title: 'Reprendre et faire évoluer', text: 'Analyser un site ou une application existante, corriger les points bloquants, ajouter des fonctionnalités ou préparer une refonte et une migration.', keys: ['webapps', 'ecommerce'] },
      { title: 'Intégrer', text: 'Relier vos outils, données et services : CRM, ERP, API, imports de fichiers ou fonctions IA dans un parcours existant.', keys: ['webapps', 'ai', 'ecommerce'] },
      { title: 'Former et accompagner', text: 'Partir des tâches réelles des équipes pour concevoir des supports, des ateliers Claude et des Skills réutilisables.', keys: ['ai'] },
      { title: 'Maintenir', text: 'Assurer les corrections, mises à jour et évolutions convenues de votre boutique. Les interventions et modalités de suivi sont cadrées ensemble.', keys: ['ecommerce'] },
    ],
  },
  en: {
    title: 'Where is your project today?',
    intro: 'A new need, an existing tool or a team to support: here is how I can help.',
    note: 'Scope, deliverables and follow-up are agreed before work begins. Existing systems need an initial review to define feasible changes. Maintenance is covered by a separate agreement.',
    items: [
      { title: 'Create', text: 'Design and build a website, store, business application or AI product, from scoping to production.', keys: ['webapps', 'ai', 'ecommerce'] },
      { title: 'Take over and improve', text: 'Review an existing site or application, resolve blockers, add features or prepare a redesign and migration.', keys: ['webapps', 'ecommerce'] },
      { title: 'Integrate', text: 'Connect tools, data and services: CRM, ERP, APIs, file imports or AI features within existing workflows.', keys: ['webapps', 'ai', 'ecommerce'] },
      { title: 'Train and support', text: 'Use real team tasks to design learning materials, Claude workshops and reusable Skills.', keys: ['ai'] },
      { title: 'Maintain', text: 'Handle agreed fixes, updates and improvements to your store, with a defined scope and follow-up arrangements.', keys: ['ecommerce'] },
    ],
  },
  ar: {
    title: 'في أي مرحلة يوجد مشروعكم؟',
    intro: 'احتياج جديد أو أداة قائمة أو فريق يحتاج للمواكبة: هذه مجالات تدخلي.',
    note: 'نحدد النطاق والمخرجات والمتابعة قبل البدء. تتطلب الأنظمة القائمة تحليلًا أوليًا لتحديد التغييرات الممكنة. تخضع الصيانة لاتفاق مستقل.',
    items: [
      { title: 'الإنشاء', text: 'تصميم وتطوير موقع أو متجر أو تطبيق مهني أو منتج ذكاء اصطناعي، من تحديد النطاق إلى الإنتاج.', keys: ['webapps', 'ai', 'ecommerce'] },
      { title: 'استلام القائم وتطويره', text: 'تحليل موقع أو تطبيق قائم ومعالجة العوائق وإضافة وظائف أو إعداد إعادة التصميم والترحيل.', keys: ['webapps', 'ecommerce'] },
      { title: 'التكامل', text: 'ربط الأدوات والبيانات والخدمات: CRM وERP وواجهات API واستيراد الملفات أو وظائف الذكاء الاصطناعي.', keys: ['webapps', 'ai', 'ecommerce'] },
      { title: 'التدريب والمواكبة', text: 'الانطلاق من مهام الفرق الفعلية لتصميم مواد تدريب وورش Claude ومهارات قابلة لإعادة الاستخدام.', keys: ['ai'] },
      { title: 'الصيانة', text: 'تنفيذ الإصلاحات والتحديثات والتطويرات المتفق عليها للمتجر، بنطاق وآليات متابعة محددة.', keys: ['ecommerce'] },
    ],
  },
};
