// Brand and group intentionally anonymous. Existing video preserved.
import type { CaseStudy } from './types';

const study: CaseStudy = {
  "slug": "prestashop-mobile-app",
  "projectId": 19,
  "published": "2026-12-09",
  "comingSoon": true,
  "relatedSlugs": [
    "prestashop-redesign-multilingual-seo"
  ],
  "video": {
    "src": "/videos/projects/prestashop-mobile-app.mp4",
    "poster": "/videos/projects/prestashop-mobile-app-poster.webp",
    "width": 1920,
    "height": 1080,
    "duration": 42,
    "uploadDate": "2026-12-09"
  },
  "image": {
    "src": "/images/prestashop-mobile-app/app-screens.webp",
    "srcSet": "/images/prestashop-mobile-app/app-screens-400.webp 400w, /images/prestashop-mobile-app/app-screens-800.webp 800w, /images/prestashop-mobile-app/app-screens.webp 1328w",
    "width": 1328,
    "height": 925
  },
  "text": {
    "fr": {
      "title": "Application mobile e-commerce et fidélité omnicanale",
      "metaTitle": "Application React Native, Expo & fidélité PrestaShop",
      "metaDescription": "Application iOS et Android avec React Native et Expo, intégration PrestaShop et module de fidélité sur mesure : une expérience commerce web, mobile et magasin.",
      "sector": "Mode · Application mobile e-commerce",
      "imageAlt": "Maquette de l'application : accueil, catégorie et fiche produit, avec une marque et des produits fictifs",
      "lead": "Conception et développement d'une application iOS et Android connectée à PrestaShop, avec un module de fidélité sur mesure reliant les achats en ligne et en magasin.",
      "brief": {
        "mission": "Concevoir et développer l'application mobile de la boutique, reliée à PrestaShop",
        "result": "Un parcours mobile relié au commerce existant : compte client commun, commandes dans PrestaShop et fidélité partagée entre achats en ligne et en magasin."
      },
      "technical": {
        "heading": "Fiche technique du projet",
        "groups": [
          {
            "heading": "Stack utilisée",
            "text": "React Native, Expo, TypeScript, PrestaShop, PHP, CMI, Sendit"
          },
          {
            "heading": "Architecture et fonctionnement",
            "text": "L’application accède aux fonctionnalités e-commerce via l’API REST du module PrestaShop que j’ai développé en PHP. Ce module réutilise les classes et services existants pour les comptes clients, les commandes, le paiement et la livraison."
          },
          {
            "heading": "Intégrations et données",
            "text": "Paiement par carte sur la page sécurisée de la banque (CMI), paiement à la livraison, frais de port calculés par le transporteur, points de fidélité lus dans le module fidélité du site."
          }
        ]
      },
      "sections": [
        {
          "heading": "Une expérience client unifiée, des opérations partagées",
          "paragraphs": [
            "La marque vend en ligne et dans un réseau de boutiques. Ses clientes achètent surtout depuis leur téléphone, et son programme de fidélité réunit les achats faits sur le site et en magasin. Il lui manquait une application qui reste sur le téléphone de la cliente et porte sa carte de fidélité."
          ]
        },
        {
          "heading": "Le défi",
          "paragraphs": [
            "L’application devait :"
          ],
          "list": [
            "reprendre tout le parcours du site, en français, en anglais et en arabe ;",
            "utiliser les mêmes produits, prix, promotions et commandes que la boutique, sans rien ressaisir ;",
            "accepter le paiement à la livraison et la carte bancaire sans que les données de carte passent par l’application ;",
            "remplacer la carte de fidélité en plastique, lue par les douchettes des magasins."
          ]
        },
        {
          "heading": "Le parcours complet, en trois langues",
          "paragraphs": [
            "Accueil avec les campagnes, les meilleures ventes et les boutiques, catalogue par catégorie avec filtres et recherche, fiche produit avec la disponibilité en magasin, panier avec code promo et seuil de livraison gratuite, puis compte et suivi des commandes. L'application reprend l'identité de la marque, et la version arabe se lit de droite à gauche."
          ],
          "steps": [
            {
              "heading": "Commande et paiement",
              "paragraphs": [
                "La cliente choisit son adresse, voit les frais de livraison calculés par le transporteur, puis paie à la livraison ou par carte. Le paiement par carte se fait sur la page sécurisée de la banque : les données de carte ne passent ni par l'application ni par le serveur. En cas de refus, le panier reste intact."
              ]
            }
          ]
        },
        {
          "heading": "Un moteur de fidélité développé sur mesure",
          "paragraphs": [
            "J’ai conçu et développé le module de fidélité personnalisé sur PrestaShop. Il centralise les règles métier et les opérations du programme. L’application utilise ce socle sans recopier les règles de fidélité.",
            "Un onglet affiche la carte de fidélité, son code-barres et le solde de points. En caisse, la douchette du magasin lit le code directement sur l'écran. La cliente voit ses points disponibles et à venir, l'historique de ses achats en ligne et en magasin, et utilise ses points au moment de commander."
          ]
        },
        {
          "heading": "Une architecture omnicanale, un socle métier commun",
          "paragraphs": [
            "L’application accède aux fonctionnalités e-commerce via l’API REST du module PrestaShop que j’ai développé en PHP. Ce module réutilise les classes et services existants pour les comptes clients, les commandes, le paiement et la livraison.",
            "J’ai également développé le module de fidélité sur mesure : il gère les règles, les points et les opérations de fidélité. Le site et l’application partagent ce socle métier.",
            "Le système central préexistant du groupe assure le lien avec les caisses et centralise les opérations de fidélité en ligne et en magasin. En boutique, le personnel scanne le code-barres affiché sur le téléphone pour identifier la cliente."
          ],
          "architecture": {
            "nodes": [
              "Application iOS / Android · React Native, Expo, TypeScript",
              "Site PrestaShop · compte client commun"
            ],
            "shared": "Même compte client · mêmes données commerciales",
            "module": "Modules PrestaShop développés sur mesure · API REST / PHP et règles de fidélité",
            "central": "Système central du groupe · liaison et centralisation des opérations",
            "pos": "Système de caisse des magasins",
            "scan": "En magasin : le code-barres de la carte affichée dans l’application est scanné pour identifier la cliente. Cette lecture ne représente pas une connexion API directe entre l’application et la caisse."
          }
        },
        {
          "heading": "Mon rôle, du socle technique au parcours mobile",
          "paragraphs": [
            "Conception de l’architecture mobile, développement des modules PrestaShop sur mesure et intégration des comptes, commandes et règles de fidélité dans un écosystème reliant web, mobile et magasins. Développeur mobile, full-stack et intégrateur e-commerce : j’ai pris en charge les différentes couches du produit, de l’interface aux modules métier, ainsi que les tests, le débogage et la préparation à la publication.",
            "Le système central du groupe et les systèmes de caisse existaient déjà : mon travail porte sur l’application, les modules PrestaShop et leur intégration à cet environnement."
          ],
          "contributions": {
            "headers": [
              "Domaine",
              "Contribution personnelle"
            ],
            "rows": [
              [
                "Mobile",
                "Développement iOS et Android avec React Native, Expo et TypeScript ; conception de l’architecture et du parcours mobile."
              ],
              [
                "Backend e-commerce",
                "Développement en PHP du module PrestaShop sur mesure et intégration des API aux classes et services existants."
              ],
              [
                "Fidélité",
                "Développement du module personnalisé : gestion des points, historique, carte avec code-barres et utilisation des points à la commande."
              ],
              [
                "Intégrations",
                "Connexion aux fonctionnalités PrestaShop, au paiement CMI sur la page bancaire et à la livraison Sendit."
              ]
            ]
          }
        },
        {
          "heading": "Résultats et valeur métier",
          "paragraphs": [
            "La solution apporte un socle commun au commerce mobile, au site et aux opérations de fidélité en magasin. Sa valeur repose sur les capacités développées ; les performances commerciales restent à mesurer après publication."
          ],
          "list": [
            "Une expérience client unifiée : même compte sur le site et dans l’application, avec une carte de fidélité utilisable en magasin.",
            "Un programme de fidélité cohérent entre les canaux : points, historique et utilisation des points reposent sur des règles centralisées.",
            "Une seule logique métier : les commandes utilisent les services existants de PrestaShop et la fidélité s’appuie sur le module sur mesure, sans recopier ces règles dans l’application.",
            "Moins de ressaisie pour l’équipe e-commerce : les commandes mobiles arrivent dans le même back-office, sans second outil de gestion ni nouveau circuit de préparation.",
            "Une base technique réutilisable pour d’autres marques du groupe : le socle peut être adapté à leur identité et connecté à leur boutique PrestaShop."
          ]
        },
        {
          "heading": "Évolution en cours",
          "paragraphs": [
            "Les notifications push sont en cours de développement.",
            "Après publication, les indicateurs à renseigner seront : commandes via l’application, utilisateurs actifs, clients fidélisés, utilisation de la fidélité en magasin et taux de conversion mobile. Aucune donnée de performance commerciale n’est annoncée à ce stade."
          ]
        },
        {
          "heading": "Votre prochain projet de commerce mobile connecté",
          "paragraphs": [
            "Vous souhaitez relier une application à votre e-commerce et à vos opérations en magasin ? Discutons de votre projet via le formulaire de contact ci-dessous."
          ]
        }
      ],
      "result": "Un parcours mobile relié au commerce existant : compte client commun, commandes dans PrestaShop et fidélité partagée entre achats en ligne et en magasin.",
      "highlights": [
        "Un même compte client sur le site et dans l’application, avec les mêmes produits, prix et promotions.",
        "Modules PrestaShop développés sur mesure · API REST / PHP et règles de fidélité",
        "Full-Stack & Mobile Developer - Omnichannel E-commerce Platform"
      ],
      "mediaCaption": "Vidéo de présentation existante, conservée avec son habillage anonymisé. La marque et le groupe ne sont pas divulgués.",
      "status": "Statut du projet : développement terminé, derniers tests avant publication."
    },
    "en": {
      "title": "Mobile e-commerce app & omnichannel loyalty",
      "metaTitle": "React Native & Expo Commerce App | PrestaShop Loyalty",
      "metaDescription": "An iOS and Android commerce app built with React Native and Expo, integrated with PrestaShop and a custom omnichannel loyalty module.",
      "sector": "Fashion · E-commerce mobile app",
      "imageAlt": "App mock-up: home, category and product screens, with a fictional brand and products",
      "lead": "Design and development of an iOS and Android app connected to PrestaShop, with a custom loyalty module linking online and in-store purchases.",
      "brief": {
        "mission": "Design and build the store’s mobile app, connected to PrestaShop",
        "result": "A mobile journey connected to existing commerce: shared customer accounts, orders in PrestaShop and loyalty spanning online and in-store purchases."
      },
      "technical": {
        "heading": "Project technical overview",
        "groups": [
          {
            "heading": "Technology stack",
            "text": "React Native, Expo, TypeScript, PrestaShop, PHP, CMI, Sendit"
          },
          {
            "heading": "Architecture and workflows",
            "text": "The app accesses commerce features through the REST API of the PrestaShop module I developed in PHP. It reuses existing classes and services for customer accounts, orders, payment and shipping."
          },
          {
            "heading": "Integrations and data",
            "text": "Card payment on the bank’s secure page (CMI), cash on delivery, shipping costs calculated by the carrier, loyalty points read from the site’s loyalty module."
          }
        ]
      },
      "sections": [
        {
          "heading": "A unified customer experience and shared operations",
          "paragraphs": [
            "The brand sells online and through a network of stores. Its customers mostly shop from their phones, and its loyalty programme brings together purchases made on the site and in store. What it lacked was an app that stays on the customer’s phone and carries her loyalty card."
          ]
        },
        {
          "heading": "The challenge",
          "paragraphs": [
            "The app had to:"
          ],
          "list": [
            "cover the whole site journey, in French, English and Arabic;",
            "use the store’s own products, prices, promotions and orders, with nothing entered twice;",
            "accept cash on delivery and card payment without card data ever passing through the app;",
            "replace the plastic loyalty card, read by the stores’ barcode scanners."
          ]
        },
        {
          "heading": "The full journey, in three languages",
          "paragraphs": [
            "A homepage with campaigns, best sellers and stores, a catalogue by category with filters and search, product pages with in-store availability, a cart with promo codes and the free-shipping threshold, then the account and order tracking. The app carries the brand’s identity, and the Arabic version reads right to left."
          ],
          "steps": [
            {
              "heading": "Checkout and payment",
              "paragraphs": [
                "The customer picks her address, sees shipping costs calculated by the carrier, then pays on delivery or by card. Card payment happens on the bank’s secure page: card data never passes through the app or the server. If a payment is declined, the cart stays intact."
              ]
            }
          ]
        },
        {
          "heading": "Custom loyalty engineering",
          "paragraphs": [
            "I designed and developed the custom PrestaShop loyalty module. It centralizes the programme’s business rules and operations. The app uses this foundation without copying loyalty rules.",
            "One tab shows the loyalty card, its barcode and the points balance. At the till, the store’s scanner reads the code straight from the screen. The customer sees her available and pending points and the history of her online and in-store purchases, and uses her points at checkout."
          ]
        },
        {
          "heading": "Omnichannel architecture, shared business rules",
          "paragraphs": [
            "The app accesses commerce features through the REST API of the PrestaShop module I developed in PHP. It reuses existing classes and services for customer accounts, orders, payment and shipping.",
            "I also developed the custom loyalty module, which manages loyalty rules, points and operations. The website and app share this business foundation.",
            "The group’s existing central system links to store tills and centralizes online and in-store loyalty operations. Store staff scan the barcode displayed on the phone to identify the customer."
          ],
          "architecture": {
            "nodes": [
              "iOS / Android app · React Native, Expo, TypeScript",
              "PrestaShop website · shared customer account"
            ],
            "shared": "Same customer account · shared commerce data",
            "module": "Custom PrestaShop modules I developed · REST API / PHP and loyalty rules",
            "central": "Group central system · connection and centralized operations",
            "pos": "Store till system",
            "scan": "In store: staff scan the loyalty card barcode displayed in the app to identify the customer. This scan does not represent a direct API connection between the app and the till."
          }
        },
        {
          "heading": "My role & ownership",
          "paragraphs": [
            "Mobile architecture design, custom PrestaShop module development and integration of accounts, orders and loyalty rules across an ecosystem connecting web, mobile and stores. As a mobile developer, full-stack developer and e-commerce systems integrator, I worked across the product’s layers, from the interface to business modules, including testing, debugging and preparation for publication.",
            "The group’s central system and store tills were already in place. My work covers the app, PrestaShop modules and integration with that environment."
          ],
          "contributions": {
            "headers": [
              "Domain",
              "My contribution"
            ],
            "rows": [
              [
                "Mobile",
                "iOS and Android development with React Native, Expo and TypeScript; mobile architecture and customer journey."
              ],
              [
                "E-commerce backend",
                "Custom PHP PrestaShop module development and API integration with existing classes and services."
              ],
              [
                "Loyalty",
                "Custom module development: points, history, barcode loyalty card and points redemption at checkout."
              ],
              [
                "Integrations",
                "Connection to PrestaShop features, CMI payment on the bank’s page and Sendit shipping."
              ]
            ]
          }
        },
        {
          "heading": "Results & business value",
          "paragraphs": [
            "The solution provides a shared foundation for mobile commerce, the website and in-store loyalty operations. Its value lies in the capabilities developed; business performance remains to be measured after publication."
          ],
          "list": [
            "A unified customer experience: the same account on the website and app, with a loyalty card that can be used in store.",
            "A consistent loyalty programme across channels: points, history and redemption rely on centralized rules.",
            "One set of business rules: orders use existing PrestaShop services and loyalty uses the custom module, without copying those rules into the app.",
            "Less manual re-entry for the e-commerce team: mobile orders reach the same back office, without a second order management tool or a separate preparation workflow.",
            "A reusable technical foundation for other brands in the group: the codebase can be adapted to their identity and connected to their PrestaShop store."
          ]
        },
        {
          "heading": "Evolution in progress",
          "paragraphs": [
            "Push notifications are in development.",
            "After launch, metrics to populate include app orders, active users, retained loyalty customers, in-store loyalty usage and mobile conversion rate. No business performance figures are claimed at this stage."
          ]
        },
        {
          "heading": "Looking to build a connected mobile commerce experience?",
          "paragraphs": [
            "Let’s discuss your next digital project using the contact form below."
          ]
        }
      ],
      "result": "A mobile journey connected to existing commerce: shared customer accounts, orders in PrestaShop and loyalty spanning online and in-store purchases.",
      "highlights": [
        "One customer account across the website and app, with the same products, prices and promotions.",
        "Custom PrestaShop modules I developed · REST API / PHP and loyalty rules",
        "Full-Stack & Mobile Developer - Omnichannel E-commerce Platform"
      ],
      "mediaCaption": "Existing presentation video, preserved with its anonymized visual identity. The brand and group remain confidential.",
      "status": "Project status: development complete, final testing before publication."
    },
    "ar": {
      "title": "تطبيق للتجارة الإلكترونية على الجوال والوفاء متعدد القنوات",
      "metaTitle": "تطبيق React Native وExpo مع وفاء PrestaShop",
      "metaDescription": "تطبيق iOS وAndroid باستخدام React Native وExpo، متصل بـ PrestaShop ووحدة وفاء مخصصة تجمع تجربة الويب والجوال والمتاجر.",
      "sector": "الأزياء · تطبيق جوال للتجارة الإلكترونية",
      "imageAlt": "نموذج للتطبيق: الصفحة الرئيسية وصفحة الفئة وصفحة المنتج، بعلامة ومنتجات وهمية",
      "lead": "تصميم وتطوير تطبيق iOS وAndroid متصل بـ PrestaShop، مع وحدة وفاء مخصصة تربط المشتريات عبر الإنترنت وفي المتاجر.",
      "brief": {
        "mission": "تصميم وتطوير تطبيق المتجر على الجوال، مرتبطاً بـ PrestaShop",
        "result": "مسار جوال متصل بالتجارة القائمة: حساب عميل مشترك وطلبات في PrestaShop ووفاء يجمع المشتريات عبر الإنترنت وفي المتاجر."
      },
      "technical": {
        "heading": "الملف التقني للمشروع",
        "groups": [
          {
            "heading": "التقنيات المستخدمة",
            "text": "React Native, Expo, TypeScript, PrestaShop, PHP, CMI, Sendit"
          },
          {
            "heading": "البنية ومسارات العمل",
            "text": "يصل التطبيق إلى وظائف التجارة عبر REST API لوحدة PrestaShop التي طورتها بلغة PHP. تعيد الوحدة استخدام الأصناف والخدمات الموجودة لحسابات العملاء والطلبات والدفع والتوصيل."
          },
          {
            "heading": "التكامل والبيانات",
            "text": "الدفع بالبطاقة على الصفحة الآمنة للبنك (CMI)، والدفع عند الاستلام، ومصاريف الشحن يحسبها الناقل، ونقاط الوفاء تُقرأ من وحدة الوفاء في الموقع."
          }
        ]
      },
      "sections": [
        {
          "heading": "تجربة عميل موحدة وعمليات مشتركة",
          "paragraphs": [
            "تبيع العلامة على الإنترنت وفي شبكة من المتاجر. تشتري زبوناتها غالباً من الهاتف، ويجمع برنامج الوفاء مشترياتهن على الموقع وفي المتاجر. كان ينقصها تطبيق يبقى على هاتف الزبونة ويحمل بطاقة وفائها."
          ]
        },
        {
          "heading": "التحدي",
          "paragraphs": [
            "كان على التطبيق أن:"
          ],
          "list": [
            "يغطي مسار الموقع كاملاً، بالفرنسية والإنجليزية والعربية؛",
            "يستعمل نفس منتجات المتجر وأسعاره وعروضه وطلباته، دون إعادة إدخال أي شيء؛",
            "يقبل الدفع عند الاستلام والدفع بالبطاقة دون أن تمر بيانات البطاقة عبر التطبيق؛",
            "يعوّض بطاقة الوفاء البلاستيكية، وتقرأه ماسحات المتاجر."
          ]
        },
        {
          "heading": "المسار الكامل بثلاث لغات",
          "paragraphs": [
            "صفحة رئيسية بالحملات والأكثر مبيعاً والمتاجر، وكتالوج حسب الفئة مع التصفية والبحث، وصفحات منتجات تُظهر التوفر في المتاجر، وسلة برمز ترويجي وحدّ الشحن المجاني، ثم الحساب وتتبع الطلبات. يحمل التطبيق هوية العلامة، وتُقرأ النسخة العربية من اليمين إلى اليسار."
          ],
          "steps": [
            {
              "heading": "الطلب والدفع",
              "paragraphs": [
                "تختار الزبونة عنوانها، وترى مصاريف الشحن التي يحسبها الناقل، ثم تدفع عند الاستلام أو بالبطاقة. يتم الدفع بالبطاقة على الصفحة الآمنة للبنك: لا تمر بيانات البطاقة عبر التطبيق ولا الخادم. وإذا رُفض الدفع تبقى السلة كما هي."
              ]
            }
          ]
        },
        {
          "heading": "تطوير وحدة وفاء مخصصة",
          "paragraphs": [
            "صممت وطورت وحدة الوفاء المخصصة على PrestaShop. تجمع الوحدة قواعد البرنامج وعملياته، ويستخدم التطبيق هذا الأساس دون نسخ قواعد الوفاء.",
            "يعرض أحد التبويبات بطاقة الوفاء ورمزها الشريطي ورصيد النقاط. عند الصندوق، يقرأ ماسح المتجر الرمز مباشرة من الشاشة. ترى الزبونة نقاطها المتاحة والقادمة وسجل مشترياتها على الإنترنت وفي المتاجر، وتستعمل نقاطها عند الطلب."
          ]
        },
        {
          "heading": "بنية متعددة القنوات بقواعد عمل موحدة",
          "paragraphs": [
            "يصل التطبيق إلى وظائف التجارة عبر REST API لوحدة PrestaShop التي طورتها بلغة PHP. تعيد الوحدة استخدام الأصناف والخدمات الموجودة لحسابات العملاء والطلبات والدفع والتوصيل.",
            "طورت أيضاً وحدة الوفاء المخصصة التي تدير القواعد والنقاط والعمليات. يشترك الموقع والتطبيق في هذا الأساس الوظيفي.",
            "يربط النظام المركزي الموجود لدى المجموعة أنظمة الصناديق ويوحد عمليات الوفاء عبر الإنترنت وفي المتاجر. يمسح الموظف الرمز الشريطي المعروض على الهاتف للتعرف على العميل."
          ],
          "architecture": {
            "nodes": [
              "تطبيق iOS / Android · React Native, Expo, TypeScript",
              "موقع PrestaShop · حساب عميل مشترك"
            ],
            "shared": "حساب عميل واحد · بيانات تجارية مشتركة",
            "module": "وحدات PrestaShop التي طورتها · REST API / PHP وقواعد الوفاء",
            "central": "النظام المركزي للمجموعة · الربط وتوحيد العمليات",
            "pos": "نظام صناديق المتاجر",
            "scan": "في المتجر: يُمسح الرمز الشريطي لبطاقة الوفاء المعروضة في التطبيق للتعرف على العميل. لا يعني هذا المسح وجود اتصال API مباشر بين التطبيق والصندوق."
          }
        },
        {
          "heading": "دوري ومسؤولياتي",
          "paragraphs": [
            "تصميم بنية التطبيق وتطوير وحدات PrestaShop مخصصة ودمج الحسابات والطلبات وقواعد الوفاء ضمن منظومة تربط الويب والجوال والمتاجر. بصفتي مطور تطبيقات جوال ومطور Full-stack ومتكامل أنظمة التجارة الإلكترونية، عملت على طبقات المنتج من الواجهة إلى وحدات العمل، مع الاختبار وتصحيح الأخطاء والتحضير للنشر.",
            "كان النظام المركزي للمجموعة وأنظمة الصناديق موجودين مسبقاً. يشمل عملي التطبيق ووحدات PrestaShop وتكاملها مع هذه البيئة."
          ],
          "contributions": {
            "headers": [
              "المجال",
              "مساهمتي الشخصية"
            ],
            "rows": [
              [
                "الجوال",
                "تطوير iOS وAndroid باستخدام React Native وExpo وTypeScript، وتصميم بنية التطبيق ومسار العميل."
              ],
              [
                "خلفية التجارة الإلكترونية",
                "تطوير وحدة PrestaShop مخصصة بلغة PHP وربط API بالأصناف والخدمات الموجودة."
              ],
              [
                "الوفاء",
                "تطوير وحدة مخصصة لإدارة النقاط والسجل وبطاقة الرمز الشريطي واستخدام النقاط عند الطلب."
              ],
              [
                "التكاملات",
                "الربط بوظائف PrestaShop ودفع CMI على صفحة البنك وتوصيل Sendit."
              ]
            ]
          }
        },
        {
          "heading": "النتائج والقيمة التجارية",
          "paragraphs": [
            "يوفر الحل أساساً مشتركاً للتجارة عبر الجوال والموقع وعمليات الوفاء في المتاجر. تتمثل قيمته في القدرات المطورة، بينما يبقى قياس الأداء التجاري لما بعد النشر."
          ],
          "list": [
            "تجربة عميل موحدة: الحساب نفسه على الموقع والتطبيق، مع بطاقة وفاء قابلة للاستخدام في المتاجر.",
            "برنامج وفاء متسق بين القنوات: تعتمد النقاط والسجل واستخدام النقاط على قواعد مركزية.",
            "منطق عمل موحد: تستخدم الطلبات خدمات PrestaShop الموجودة، ويعتمد الوفاء على الوحدة المخصصة، دون نسخ هذه القواعد داخل التطبيق.",
            "إعادة إدخال أقل للبيانات لدى فريق التجارة الإلكترونية: تصل طلبات الجوال إلى لوحة الإدارة نفسها، دون أداة ثانية لإدارة الطلبات أو مسار تحضير منفصل.",
            "أساس تقني قابل لإعادة الاستخدام لعلامات أخرى ضمن المجموعة: يمكن تكييفه مع هويتها وربطه بمتجرها على PrestaShop."
          ]
        },
        {
          "heading": "تطوير جارٍ",
          "paragraphs": [
            "الإشعارات الفورية قيد التطوير.",
            "بعد الإطلاق، تُستكمل مؤشرات طلبات التطبيق والمستخدمين النشطين والعملاء الأوفياء واستخدام الوفاء في المتاجر ومعدل التحويل على الجوال. لا تُعرض أرقام أداء تجاري في هذه المرحلة."
          ]
        },
        {
          "heading": "هل تخطط لتجربة تجارة متصلة عبر الجوال؟",
          "paragraphs": [
            "لنتحدث عن مشروعك الرقمي القادم عبر نموذج التواصل أدناه."
          ]
        }
      ],
      "result": "مسار جوال متصل بالتجارة القائمة: حساب عميل مشترك وطلبات في PrestaShop ووفاء يجمع المشتريات عبر الإنترنت وفي المتاجر.",
      "highlights": [
        "حساب عميل واحد على الموقع والتطبيق، مع المنتجات والأسعار والعروض نفسها.",
        "وحدات PrestaShop التي طورتها · REST API / PHP وقواعد الوفاء",
        "Full-Stack & Mobile Developer - Omnichannel E-commerce Platform"
      ],
      "mediaCaption": "فيديو العرض الحالي محفوظ بهويته المجهّلة. لا يُكشف عن اسم العلامة أو المجموعة.",
      "status": "حالة المشروع: اكتمل التطوير، والاختبارات النهائية جارية قبل النشر."
    }
  }
};

export default study;
