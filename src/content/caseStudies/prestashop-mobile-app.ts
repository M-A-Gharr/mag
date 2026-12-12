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
      "title": "Commerce mobile & fidélité omnicanale",
      "metaTitle": "Application React Native, Expo & fidélité PrestaShop",
      "metaDescription": "Application iOS et Android avec React Native et Expo, intégration PrestaShop et module de fidélité sur mesure : une expérience commerce web, mobile et magasin.",
      "sector": "Mode · Application mobile e-commerce",
      "imageAlt": "Maquette de l'application : accueil, catégorie et fiche produit, avec une marque et des produits fictifs",
      "lead": "Conception et développement d’une application iOS et Android connectée à PrestaShop et à un écosystème de fidélité omnicanal. Un compte client commun, les mêmes données commerciales et un parcours d’achat pensé pour le mobile.",
      "brief": {
        "mission": "Concevoir et développer l'application mobile de la boutique, reliée à PrestaShop",
        "result": "Application terminée, en derniers tests avant sa publication sur les stores"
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
            "text": "Un seul code TypeScript (React Native et Expo) produit l'application iPhone et Android. Elle passe par un module PrestaShop qui s'appuie sur les classes existantes de la boutique : livraison, paiement, clients, commandes, fidélité, connexion et vérification. Aucune base de données en double. REST API."
          },
          {
            "heading": "Intégrations et données",
            "text": "Paiement par carte sur la page sécurisée de la banque (CMI), paiement à la livraison, frais de port calculés par le transporteur, points de fidélité lus dans le module fidélité du site."
          },
          {
            "heading": "Mon rôle et mes responsabilités",
            "text": "Conception, développement de l'application et du module PrestaShop, tests et préparation de la publication sur l'App Store et Google Play."
          }
        ]
      },
      "sections": [
        {
          "heading": "Le contexte",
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
            "J’ai conçu et développé le module de fidélité personnalisé sur PrestaShop. Il centralise les règles métier du programme : il ne s’agit pas de la simple intégration d’un module tiers. L’application utilise ce socle sans dupliquer les règles de fidélité.",
            "Un onglet affiche la carte de fidélité, son code-barres et le solde de points. En caisse, la douchette du magasin lit le code directement sur l'écran. La cliente voit ses points disponibles et à venir, l'historique de ses achats en ligne et en magasin, et utilise ses points au moment de commander.",
            "Les règles restent celles du module fidélité du site : l'application n'en recopie aucune, donc tout changement du programme s'applique partout en même temps."
          ]
        },
        {
          "heading": "Une architecture omnicanale, un socle métier commun",
          "paragraphs": [
            "Le système central préexistant du groupe relie le site et les applications aux caisses des magasins. Le schéma distingue ce périmètre d’intégration du module PrestaShop que j’ai développé ; il ne suppose aucune connexion directe entre l’application et les caisses."
          ],
          "architecture": {
            "nodes": [
              "Application iOS / Android — React Native, Expo, TypeScript",
              "Boutique PrestaShop — API REST et services existants",
              "Module de fidélité sur mesure — règles centralisées dans PrestaShop"
            ],
            "bridge": "Site et applications ↔ Système central du groupe ↔ Caisses des magasins"
          }
        },
        {
          "heading": "Mon rôle, du socle technique au parcours mobile",
          "paragraphs": [
            "Le système central du groupe et les systèmes de caisse existaient déjà : mon travail porte sur l’application, les modules PrestaShop et leur intégration à cet environnement."
          ],
          "list": [
            "Conception de l’architecture mobile et développement React Native / Expo.",
            "Développement du module PrestaShop et du module de fidélité personnalisé.",
            "Intégration des API, comptes clients, commandes et règles métier existantes.",
            "Intégration du paiement CMI sur la page bancaire et de la livraison Sendit.",
            "Tests, débogage et préparation à la publication iOS et Android."
          ]
        },
        {
          "heading": "Livraison & prochaines étapes",
          "paragraphs": [
            "Le parcours catalogue, panier, commande, compte client et fidélité est développé. La publication sur les stores reste à venir. Les notifications push sont en cours de développement et ne font pas partie des fonctionnalités livrées.",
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
      "result": "Le parcours catalogue, panier, commande, compte client et fidélité est développé. La publication sur les stores reste à venir. Les notifications push sont en cours de développement et ne font pas partie des fonctionnalités livrées.",
      "highlights": [
        "Mobile commerce · React Native / Expo",
        "Fidélité sur mesure · PrestaShop / PHP",
        "Commerce unifié · Web, mobile et magasins"
      ],
      "mediaCaption": "Vidéo de présentation existante, conservée avec son habillage anonymisé. La marque et le groupe ne sont pas divulgués."
    },
    "en": {
      "title": "Omnichannel Commerce & Loyalty Platform",
      "metaTitle": "React Native & Expo Commerce App | PrestaShop Loyalty",
      "metaDescription": "An iOS and Android commerce app built with React Native and Expo, integrated with PrestaShop and a custom omnichannel loyalty module.",
      "sector": "Fashion · E-commerce mobile app",
      "imageAlt": "App mock-up: home, category and product screens, with a fictional brand and products",
      "lead": "Design and development of a cross-platform mobile commerce application integrated with PrestaShop and a centralized omnichannel loyalty ecosystem. Shared customer accounts, shared commerce data and a mobile-first shopping journey.",
      "brief": {
        "mission": "Design and build the store’s mobile app, connected to PrestaShop",
        "result": "App complete, in final testing before release on the stores"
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
            "text": "A single TypeScript codebase (React Native and Expo) produces both the iPhone and Android apps. It goes through a PrestaShop module built on the store’s existing classes: shipping, payment, customers, orders, loyalty, login and verification. No duplicate database. REST API."
          },
          {
            "heading": "Integrations and data",
            "text": "Card payment on the bank’s secure page (CMI), cash on delivery, shipping costs calculated by the carrier, loyalty points read from the site’s loyalty module."
          },
          {
            "heading": "My role and responsibilities",
            "text": "Design, development of the app and the PrestaShop module, testing and preparation of the App Store and Google Play release."
          }
        ]
      },
      "sections": [
        {
          "heading": "The context",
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
            "I designed and developed the custom PrestaShop loyalty module. It centralizes the programme’s business rules; this is not simply an integration of a third-party module. The app uses this foundation without duplicating loyalty rules.",
            "One tab shows the loyalty card, its barcode and the points balance. At the till, the store’s scanner reads the code straight from the screen. The customer sees her available and pending points and the history of her online and in-store purchases, and uses her points at checkout.",
            "The rules stay those of the site’s loyalty module: the app copies none of them, so any change to the programme applies everywhere at once."
          ]
        },
        {
          "heading": "Omnichannel architecture, shared business rules",
          "paragraphs": [
            "The group’s existing central system connects the website and apps to store tills. This diagram separates that integration scope from the PrestaShop module I developed; it does not imply a direct connection between the app and tills."
          ],
          "architecture": {
            "nodes": [
              "iOS / Android app — React Native, Expo, TypeScript",
              "PrestaShop store — REST API and existing services",
              "Custom loyalty module — rules centralized in PrestaShop"
            ],
            "bridge": "Website and apps ↔ Group central system ↔ Store tills"
          }
        },
        {
          "heading": "My role & ownership",
          "paragraphs": [
            "The group’s central system and store tills were already in place. My work covers the app, PrestaShop modules and integration with that environment."
          ],
          "list": [
            "Mobile architecture and React Native / Expo development.",
            "Development of the PrestaShop module and custom loyalty module.",
            "Integration of APIs, customer accounts, orders and existing business rules.",
            "CMI payment on the bank’s page and Sendit shipping integration.",
            "Testing, debugging and preparation for iOS and Android publication."
          ]
        },
        {
          "heading": "Delivery & next steps",
          "paragraphs": [
            "Catalogue, cart, checkout, customer account and loyalty journeys are developed. Store publication is still ahead. Push notifications are in development and are not a delivered feature.",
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
      "result": "Catalogue, cart, checkout, customer account and loyalty journeys are developed. Store publication is still ahead. Push notifications are in development and are not a delivered feature.",
      "highlights": [
        "Mobile commerce · React Native / Expo",
        "Custom loyalty engineering · PrestaShop / PHP",
        "Unified commerce · Web, mobile and stores"
      ],
      "mediaCaption": "Existing presentation video, preserved with its anonymized visual identity. The brand and group remain confidential."
    },
    "ar": {
      "title": "منصة للتجارة عبر الجوال والوفاء متعدد القنوات",
      "metaTitle": "تطبيق React Native وExpo مع وفاء PrestaShop",
      "metaDescription": "تطبيق iOS وAndroid باستخدام React Native وExpo، متصل بـ PrestaShop ووحدة وفاء مخصصة تجمع تجربة الويب والجوال والمتاجر.",
      "sector": "الأزياء · تطبيق جوال للتجارة الإلكترونية",
      "imageAlt": "نموذج للتطبيق: الصفحة الرئيسية وصفحة الفئة وصفحة المنتج، بعلامة ومنتجات وهمية",
      "lead": "تصميم وتطوير تطبيق للتجارة على iOS وAndroid متصل بـ PrestaShop ومنظومة وفاء موحدة متعددة القنوات. حساب عميل مشترك وبيانات تجارية موحدة ومسار شراء مخصص للجوال.",
      "brief": {
        "mission": "تصميم وتطوير تطبيق المتجر على الجوال، مرتبطاً بـ PrestaShop",
        "result": "التطبيق جاهز، في الاختبارات الأخيرة قبل نشره على المتاجر"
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
            "text": "كود TypeScript واحد (React Native وExpo) يُنتج تطبيقَي iPhone وAndroid. يمر التطبيق عبر وحدة PrestaShop تعتمد على الأصناف الموجودة في المتجر: التوصيل، والدفع، والزبائن، والطلبات، والوفاء، وتسجيل الدخول والتحقق. دون قاعدة بيانات مكررة. REST API."
          },
          {
            "heading": "التكامل والبيانات",
            "text": "الدفع بالبطاقة على الصفحة الآمنة للبنك (CMI)، والدفع عند الاستلام، ومصاريف الشحن يحسبها الناقل، ونقاط الوفاء تُقرأ من وحدة الوفاء في الموقع."
          },
          {
            "heading": "دوري ومسؤولياتي",
            "text": "التصميم، وتطوير التطبيق ووحدة PrestaShop، والاختبارات، وتحضير النشر على App Store وGoogle Play."
          }
        ]
      },
      "sections": [
        {
          "heading": "السياق",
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
            "صممت وطورت وحدة الوفاء المخصصة على PrestaShop لتوحيد قواعد البرنامج. لا يقتصر العمل على دمج وحدة خارجية جاهزة؛ يستخدم التطبيق هذه القواعد دون تكرارها.",
            "يعرض أحد التبويبات بطاقة الوفاء ورمزها الشريطي ورصيد النقاط. عند الصندوق، يقرأ ماسح المتجر الرمز مباشرة من الشاشة. ترى الزبونة نقاطها المتاحة والقادمة وسجل مشترياتها على الإنترنت وفي المتاجر، وتستعمل نقاطها عند الطلب.",
            "وتبقى القواعد هي قواعد وحدة الوفاء في الموقع: لا ينسخ التطبيق أياً منها، فكل تغيير في البرنامج يسري في كل مكان في الوقت نفسه."
          ]
        },
        {
          "heading": "بنية متعددة القنوات بقواعد عمل موحدة",
          "paragraphs": [
            "يربط النظام المركزي الموجود لدى المجموعة الموقع والتطبيقات بأنظمة صناديق المتاجر. يميز المخطط بين هذا التكامل ووحدة PrestaShop التي طورتها، ولا يفترض اتصالاً مباشراً بين التطبيق والصناديق."
          ],
          "architecture": {
            "nodes": [
              "تطبيق iOS / Android — React Native, Expo, TypeScript",
              "متجر PrestaShop — REST API والخدمات الموجودة",
              "وحدة الوفاء المخصصة — قواعد مركزية في PrestaShop"
            ],
            "bridge": "الموقع والتطبيقات ↔ النظام المركزي للمجموعة ↔ صناديق المتاجر"
          }
        },
        {
          "heading": "دوري ومسؤولياتي",
          "paragraphs": [
            "كان النظام المركزي للمجموعة وأنظمة الصناديق موجودين مسبقاً. يشمل عملي التطبيق ووحدات PrestaShop وتكاملها مع هذه البيئة."
          ],
          "list": [
            "تصميم بنية التطبيق وتطويره باستخدام React Native وExpo.",
            "تطوير وحدة PrestaShop ووحدة الوفاء المخصصة.",
            "دمج واجهات API وحسابات العملاء والطلبات وقواعد العمل الموجودة.",
            "دمج دفع CMI على صفحة البنك وخدمات توصيل Sendit.",
            "الاختبار وتصحيح الأخطاء والتحضير للنشر على iOS وAndroid."
          ]
        },
        {
          "heading": "ما تم تطويره والخطوات القادمة",
          "paragraphs": [
            "تم تطوير الكتالوج والسلة والطلب وحساب العميل والوفاء. النشر على المتاجر قادم. الإشعارات الفورية قيد التطوير وليست ضمن الوظائف المسلّمة.",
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
      "result": "تم تطوير الكتالوج والسلة والطلب وحساب العميل والوفاء. النشر على المتاجر قادم. الإشعارات الفورية قيد التطوير وليست ضمن الوظائف المسلّمة.",
      "highlights": [
        "التجارة عبر الجوال · React Native / Expo",
        "وفاء مخصص · PrestaShop / PHP",
        "تجارة موحدة · الويب والجوال والمتاجر"
      ],
      "mediaCaption": "فيديو العرض الحالي محفوظ بهويته المجهّلة. لا يُكشف عن اسم العلامة أو المجموعة."
    }
  }
};

export default study;
