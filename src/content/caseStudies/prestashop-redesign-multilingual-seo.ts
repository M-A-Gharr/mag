// Case study: redesign, multilingual SEO and custom modules of a PrestaShop store. The brand,
// its stores and internal figures are not named; "20+ modules" and "page 10 to page 1" are
// already public on the site.
import type { CaseStudy } from './types';

const study: CaseStudy = {
  "professionalRole": "Full-Stack E-commerce Engineer - PrestaShop Development & Business Automation",
  "slug": "prestashop-redesign-multilingual-seo",
  "projectId": 8,
  "published": "2026-11-10",
  "video": {
    "src": "/videos/projects/prestashop-redesign.mp4",
    "poster": "/videos/projects/prestashop-redesign-poster.webp",
    "width": 1920,
    "height": 1080,
    "duration": 60,
    "uploadDate": "2026-11-15"
  },
  "text": {
    "fr": {
      "title": "Refonte PrestaShop, modules métier et automatisation e-commerce",
      "resultHeading": "Résultats et valeur métier",
      "metaTitle": "Refonte PrestaShop multilingue : de la page 10 à la page 1",
      "metaDescription": "J’ai rétabli le tunnel de commande, développé plus de 20 modules sur mesure et automatisé le suivi des stocks et des livraisons.",
      "sector": "Mode · E-commerce multilingue",
      "lead": "J’ai rétabli le tunnel de commande, développé plus de 20 modules sur mesure et automatisé le suivi des stocks et des livraisons.",
      "brief": {
        "mission": "Refonte complète, SEO multilingue, modules sur mesure et maintenance au quotidien",
        "result": "De la page 10 à la page 1 de Google dans les trois langues"
      },
      "technical": {
        "heading": "Fiche technique du projet",
        "groups": [
          {
            "heading": "Stack utilisée",
            "text": "PrestaShop 8.x · PHP · Smarty · Symfony · JavaScript · AJAX · MySQL · Sendit · Cron / CSV · Webhooks · FASHN AI"
          },
          {
            "heading": "Architecture et fonctionnement",
            "text": "Boutique PrestaShop en trois langues, thème personnalisé et plus de 20 modules sur mesure reliés au parcours d’achat et à la gestion commerciale."
          },
          {
            "heading": "Intégrations et données",
            "text": "Stock ERP importé deux fois par jour par CSV et tâches planifiées ; disponibilité en magasin affichée sur les fiches produit."
          },
          {
            "heading": "Mon rôle et mes responsabilités",
            "text": "Refonte de la boutique, développement des modules, intégration des stocks, SEO multilingue et maintenance quotidienne."
          }
        ]
      },
      "sections": [
        {
          "heading": "Rétablir les commandes en ligne",
          "paragraphs": [
            "La boutique était lente et les clients ne pouvaient plus finaliser leurs achats. En déboguant le tunnel de commande, j’ai identifié des erreurs PHP et des conflits entre modules impliquant une extension personnalisée.",
            "J’ai corrigé les erreurs et restauré le tunnel existant. Les commandes ont repris immédiatement. J’ai ensuite amélioré le parcours et contribué à l’intégration du paiement et des transporteurs."
          ]
        },
        {
          "heading": "Mes contributions",
          "contributions": {
            "headers": [
              "Domaine",
              "Réalisation"
            ],
            "rows": [
              [
                "Boutique",
                "Refonte du thème et développement de plus de 20 modules PrestaShop en PHP."
              ],
              [
                "Stocks",
                "Import des stocks ERP par CSV deux fois par jour et affichage de la disponibilité en magasin."
              ],
              [
                "Visibilité",
                "Optimisation du référencement dans les trois langues et maintenance quotidienne."
              ]
            ]
          }
        },
        {
          "heading": "Ce que j'ai fait",
          "steps": [
            {
              "heading": "Une refonte pensée pour trois langues",
              "paragraphs": [
                "J'ai refait le thème, les pages et le parcours d'achat en français, en anglais et en arabe, avec une version arabe qui se lit de droite à gauche. La page d'accueil met en avant les meilleures ventes du mois et les nouveautés, et chaque page a été conçue d'abord pour le téléphone."
              ]
            },
            {
              "heading": "Des modules administrables et réutilisables",
              "paragraphs": [
                "J’ai développé ces modules de zéro avec des interfaces dédiées dans le back-office, des tables MySQL personnalisées et les hooks de PrestaShop. Plusieurs boutiques du groupe réutilisent certains de ces modules.",
                "Les équipes suivent les commandes par canal et gèrent les ventes additionnelles, les remises par palier, les alertes de seuil dans le panier, les notifications de vente et l’affiliation. D’autres modules couvrent la fidélité et la création de contenus par IA."
              ]
            },
            {
              "heading": "Le stock des magasins sur chaque fiche produit",
              "paragraphs": [
                "Deux fois par jour, une tâche cron importe le CSV de l’ERP. Le module filtre les références de la marque, identifie les déclinaisons par code-barres et met à jour les stocks par coloris et par magasin. Les fiches affichent la disponibilité sans publier les quantités.",
                "Les règles sont prudentes : une référence inconnue est écartée et notée dans un journal, jamais créée ; les prix du fichier sont ignorés ; si le fichier n'arrive pas, le dernier stock connu est conservé."
              ]
            },
            {
              "heading": "Automatiser le suivi des livraisons",
              "paragraphs": [
                "J’ai adapté le module Sendit existant pour synchroniser les statuts de livraison via son API, avec des tâches cron et des webhooks."
              ]
            },
            {
              "heading": "Un SEO repris langue par langue",
              "paragraphs": [
                "J’ai retravaillé les descriptions produit, les titres et les méta-descriptions selon les mots-clés de chaque marché. J’ai aussi simplifié les URL et repris les redirections en français, anglais et arabe."
              ]
            },
            {
              "heading": "Maintenance et sécurité au quotidien",
              "paragraphs": [
                "J’ai allégé les fichiers CSS et JavaScript, optimisé les images et revu les scripts chargés sur l’accueil, sans changer d’hébergement. J’ai renforcé les protections contre les injections SQL et j’assure la maintenance quotidienne."
              ]
            }
          ]
        }
      ],
      "result": "Les commandes ont repris dès la correction du tunnel. En un mois, j’ai observé un passage de la dixième à la première page de Google sur les recherches suivies dans les trois langues. Les équipes peuvent désormais suivre les commandes par canal et consulter les statuts de livraison sans les ressaisir."
    },
    "en": {
      "title": "PrestaShop redesign, custom modules and commerce automation",
      "resultHeading": "Results and business value",
      "metaTitle": "Multilingual PrestaShop redesign: from page 10 to page 1",
      "metaDescription": "I restored checkout, built over 20 custom modules and automated stock and delivery updates.",
      "sector": "Fashion · Multilingual e-commerce",
      "lead": "I restored checkout, built over 20 custom modules and automated stock and delivery updates.",
      "brief": {
        "mission": "Full redesign, multilingual SEO, custom modules and day-to-day maintenance",
        "result": "From page 10 to page 1 of Google in all three languages"
      },
      "technical": {
        "heading": "Project technical overview",
        "groups": [
          {
            "heading": "Technology stack",
            "text": "PrestaShop 8.x · PHP · Smarty · Symfony · JavaScript · AJAX · MySQL · Sendit · Cron / CSV · Webhooks · FASHN AI"
          },
          {
            "heading": "Architecture and workflows",
            "text": "Three-language PrestaShop store with a custom theme and more than 20 modules supporting checkout and commercial operations."
          },
          {
            "heading": "Integrations and data",
            "text": "ERP stock imported twice daily using CSV files and scheduled tasks; in-store availability displayed on product pages."
          },
          {
            "heading": "My role and responsibilities",
            "text": "Store redesign, module development, stock integration, multilingual SEO and daily maintenance."
          }
        ]
      },
      "sections": [
        {
          "heading": "Restoring online orders",
          "paragraphs": [
            "The store was slow and customers could not complete purchases. Debugging revealed PHP errors and module conflicts involving a custom extension.",
            "I fixed the errors and restored the existing checkout. Orders resumed immediately. I then improved the flow and contributed to payment and carrier integrations."
          ]
        },
        {
          "heading": "My contributions",
          "contributions": {
            "headers": [
              "Area",
              "What I built"
            ],
            "rows": [
              [
                "Store",
                "Redesigned the theme and developed over 20 custom PHP modules for PrestaShop."
              ],
              [
                "Inventory",
                "Imported ERP stock twice daily via CSV and displayed store availability."
              ],
              [
                "Search",
                "Optimized multilingual SEO and maintained the store daily."
              ]
            ]
          }
        },
        {
          "heading": "What I did",
          "steps": [
            {
              "heading": "A redesign built for three languages",
              "paragraphs": [
                "I rebuilt the theme, the pages and the checkout journey in French, English and Arabic, with an Arabic version that reads right to left. The homepage features the month’s best sellers and new arrivals, and every page was designed for phones first."
              ]
            },
            {
              "heading": "Reusable modules with back-office controls",
              "paragraphs": [
                "I built the modules from scratch using custom back-office interfaces, MySQL tables and PrestaShop hooks. Several stores in the group reuse some of them.",
                "Teams track orders by channel and manage upselling, tiered discounts, cart threshold alerts, sales notifications and affiliate tracking. Other modules support loyalty and AI content creation."
              ]
            },
            {
              "heading": "Store stock on every product page",
              "paragraphs": [
                "A cron job imports ERP stock from CSV twice daily. It filters brand records, matches variants by barcode and updates inventory by colour and store. Product pages show availability without disclosing quantities.",
                "The rules are careful: an unknown reference is set aside and logged, never created; prices in the file are ignored; if the file does not arrive, the last known stock is kept."
              ]
            },
            {
              "heading": "Automating shipment tracking",
              "paragraphs": [
                "I adapted the existing Sendit module to sync delivery statuses through its API using cron jobs and webhooks."
              ]
            },
            {
              "heading": "SEO rebuilt language by language",
              "paragraphs": [
                "I revised product descriptions, titles and meta descriptions around local keywords, simplified URLs and updated redirects in French, English and Arabic."
              ]
            },
            {
              "heading": "Day-to-day maintenance and security",
              "paragraphs": [
                "I trimmed CSS and JavaScript, optimized images and reviewed homepage scripts on the existing hosting plan. I strengthened SQL injection protections and maintain the store daily."
              ]
            }
          ]
        }
      ],
      "result": "Orders resumed as soon as checkout was restored. Over one month, I observed a move from page ten to page one of Google for tracked searches in all three languages. Teams can track orders by channel and see delivery updates without re-entering them."
    },
    "ar": {
      "title": "تجديد متجر PrestaShop وتطوير وحدات مخصصة وأتمتة العمليات",
      "resultHeading": "النتائج والقيمة التجارية",
      "metaTitle": "إعادة تصميم PrestaShop متعدد اللغات: من الصفحة 10 إلى الأولى",
      "metaDescription": "أصلحت مسار إتمام الطلب وطورت أكثر من 20 وحدة مخصصة وأتمتّ تحديث المخزون وحالات التوصيل.",
      "sector": "الأزياء · تجارة إلكترونية متعددة اللغات",
      "lead": "أصلحت مسار إتمام الطلب وطورت أكثر من 20 وحدة مخصصة وأتمتّ تحديث المخزون وحالات التوصيل.",
      "brief": {
        "mission": "إعادة تصميم كاملة، وSEO متعدد اللغات، ووحدات مخصصة، وصيانة يومية",
        "result": "من الصفحة 10 إلى الصفحة 1 في Google باللغات الثلاث"
      },
      "technical": {
        "heading": "الملف التقني للمشروع",
        "groups": [
          {
            "heading": "التقنيات المستخدمة",
            "text": "PrestaShop 8.x · PHP · Smarty · Symfony · JavaScript · AJAX · MySQL · Sendit · Cron / CSV · Webhooks · FASHN AI"
          },
          {
            "heading": "البنية ومسارات العمل",
            "text": "متجر PrestaShop بثلاث لغات وقالب مخصص وأكثر من 20 وحدة تدعم الشراء والعمليات التجارية."
          },
          {
            "heading": "التكامل والبيانات",
            "text": "استيراد مخزون ERP مرتين يوميًا بملفات CSV ومهام مجدولة، وعرض التوفر في المتاجر على صفحات المنتجات."
          },
          {
            "heading": "دوري ومسؤولياتي",
            "text": "إعادة تصميم المتجر وتطوير الوحدات وربط المخزون وSEO متعدد اللغات والصيانة اليومية."
          }
        ]
      },
      "sections": [
        {
          "heading": "استعادة الطلبات عبر الإنترنت",
          "paragraphs": [
            "كان المتجر بطيئاً وتعذر إتمام الشراء. كشفت أثناء التشخيص أخطاء PHP وتعارضات بين الوحدات شملت إضافة مخصصة.",
            "أصلحت الأخطاء واستعدت مسار الطلب القائم فعادت الطلبات فوراً. حسنت المسار لاحقاً وساهمت في دمج الدفع وشركات النقل."
          ]
        },
        {
          "heading": "مساهماتي",
          "contributions": {
            "headers": [
              "المجال",
              "ما أنجزته"
            ],
            "rows": [
              [
                "المتجر",
                "أعدت تصميم القالب وطورت أكثر من 20 وحدة بلغة PHP على PrestaShop."
              ],
              [
                "المخزون",
                "استوردت بيانات ERP مرتين يومياً عبر CSV وعرضت التوفر في المتاجر."
              ],
              [
                "البحث",
                "حسنت الظهور في البحث بثلاث لغات وتوليت الصيانة اليومية."
              ]
            ]
          }
        },
        {
          "heading": "ما قمت به",
          "steps": [
            {
              "heading": "إعادة تصميم مبنية لثلاث لغات",
              "paragraphs": [
                "أعدت بناء القالب والصفحات ومسار الشراء بالفرنسية والإنجليزية والعربية، مع نسخة عربية تُقرأ من اليمين إلى اليسار. تبرز الصفحة الرئيسية الأكثر مبيعاً هذا الشهر والمنتجات الجديدة، وصُمّمت كل صفحة للهاتف أولاً."
              ]
            },
            {
              "heading": "وحدات قابلة لإعادة الاستخدام والإدارة",
              "paragraphs": [
                "طورت الوحدات من الصفر بواجهات إدارة وجداول MySQL مخصصة وآليات hooks في PrestaShop. تستخدم عدة متاجر في المجموعة بعض هذه الوحدات.",
                "تتابع الفرق الطلبات حسب القناة وتدير البيع الإضافي والخصومات المتدرجة وتنبيهات السلة وإشعارات البيع والتسويق بالعمولة. تدعم وحدات أخرى الوفاء وإنشاء المحتوى بالذكاء الاصطناعي."
              ]
            },
            {
              "heading": "مخزون المتاجر على كل صفحة منتج",
              "paragraphs": [
                "تستورد مهمة cron ملف CSV من نظام ERP مرتين يومياً وتصفّي بيانات العلامة وتطابق المتغيرات بالرمز الشريطي لتحديث المخزون حسب اللون والمتجر. تعرض الصفحات التوفر دون الكميات.",
                "والقواعد حذرة: يُستبعد كل مرجع غير معروف ويُسجَّل في سجل، ولا يُنشأ أبداً؛ وتُتجاهل الأسعار الواردة في الملف؛ وإذا لم يصل الملف يُحتفظ بآخر مخزون معروف."
              ]
            },
            {
              "heading": "أتمتة متابعة الشحن",
              "paragraphs": [
                "عدّلت وحدة Sendit القائمة لمزامنة حالات التوصيل عبر API باستخدام مهام cron وwebhooks."
              ]
            },
            {
              "heading": "SEO أُعيد بناؤه لغة بلغة",
              "paragraphs": [
                "راجعت أوصاف المنتجات والعناوين والأوصاف التعريفية حسب الكلمات المفتاحية وبسطت الروابط وحدثت عمليات إعادة التوجيه بالفرنسية والإنجليزية والعربية."
              ]
            },
            {
              "heading": "صيانة وأمان يومياً",
              "paragraphs": [
                "خففت ملفات CSS وJavaScript وحسنت الصور وراجعت نصوص الصفحة الرئيسية دون تغيير الاستضافة. عززت الحماية من حقن SQL وأتولى الصيانة اليومية."
              ]
            }
          ]
        }
      ],
      "result": "عادت الطلبات فور إصلاح المسار. خلال شهر لاحظت انتقال المتجر من الصفحة العاشرة إلى الأولى في Google لعمليات البحث المتابعة باللغات الثلاث. يتابع الفريق الطلبات حسب القناة وحالات التوصيل دون إعادة إدخالها."
    }
  },
  "relatedSlugs": [
    "prestashop-mobile-app",
    "ai-fashion-visuals-studio"
  ]
};

export default study;
