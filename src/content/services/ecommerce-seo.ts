// Service page: e-commerce (PrestaShop, WordPress, Shopify) and SEO. "Page 10 to page 1" is
// already public on the site.
import type { Service } from './types';

const service: Service = {
  slug: 'ecommerce-seo',
  key: 'ecommerce',
  caseStudies: ['prestashop-redesign-multilingual-seo', 'prestashop-mobile-app', 'migration-woocommerce-prestashop-9', 'shopify-home-comfort-store'],
  tools: ['PrestaShop', 'WordPress', 'Shopify', 'PHP', 'Google Search Console', 'Google Analytics', 'Surfer SEO', 'Semrush'],
  text: {
    fr: {
      title: 'Refonte PrestaShop et développement e-commerce à Casablanca',
      metaTitle: 'Refonte PrestaShop à Casablanca | Développeur e-commerce',
      metaDescription:
        'Refonte de site PrestaShop à Casablanca : modules sur mesure, SEO multilingue, migration WooCommerce et intégrations ERP.',
      lead:
        'Je crée, refonds et fais évoluer des boutiques en ligne qui se chargent vite, se trouvent sur Google et restent simples à gérer au quotidien. Mon expertise PrestaShop couvre les modules sur mesure, les migrations complexes et les connexions ERP ou logiciels de gestion. J’interviens aussi sur WordPress et Shopify, en français, en anglais et en arabe.',
      audience: {
        heading: 'Les problèmes que je résous',
        items: [
          'les marques dont la boutique en ligne est peu visible sur Google ;',
          'les enseignes avec des magasins, qui veulent relier leur stock à leur site ;',
          'les boutiques qui veulent changer de plateforme sans perdre leurs clients ni leur référencement ;',
          'les sites qui doivent fonctionner en plusieurs langues, arabe compris.',
        ],
      },
      offer: {
        heading: 'Ce que je réalise',
        items: [
          'création et refonte de boutiques PrestaShop, WordPress et Shopify ;',
          'modules PrestaShop et WordPress sur mesure ;',
          'migration de plateforme, avec clients, commandes et redirections ;',
          'SEO, y compris pour les sites multilingues ;',
          "personnalisation de thèmes et amélioration de l'expérience d'achat ;",
          'maintenance, mises à jour et sécurité au quotidien.',
        ],
      },
      technicalCapabilities: {
        "heading": "Expertise PrestaShop",
        "intro": "Je développe les fonctionnalités métier de la boutique et ses échanges avec le système de gestion. Cette expertise s’appuie notamment sur une refonte multilingue avec plus de 20 modules sur mesure et une migration WooCommerce vers PrestaShop 9.",
        "groups": [
          {
            "heading": "Développement de modules sur mesure",
            "items": [
              "Modules PHP adaptés aux règles commerciales : ventes additionnelles, récompenses panier, remises par palier et suivi d’affiliation.",
              "Fonctionnalités de gestion et de vente : notifications de ventes, suivi par canal et disponibilité en magasin sur les fiches produit.",
              "Thèmes et parcours personnalisés, dont une commande sur une seule page et des blocs d’accueil modifiables."
            ]
          },
          {
            "heading": "Migrations complexes",
            "items": [
              "Reprise du catalogue, des contenus, des clients et de l’historique des commandes, notamment de WooCommerce vers PrestaShop 9.",
              "Extraction Python et imports rejouables avec essai à blanc : prévention des doublons, conservation des modifications manuelles et vérification des totaux de commandes.",
              "Redirections 301 pour les anciennes URL, tests automatisés sur ordinateur et mobile, et guides de déploiement."
            ]
          },
          {
            "heading": "Intégrations ERP et logiciels de gestion",
            "items": [
              "Connexion de la boutique aux données de gestion existantes, en fonction des exports ou interfaces disponibles.",
              "Cas réalisé : synchronisation du stock depuis l’ERP deux fois par jour, par fichiers CSV et tâches planifiées.",
              "Affichage de la disponibilité en magasin sur chaque fiche produit, pour relier le catalogue en ligne au réseau de boutiques physiques."
            ]
          }
        ]
      },
      deliverables: {
        "heading": "Ce que vous recevez",
        "intro": "Les livrables sont définis selon la prestation choisie et validés ensemble avant le développement. La maintenance et les évolutions sont cadrées séparément.",
        "items": [
          "Refonte ou module : thème ou fonctionnalité PrestaShop développés et testés selon les règles commerciales convenues.",
          "Migration : données reprises, contrôles de cohérence, correspondance des URL et redirections, avec un plan de bascule.",
          "Intégration ERP : flux défini, synchronisation configurée et contrôles des données échangées selon les interfaces disponibles.",
          "SEO et prise en main : corrections convenues de structure et de métadonnées, vérifications avant lancement et guide de gestion."
        ],
        "nextStep": {
          "heading": "Le premier échange",
          "text": "Nous faisons le point sur votre fonctionnement actuel, les utilisateurs, les outils et les contraintes. Nous définissons ensuite la prochaine étape adaptée : cadrage, prototype ou proposition de réalisation."
        }
      },
      process: {
        heading: 'Comment je travaille',
        steps: [
          { heading: 'Un état des lieux', text: "J'analyse la boutique, son référencement, ses données et ses extensions avant de proposer quoi que ce soit." },
          { heading: 'Un plan par étapes', text: 'Je fixe les priorités, découpées en étapes, avec un calendrier.' },
          { heading: 'Développer sans casser', text: 'Je travaille sur une copie de la boutique et je teste chaque changement avant la mise en ligne.' },
          { heading: 'Mise en ligne et suivi', text: 'Après la mise en ligne, je surveille le référencement et les erreurs.' },
          { heading: 'Maintenance', text: 'J’assure ensuite la maintenance, la sécurité et les évolutions de la boutique.' },
        ],
      },
    },
    en: {
      title: 'PrestaShop and e-commerce developer in Casablanca',
      metaTitle: 'PrestaShop developer and e-commerce SEO in Casablanca',
      metaDescription:
        "PrestaShop developer in Casablanca: custom modules, complex migrations, ERP and management software integrations, redesigns and multilingual SEO.",
      lead:
        'I build, redesign and improve online stores that load fast, get found on Google and stay easy to run day to day. My PrestaShop expertise covers custom modules, complex migrations and connections to ERP or management software. I also work with WordPress and Shopify, in French, English and Arabic.',
      audience: {
        heading: 'Problems I solve',
        items: [
          'brands whose online store is hard to find on Google;',
          'retailers with physical stores who want their stock connected to their website;',
          'stores that want to change platform without losing their customers or their rankings;',
          'websites that must work in several languages, Arabic included.',
        ],
      },
      offer: {
        heading: 'What I build',
        items: [
          'new PrestaShop, WordPress and Shopify stores, and redesigns;',
          'custom PrestaShop and WordPress modules;',
          'platform migrations, with customers, orders and redirects;',
          'SEO, including multilingual websites;',
          'theme customisation and a better shopping experience;',
          'day-to-day maintenance, updates and security.',
        ],
      },
      technicalCapabilities: {
        "heading": "PrestaShop expertise",
        "intro": "I build store-specific business features and connect them to existing management systems. This work includes a multilingual redesign with more than 20 custom modules and a WooCommerce-to-PrestaShop 9 migration.",
        "groups": [
          {
            "heading": "Custom module development",
            "items": [
              "PHP modules tailored to commercial rules: upselling, cart rewards, tiered discounts and affiliate tracking.",
              "Sales and management features: sales notifications, channel tracking and in-store availability on product pages.",
              "Custom themes and purchase journeys, including one-page checkout and editable homepage blocks."
            ]
          },
          {
            "heading": "Complex migrations",
            "items": [
              "Transfer of catalogues, content, customers and order history, including WooCommerce to PrestaShop 9.",
              "Python extraction and repeatable imports with dry runs: duplicate prevention, preservation of manual changes and order-total reconciliation.",
              "301 redirects for legacy URLs, automated desktop and mobile tests, and deployment guides."
            ]
          },
          {
            "heading": "ERP and management software integrations",
            "items": [
              "Connect the store to existing management data through the exports or interfaces available.",
              "Implemented example: ERP stock synchronisation twice a day using CSV files and scheduled tasks.",
              "Display availability by physical store on product pages, connecting the online catalogue to the retail network."
            ]
          }
        ]
      },
      deliverables: {
        "heading": "What you receive",
        "intro": "Deliverables depend on the selected service and are agreed before development. Maintenance and further improvements are scoped separately.",
        "items": [
          "Redesign or module: a PrestaShop theme or feature developed and tested against the agreed business rules.",
          "Migration: transferred data, consistency checks, URL mapping and redirects, with a cutover plan.",
          "ERP integration: a defined data flow, configured synchronisation and exchange checks using the available interfaces.",
          "SEO and handover: agreed structure and metadata improvements, pre-launch checks and a management guide."
        ],
        "nextStep": {
          "heading": "The first conversation",
          "text": "We review your current workflow, users, tools and constraints, then identify the appropriate next step: scoping, a prototype or a delivery proposal."
        }
      },
      process: {
        heading: 'How I work',
        steps: [
          { heading: 'An audit first', text: 'I review the store, its rankings, its data and its plugins before suggesting anything.' },
          { heading: 'A staged plan', text: 'I set the priorities, split into stages, with a schedule.' },
          { heading: 'Building without breaking', text: 'I work on a copy of the store and test every change before it goes live.' },
          { heading: 'Go-live and follow-up', text: 'After go-live, I keep an eye on rankings and errors.' },
          { heading: 'Maintenance', text: 'I then look after the store’s maintenance, security and new features.' },
        ],
      },
    },
    ar: {
      title: 'مطوّر PrestaShop والتجارة الإلكترونية في الدار البيضاء',
      metaTitle: 'مطوّر PrestaShop وSEO للتجارة الإلكترونية في الدار البيضاء',
      metaDescription:
        "مطوّر PrestaShop في الدار البيضاء: وحدات مخصصة وترحيل معقد وربط بأنظمة ERP وبرامج الإدارة، مع إعادة التصميم وتحسين SEO متعدد اللغات.",
      lead:
        'أنشئ متاجر إلكترونية وأعيد تصميمها وأطوّرها لتكون سريعة وظاهرة في Google وسهلة الإدارة يومياً. تشمل خبرتي في PrestaShop الوحدات المخصصة والترحيل المعقد والربط بأنظمة ERP أو برامج الإدارة. وأعمل أيضًا على WordPress وShopify بالفرنسية والإنجليزية والعربية.',
      audience: {
        heading: 'المشكلات التي أحلّها',
        items: [
          'العلامات التي يصعب العثور على متجرها الإلكتروني في Google؛',
          'العلامات ذات المتاجر الفعلية التي تريد ربط مخزونها بموقعها؛',
          'المتاجر التي تريد تغيير منصتها دون فقدان عملائها أو مراتبها؛',
          'المواقع التي يجب أن تعمل بعدة لغات، منها العربية.',
        ],
      },
      offer: {
        heading: 'ما أنجزه',
        items: [
          'إنشاء متاجر PrestaShop وWordPress وShopify وإعادة تصميمها؛',
          'وحدات مخصصة لـ PrestaShop وWordPress؛',
          'نقل المنصات، مع العملاء والطلبات وإعادة التوجيه؛',
          'تحسين الظهور في محركات البحث، بما في ذلك المواقع متعددة اللغات؛',
          'تخصيص القوالب وتحسين تجربة الشراء؛',
          'صيانة يومية وتحديثات وأمان.',
        ],
      },
      technicalCapabilities: {
        "heading": "خبرة PrestaShop",
        "intro": "أطوّر وظائف المتجر الخاصة بالنشاط وأربطها بأنظمة الإدارة القائمة. تشمل هذه الخبرة إعادة تصميم متعددة اللغات بأكثر من 20 وحدة مخصصة، وترحيل متجر من WooCommerce إلى PrestaShop 9.",
        "groups": [
          {
            "heading": "تطوير وحدات مخصصة",
            "items": [
              "وحدات PHP تلائم القواعد التجارية: البيع الإضافي ومكافآت السلة والخصومات حسب القيمة وتتبع التسويق بالعمولة.",
              "وظائف للمبيعات والإدارة: إشعارات المبيعات والتتبع حسب القناة وتوفر المنتجات في المتاجر على صفحات المنتجات.",
              "قوالب ومسارات شراء مخصصة، منها إتمام الطلب في صفحة واحدة وكتل صفحة رئيسية قابلة للتعديل."
            ]
          },
          {
            "heading": "عمليات ترحيل معقدة",
            "items": [
              "نقل الكتالوج والمحتوى والعملاء وسجل الطلبات، بما فيه الترحيل من WooCommerce إلى PrestaShop 9.",
              "استخراج باستخدام Python واستيراد قابل لإعادة التشغيل مع تشغيل تجريبي: منع التكرار والحفاظ على التعديلات اليدوية والتحقق من إجماليات الطلبات.",
              "إعادة توجيه 301 للروابط القديمة واختبارات آلية للحاسوب والهاتف وأدلة للنشر."
            ]
          },
          {
            "heading": "الربط بأنظمة ERP وبرامج الإدارة",
            "items": [
              "ربط المتجر ببيانات الإدارة القائمة بحسب ملفات التصدير أو الواجهات المتاحة.",
              "مثال منفّذ: مزامنة المخزون من نظام ERP مرتين يوميًا بملفات CSV ومهام مجدولة.",
              "عرض توفر المنتج في المتاجر على كل صفحة منتج، لربط الكتالوج الإلكتروني بشبكة المتاجر الفعلية."
            ]
          }
        ]
      },
      deliverables: {
        "heading": "ما الذي تتسلمونه؟",
        "intro": "تُحدّد المخرجات حسب الخدمة المختارة ونتفق عليها قبل التطوير. ويُحدّد نطاق الصيانة والتطويرات اللاحقة بشكل منفصل.",
        "items": [
          "إعادة التصميم أو الوحدة: قالب أو وظيفة PrestaShop مطوّرة ومختبرة حسب القواعد التجارية المتفق عليها.",
          "الترحيل: بيانات منقولة وفحوصات اتساق ومطابقة الروابط وإعادة التوجيه وخطة انتقال.",
          "ربط ERP: تدفق بيانات محدد ومزامنة مضبوطة وفحوصات التبادل بحسب الواجهات المتاحة.",
          "SEO والتسليم: تحسينات البنية والبيانات الوصفية المتفق عليها وفحوصات ما قبل الإطلاق ودليل الإدارة."
        ],
        "nextStep": {
          "heading": "اللقاء الأول",
          "text": "نراجع سير عملكم الحالي والمستخدمين والأدوات والقيود، ثم نحدّد الخطوة المناسبة: تحديد النطاق أو نموذج أولي أو عرض تنفيذ."
        }
      },
      process: {
        heading: 'طريقتي في العمل',
        steps: [
          { heading: 'تشخيص أولاً', text: 'أحلل المتجر ومراتبه وبياناته وإضافاته قبل اقتراح أي شيء.' },
          { heading: 'خطة على مراحل', text: 'أحدد الأولويات مقسّمة إلى مراحل، مع جدول زمني.' },
          { heading: 'تطوير دون كسر', text: 'أعمل على نسخة من المتجر وأختبر كل تغيير قبل الإطلاق.' },
          { heading: 'الإطلاق والمتابعة', text: 'بعد الإطلاق، أراقب المراتب والأخطاء.' },
          { heading: 'الصيانة', text: 'ثم أتولى صيانة المتجر وأمانه وتطويراته.' },
        ],
      },
    },
  },
};

export default service;
