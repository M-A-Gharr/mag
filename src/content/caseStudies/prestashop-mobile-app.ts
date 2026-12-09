// Case study: iOS and Android app for the PrestaShop store of project 8. Not yet on the stores
// (comingSoon). As for project 8, the brand, its group, its other brands and internal figures
// (costs, dates, decisions) are not named.
import type { CaseStudy } from './types';

const study: CaseStudy = {
  slug: 'prestashop-mobile-app',
  projectId: 19,
  published: '2026-12-09',
  comingSoon: true,
  relatedSlugs: ['prestashop-redesign-multilingual-seo'],
  video: {
    src: '/videos/projects/prestashop-mobile-app.mp4',
    poster: '/videos/projects/prestashop-mobile-app-poster.webp',
    width: 1920,
    height: 1080,
    duration: 42,
    uploadDate: '2026-12-09',
  },
  /** Fallback if the video is removed: a mock-up with a fictional brand. */
  image: {
    src: '/images/prestashop-mobile-app/app-screens.webp',
    srcSet: '/images/prestashop-mobile-app/app-screens-400.webp 400w, /images/prestashop-mobile-app/app-screens-800.webp 800w, /images/prestashop-mobile-app/app-screens.webp 1328w',
    width: 1328,
    height: 925,
  },
  text: {
    fr: {
      title: 'Une application mobile iOS et Android branchée sur une boutique PrestaShop',
      metaTitle: 'Application mobile iOS et Android pour PrestaShop',
      metaDescription:
        'Application iPhone et Android reliée à une boutique PrestaShop : catalogue, commande, paiement par carte ou à la livraison, carte de fidélité scannée en magasin.',
      sector: 'Mode · Application mobile e-commerce',
      imageAlt: "Maquette de l'application : accueil, catégorie et fiche produit, avec une marque et des produits fictifs",
      lead:
        "Pour la marque de châles et de foulards dont je gère la boutique PrestaShop, j'ai développé une application iPhone et Android branchée directement sur le site : mêmes produits, mêmes prix, mêmes commandes. La cliente y commande, paie et présente sa carte de fidélité en magasin. Le développement est terminé ; l'application arrive bientôt sur l'App Store et Google Play.",
      brief: {
        mission: "Concevoir et développer l'application mobile de la boutique, reliée à PrestaShop",
        result: 'Application terminée, en derniers tests avant sa publication sur les stores',
      },
      technical: {
        heading: 'Fiche technique du projet',
        groups: [
          { heading: 'Stack utilisée', text: 'React Native, Expo, TypeScript, PrestaShop, PHP, CMI, Sendit' },
          {
            heading: 'Architecture et fonctionnement',
            text: "Un seul code TypeScript (React Native et Expo) produit l'application iPhone et Android. Elle passe par un module PrestaShop qui s'appuie sur les classes existantes de la boutique : livraison, paiement, clients, commandes, fidélité, connexion et vérification. Aucune base de données en double.",
          },
          {
            heading: 'Intégrations et données',
            text: 'Paiement par carte sur la page sécurisée de la banque (CMI), paiement à la livraison, frais de port calculés par le transporteur, points de fidélité lus dans le module fidélité du site.',
          },
          {
            heading: 'Mon rôle et mes responsabilités',
            text: "Conception, développement de l'application et du module PrestaShop, tests et préparation de la publication sur l'App Store et Google Play.",
          },
        ],
      },
      sections: [
        {
          heading: 'Le contexte',
          paragraphs: [
            "La marque vend en ligne et dans un réseau de boutiques. Ses clientes achètent surtout depuis leur téléphone, et son programme de fidélité réunit les achats faits sur le site et en magasin. Il lui manquait une application qui reste sur le téléphone de la cliente et porte sa carte de fidélité.",
          ],
        },
        {
          heading: 'Le défi',
          paragraphs: ['L’application devait :'],
          list: [
            'reprendre tout le parcours du site, en français, en anglais et en arabe ;',
            'utiliser les mêmes produits, prix, promotions et commandes que la boutique, sans rien ressaisir ;',
            'accepter le paiement à la livraison et la carte bancaire sans que les données de carte passent par l’application ;',
            'remplacer la carte de fidélité en plastique, lue par les douchettes des magasins.',
          ],
        },
        {
          heading: "Ce que j'ai fait",
          steps: [
            {
              heading: 'Une application branchée sur PrestaShop',
              paragraphs: [
                "J'ai écrit l'application en TypeScript avec React Native et Expo : un seul code produit la version iPhone et la version Android. Elle passe par un module PrestaShop que j'ai développé et qui s'appuie sur l'existant : il réutilise les classes de la boutique pour la livraison, le paiement, les clients, les commandes, la fidélité, la connexion et la vérification, au lieu de recoder ces règles.",
                "Une commande passée dans l'application arrive dans le back-office comme une commande du site : même préparation, même transporteur, mêmes statuts. L'équipe e-commerce n'a pas de second outil à gérer.",
              ],
            },
            {
              heading: 'Le parcours complet, en trois langues',
              paragraphs: [
                "Accueil avec les campagnes, les meilleures ventes et les boutiques, catalogue par catégorie avec filtres et recherche, fiche produit avec la disponibilité en magasin, panier avec code promo et seuil de livraison gratuite, puis compte et suivi des commandes. L'application reprend l'identité de la marque, et la version arabe se lit de droite à gauche.",
              ],
            },
            {
              heading: 'Commande et paiement',
              paragraphs: [
                "La cliente choisit son adresse, voit les frais de livraison calculés par le transporteur, puis paie à la livraison ou par carte. Le paiement par carte se fait sur la page sécurisée de la banque : les données de carte ne passent ni par l'application ni par le serveur. En cas de refus, le panier reste intact.",
              ],
            },
            {
              heading: 'La carte de fidélité dans le téléphone',
              paragraphs: [
                "Un onglet affiche la carte de fidélité, son code-barres et le solde de points. En caisse, la douchette du magasin lit le code directement sur l'écran. La cliente voit ses points disponibles et à venir, l'historique de ses achats en ligne et en magasin, et utilise ses points au moment de commander.",
                "Les règles restent celles du module fidélité du site : l'application n'en recopie aucune, donc tout changement du programme s'applique partout en même temps.",
              ],
            },
            {
              heading: 'Un socle réutilisable',
              paragraphs: [
                "Le code est pensé pour servir à d'autres marques du même groupe : chacune pourra avoir sa propre application, à ses couleurs, en reliant son site PrestaShop au même module.",
              ],
            },
          ],
        },
      ],
      result:
        "Le développement est terminé : catalogue, commande, paiement et carte de fidélité fonctionnent sur iPhone et Android. L'application est en derniers tests et sera bientôt disponible sur l'App Store et Google Play.",
    },
    en: {
      title: 'An iOS and Android app connected to a PrestaShop store',
      metaTitle: 'iOS and Android mobile app for PrestaShop',
      metaDescription:
        'An iPhone and Android app connected to a PrestaShop store: catalogue, checkout, card or cash-on-delivery payment, loyalty card scanned in store.',
      sector: 'Fashion · E-commerce mobile app',
      imageAlt: 'App mock-up: home, category and product screens, with a fictional brand and products',
      lead:
        'For the scarf and shawl brand whose PrestaShop store I run, I built an iPhone and Android app connected directly to the site: same products, same prices, same orders. Customers order, pay and show their loyalty card in store from it. Development is complete; the app is coming soon to the App Store and Google Play.',
      brief: {
        mission: 'Design and build the store’s mobile app, connected to PrestaShop',
        result: 'App complete, in final testing before release on the stores',
      },
      technical: {
        heading: 'Project technical overview',
        groups: [
          { heading: 'Technology stack', text: 'React Native, Expo, TypeScript, PrestaShop, PHP, CMI, Sendit' },
          {
            heading: 'Architecture and workflows',
            text: 'A single TypeScript codebase (React Native and Expo) produces both the iPhone and Android apps. It goes through a PrestaShop module built on the store’s existing classes: shipping, payment, customers, orders, loyalty, login and verification. No duplicate database.',
          },
          {
            heading: 'Integrations and data',
            text: 'Card payment on the bank’s secure page (CMI), cash on delivery, shipping costs calculated by the carrier, loyalty points read from the site’s loyalty module.',
          },
          {
            heading: 'My role and responsibilities',
            text: 'Design, development of the app and the PrestaShop module, testing and preparation of the App Store and Google Play release.',
          },
        ],
      },
      sections: [
        {
          heading: 'The context',
          paragraphs: [
            'The brand sells online and through a network of stores. Its customers mostly shop from their phones, and its loyalty programme brings together purchases made on the site and in store. What it lacked was an app that stays on the customer’s phone and carries her loyalty card.',
          ],
        },
        {
          heading: 'The challenge',
          paragraphs: ['The app had to:'],
          list: [
            'cover the whole site journey, in French, English and Arabic;',
            'use the store’s own products, prices, promotions and orders, with nothing entered twice;',
            'accept cash on delivery and card payment without card data ever passing through the app;',
            'replace the plastic loyalty card, read by the stores’ barcode scanners.',
          ],
        },
        {
          heading: 'What I did',
          steps: [
            {
              heading: 'An app connected to PrestaShop',
              paragraphs: [
                'I wrote the app in TypeScript with React Native and Expo: a single codebase produces both the iPhone and Android versions. It goes through a PrestaShop module I built on top of what already existed: it reuses the store’s classes for shipping, payment, customers, orders, loyalty, login and verification instead of rewriting those rules.',
                'An order placed in the app reaches the back office like a site order: same preparation, same carrier, same statuses. The e-commerce team has no second tool to manage.',
              ],
            },
            {
              heading: 'The full journey, in three languages',
              paragraphs: [
                'A homepage with campaigns, best sellers and stores, a catalogue by category with filters and search, product pages with in-store availability, a cart with promo codes and the free-shipping threshold, then the account and order tracking. The app carries the brand’s identity, and the Arabic version reads right to left.',
              ],
            },
            {
              heading: 'Checkout and payment',
              paragraphs: [
                'The customer picks her address, sees shipping costs calculated by the carrier, then pays on delivery or by card. Card payment happens on the bank’s secure page: card data never passes through the app or the server. If a payment is declined, the cart stays intact.',
              ],
            },
            {
              heading: 'The loyalty card on the phone',
              paragraphs: [
                'One tab shows the loyalty card, its barcode and the points balance. At the till, the store’s scanner reads the code straight from the screen. The customer sees her available and pending points and the history of her online and in-store purchases, and uses her points at checkout.',
                'The rules stay those of the site’s loyalty module: the app copies none of them, so any change to the programme applies everywhere at once.',
              ],
            },
            {
              heading: 'A reusable base',
              paragraphs: [
                'The code is built to serve other brands of the same group: each one can have its own app, in its own colours, by connecting its PrestaShop site to the same module.',
              ],
            },
          ],
        },
      ],
      result:
        'Development is complete: catalogue, checkout, payment and the loyalty card work on iPhone and Android. The app is in final testing and coming soon to the App Store and Google Play.',
    },
    ar: {
      title: 'تطبيق جوال iOS وAndroid مرتبط بمتجر PrestaShop',
      metaTitle: 'تطبيق جوال iOS وAndroid لمتجر PrestaShop',
      metaDescription:
        'تطبيق iPhone وAndroid مرتبط بمتجر PrestaShop: الكتالوج، والطلب، والدفع بالبطاقة أو عند الاستلام، وبطاقة وفاء تُمسح في المتجر.',
      sector: 'الأزياء · تطبيق جوال للتجارة الإلكترونية',
      imageAlt: 'نموذج للتطبيق: الصفحة الرئيسية وصفحة الفئة وصفحة المنتج، بعلامة ومنتجات وهمية',
      lead:
        'لعلامة الشالات والوشاحات التي أدير متجرها على PrestaShop، طوّرت تطبيقاً لـ iPhone وAndroid مرتبطاً مباشرة بالموقع: نفس المنتجات، ونفس الأسعار، ونفس الطلبات. تطلب الزبونة منه وتدفع وتُظهر بطاقة وفائها في المتجر. انتهى التطوير، والتطبيق قريباً على App Store وGoogle Play.',
      brief: {
        mission: 'تصميم وتطوير تطبيق المتجر على الجوال، مرتبطاً بـ PrestaShop',
        result: 'التطبيق جاهز، في الاختبارات الأخيرة قبل نشره على المتاجر',
      },
      technical: {
        heading: 'الملف التقني للمشروع',
        groups: [
          { heading: 'التقنيات المستخدمة', text: 'React Native, Expo, TypeScript, PrestaShop, PHP, CMI, Sendit' },
          {
            heading: 'البنية ومسارات العمل',
            text: 'كود TypeScript واحد (React Native وExpo) يُنتج تطبيقَي iPhone وAndroid. يمر التطبيق عبر وحدة PrestaShop تعتمد على الأصناف الموجودة في المتجر: التوصيل، والدفع، والزبائن، والطلبات، والوفاء، وتسجيل الدخول والتحقق. دون قاعدة بيانات مكررة.',
          },
          {
            heading: 'التكامل والبيانات',
            text: 'الدفع بالبطاقة على الصفحة الآمنة للبنك (CMI)، والدفع عند الاستلام، ومصاريف الشحن يحسبها الناقل، ونقاط الوفاء تُقرأ من وحدة الوفاء في الموقع.',
          },
          {
            heading: 'دوري ومسؤولياتي',
            text: 'التصميم، وتطوير التطبيق ووحدة PrestaShop، والاختبارات، وتحضير النشر على App Store وGoogle Play.',
          },
        ],
      },
      sections: [
        {
          heading: 'السياق',
          paragraphs: [
            'تبيع العلامة على الإنترنت وفي شبكة من المتاجر. تشتري زبوناتها غالباً من الهاتف، ويجمع برنامج الوفاء مشترياتهن على الموقع وفي المتاجر. كان ينقصها تطبيق يبقى على هاتف الزبونة ويحمل بطاقة وفائها.',
          ],
        },
        {
          heading: 'التحدي',
          paragraphs: ['كان على التطبيق أن:'],
          list: [
            'يغطي مسار الموقع كاملاً، بالفرنسية والإنجليزية والعربية؛',
            'يستعمل نفس منتجات المتجر وأسعاره وعروضه وطلباته، دون إعادة إدخال أي شيء؛',
            'يقبل الدفع عند الاستلام والدفع بالبطاقة دون أن تمر بيانات البطاقة عبر التطبيق؛',
            'يعوّض بطاقة الوفاء البلاستيكية، وتقرأه ماسحات المتاجر.',
          ],
        },
        {
          heading: 'ما قمت به',
          steps: [
            {
              heading: 'تطبيق مرتبط بـ PrestaShop',
              paragraphs: [
                'كتبت التطبيق بـ TypeScript باستعمال React Native وExpo: كود واحد يُنتج نسخة iPhone ونسخة Android. ويمر عبر وحدة PrestaShop طوّرتها اعتماداً على الموجود: تعيد استعمال أصناف المتجر للتوصيل والدفع والزبائن والطلبات والوفاء وتسجيل الدخول والتحقق، بدل إعادة كتابة تلك القواعد.',
                'يصل الطلب المُرسل من التطبيق إلى لوحة الإدارة كطلب من الموقع: نفس التحضير، ونفس الناقل، ونفس الحالات. ولا يحتاج فريق التجارة الإلكترونية إلى أداة ثانية.',
              ],
            },
            {
              heading: 'المسار الكامل بثلاث لغات',
              paragraphs: [
                'صفحة رئيسية بالحملات والأكثر مبيعاً والمتاجر، وكتالوج حسب الفئة مع التصفية والبحث، وصفحات منتجات تُظهر التوفر في المتاجر، وسلة برمز ترويجي وحدّ الشحن المجاني، ثم الحساب وتتبع الطلبات. يحمل التطبيق هوية العلامة، وتُقرأ النسخة العربية من اليمين إلى اليسار.',
              ],
            },
            {
              heading: 'الطلب والدفع',
              paragraphs: [
                'تختار الزبونة عنوانها، وترى مصاريف الشحن التي يحسبها الناقل، ثم تدفع عند الاستلام أو بالبطاقة. يتم الدفع بالبطاقة على الصفحة الآمنة للبنك: لا تمر بيانات البطاقة عبر التطبيق ولا الخادم. وإذا رُفض الدفع تبقى السلة كما هي.',
              ],
            },
            {
              heading: 'بطاقة الوفاء في الهاتف',
              paragraphs: [
                'يعرض أحد التبويبات بطاقة الوفاء ورمزها الشريطي ورصيد النقاط. عند الصندوق، يقرأ ماسح المتجر الرمز مباشرة من الشاشة. ترى الزبونة نقاطها المتاحة والقادمة وسجل مشترياتها على الإنترنت وفي المتاجر، وتستعمل نقاطها عند الطلب.',
                'وتبقى القواعد هي قواعد وحدة الوفاء في الموقع: لا ينسخ التطبيق أياً منها، فكل تغيير في البرنامج يسري في كل مكان في الوقت نفسه.',
              ],
            },
            {
              heading: 'أساس قابل لإعادة الاستعمال',
              paragraphs: [
                'صُمّم الكود ليخدم علامات أخرى من المجموعة نفسها: يمكن لكل علامة أن يكون لها تطبيقها بألوانها، بربط موقعها على PrestaShop بالوحدة نفسها.',
              ],
            },
          ],
        },
      ],
      result:
        'انتهى التطوير: الكتالوج والطلب والدفع وبطاقة الوفاء تعمل على iPhone وAndroid. التطبيق في الاختبارات الأخيرة، وسيكون قريباً على App Store وGoogle Play.',
    },
  },
};

export default study;
