// Case study: Simtis Studio, the in-house AI studio for model shots. Store and user identities remain private.
import type { CaseStudy } from './types';

const study: CaseStudy = {
  professionalRole: 'AI Application Developer - Fashion Visual Studio',
  slug: 'ai-fashion-visuals-studio',
  projectId: 11,
  published: '2026-11-10',
  video: {
    src: '/videos/projects/ai-fashion-studio.mp4',
    poster: '/videos/projects/ai-fashion-studio-poster.webp',
    width: 720,
    height: 900,
    duration: 56,
    uploadDate: '2026-11-09',
  },
  text: {
    fr: {
      title: "Plateforme IA de création de contenus et de catalogues commerciaux",
      resultHeading: 'Résultats et valeur métier',
      metaTitle: 'Studio IA de visuels mode et fiches produit',
      metaDescription:
        "Un studio IA interne qui transforme la photo d'un châle en visuels portés par mannequin, avec validation, quotas par magasin et fiches produit en trois langues.",
      sector: 'Mode & retail · IA générative',
      lead: "J’ai conçu et développé seul deux outils en production, un module PrestaShop et une application interne pour les magasins. Les équipes peuvent créer des images, des vidéos et des catalogues PDF à partir des produits.",
      brief: {
        mission: "Conception et développement d'un studio IA interne, de la génération d'images à la fiche produit",
        result: "Des visuels portés en quelques clics au lieu d'une séance photo",
      },
      technical: {
        "heading": "Fiche technique du projet",
        "groups": [
          {
            "heading": "Stack utilisée",
            "text": "React, Node.js, PrestaShop, OpenAI, FASHN AI, IA générative, Accès par rôle, FR / EN / AR (RTL)"
          },
          {
            "heading": "Architecture et fonctionnement",
            "text": "Studio interne avec file de génération partagée, quotas par boutique, accès par rôle et validation des visuels avant utilisation."
          },
          {
            "heading": "Intégrations et données",
            "text": "OpenAI et FASHN AI pour la génération et l’essayage virtuel ; fiches produit multilingues exportées en PDF."
          },
          {
            "heading": "Mon rôle et mes responsabilités",
            "text": "Compréhension des besoins des magasins, conception des parcours, développement du studio et intégration des moteurs IA."
          }
        ]
      },
      sections: [
        {
          "heading": "Du premier prototype aux outils en production",
          "paragraphs": [
            "Après un shooting, les photos arrivaient parfois une semaine plus tard, voire davantage. Les formats et les fonds variaient, puis il fallait encore associer chaque image au bon produit. J’ai donc créé trois scénarios Make avec Airtable et FASHN AI, avec validation par email après chaque génération.",
            "Dans le back-office PrestaShop, l’utilisateur recherche une référence, compare les aperçus et choisit la photo source. Le module appelle directement les API IA et associe le visuel validé au produit. L’historique par utilisateur et par référence aide à éviter les doublons.",
            "Pour rendre ce travail accessible aux responsables de magasin, j’ai développé une application React et Node.js avec stockage interne sur fichiers. Des modèles de consignes permettent de produire des visuels de vitrine ou des compositions à une, deux ou quatre vues.",
            "FASHN AI et OpenAI génèrent les images. FASHN AI produit aussi les vidéos et OpenAI traduit les informations sur les produits, les marques et les catégories.",
            "Les équipes peuvent partager un catalogue PDF par catégorie avec la présentation et les coordonnées de la marque, ou un catalogue par produit qui regroupe les coloris et leurs caractéristiques communes. L’application génère le PDF automatiquement et adapte la mise en page au nombre de produits et de variantes."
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
                "Production",
                "Intégration d’OpenAI et de FASHN AI pour créer des visuels portés à partir des photos produit."
              ],
              [
                "Gestion des boutiques",
                "File de génération partagée, quotas par boutique et accès par rôle."
              ],
              [
                "Publication",
                "Validation humaine des images et export des fiches en trois langues."
              ]
            ]
          }
        },
        {
          heading: 'Le contexte',
          paragraphs: [
            "Le groupe vend des châles et des foulards dans un réseau de magasins, sur son site et sur les réseaux sociaux. Chaque nouveau motif a besoin d'images où il est porté : ce sont elles qui font vendre. Mais une séance photo par collection coûte cher et prend du temps, si bien que beaucoup de produits partaient en ligne avec une simple photo à plat.",
            "Les commerciaux des magasins, eux, voulaient pouvoir envoyer rapidement à un client un visuel soigné du produit qu'il demande.",
          ],
        },
        {
          heading: 'Le défi',
          paragraphs: [
            "Générer une image par IA est devenu facile. En faire un outil fiable pour toute une équipe l'est beaucoup moins. Il fallait :",
          ],
          list: [
            'des visuels fidèles au produit : le motif, les couleurs et les bordures ne doivent jamais être inventés ;',
            "une image de marque cohérente d'un magasin à l'autre ;",
            'des coûts maîtrisés, puisque chaque génération est payante ;',
            'un outil que des commerciaux utilisent sans formation technique.',
          ],
        },
        {
          heading: "Ce que j'ai fait",
          steps: [
            {
              heading: 'Partir du travail réel des magasins',
              paragraphs: [
                "Avant de développer, j'ai observé comment le marketing et les commerciaux préparent leurs visuels, et ce qui les bloquait. Le parcours de l'outil suit ce travail : le tableau de bord signale les produits du magasin qui n'ont pas encore d'image portée, les plus en stock d'abord, et un clic ouvre le studio déjà rempli.",
              ],
            },
            {
              heading: "Deux moteurs d'IA, chacun pour son usage",
              paragraphs: [
                "Le studio propose deux moteurs : l'un pour les mises en scène vivantes, les affiches et les demandes libres, l'autre pour un essayage virtuel fidèle sur la photo d'un mannequin. Le commercial choisit la façon de porter le châle, la pose, le décor (riad, médina, terrasse, studio…) et le style photo, puis enregistre ses combinaisons préférées pour garder une série homogène.",
                "Le produit vient du catalogue numérique interne ou d'une photo déposée directement. Plusieurs coloris se lancent en une fois, avec la même mise en scène.",
              ],
            },
            {
              heading: 'Une file partagée et des quotas par magasin',
              paragraphs: [
                "Les générations passent par une file d'attente commune, traitée sur le serveur : on peut fermer la page, le résultat attend dans l'historique. Chaque magasin dispose d'un crédit journalier et mensuel par moteur, et une génération annulée avant son départ n'est pas décomptée.",
              ],
            },
            {
              heading: 'Une validation avant toute publication',
              paragraphs: [
                "Chaque visuel est d'abord « à valider ». Le chef de zone l'approuve, ou le renvoie avec un commentaire précis, par exemple un motif déformé sur l'épaule, et le commercial le régénère en un clic. Un visuel reste privé tant qu'il n'est pas ajouté à la fiche produit.",
              ],
            },
            {
              heading: 'Des fiches produit partagées, en trois langues',
              paragraphs: [
                "Chaque motif a une fiche unique, commune à tous les magasins : noms et descriptions en français, en anglais et en arabe, caractéristiques, coloris et visuels. Avant de générer, un commercial voit si un autre magasin a déjà publié un bon visuel, ce qui évite de payer deux fois la même image. La fiche s'exporte en PDF ou en image, prête à envoyer à un client, et un visuel peut devenir un court clip vidéo.",
                "L'interface elle-même existe en français, en anglais et en arabe, avec une mise en page de droite à gauche.",
              ],
            },
          ],
        },
      ],
      result:
        "Dans PrestaShop, il faut environ deux minutes pour sélectionner la photo source, générer le visuel, le valider et l’associer à la fiche produit. Le coût de génération varie de 0,10 à 0,50 USD par image selon la résolution et la qualité choisies.",
    },
    en: {
      title: "AI platform for product content and sales catalogues",
      resultHeading: 'Results and business value',
      metaTitle: 'AI fashion visuals studio and product listings',
      metaDescription:
        'An in-house AI studio that turns a photo of a shawl into model shots, with an approval step, quotas per store and product sheets in three languages.',
      sector: 'Fashion retail · Generative AI',
      lead: "I independently designed and built two production tools, a PrestaShop module and an internal store application for creating product imagery, videos and PDF catalogues.",
      brief: {
        mission: 'Design and development of an in-house AI studio, from image generation to the product sheet',
        result: 'Model shots in a few clicks instead of a photo shoot',
      },
      technical: {
        "heading": "Project technical overview",
        "groups": [
          {
            "heading": "Technology stack",
            "text": "React, Node.js, PrestaShop, OpenAI, FASHN AI, Generative AI, Role-based access, FR / EN / AR (RTL)"
          },
          {
            "heading": "Architecture and workflows",
            "text": "Internal studio with a shared generation queue, store quotas, role-based access and visual approval before use."
          },
          {
            "heading": "Integrations and data",
            "text": "OpenAI and FASHN AI for generation and virtual try-on; multilingual product sheets exported as PDFs."
          },
          {
            "heading": "My role and responsibilities",
            "text": "Understanding store needs, designing workflows, developing the studio and integrating AI engines."
          }
        ]
      },
      sections: [
        {
          "heading": "From prototype to production",
          "paragraphs": [
            "Agency photos could take a week or more to arrive after a shoot. Formats and backgrounds varied, and staff still had to match images to products. I built three Make scenarios with Airtable, FASHN AI and email approval after each generation.",
            "In PrestaShop, users look up a reference, compare previews and select a source photo. The module calls AI APIs directly and assigns approved images to the product. A history by user and reference helps prevent duplicate work.",
            "I built a React and Node.js application with internal file storage for store managers. Prompt templates cover storefront images and single, double or four-view layouts.",
            "FASHN AI and OpenAI generate images. FASHN AI also creates videos, while OpenAI translates product, brand and category information.",
            "Teams can share PDF catalogues by category with a brand introduction and contact details, or show colour variants alongside shared specifications in a single-product catalogue. The application generates the PDF automatically and adjusts the layout to the number of products and variants."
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
                "Generation",
                "Integrated OpenAI and FASHN AI to create model images from product photos."
              ],
              [
                "Store access",
                "Built a shared queue with store quotas and role-based access."
              ],
              [
                "Publishing",
                "Added human review and trilingual product sheet exports."
              ]
            ]
          }
        },
        {
          heading: 'The context',
          paragraphs: [
            'The group sells shawls and scarves through a network of stores, on its website and on social media. Every new pattern needs pictures of it being worn: those are what sell. But a photo shoot for each collection is expensive and slow, so many products went online with a flat photo only.',
            'Sales staff in the stores also wanted to send a customer a polished picture of the product they were asking about, quickly.',
          ],
        },
        {
          heading: 'The challenge',
          paragraphs: ['Generating an image with AI has become easy. Turning it into a reliable tool for a whole team is much harder. It had to deliver:'],
          list: [
            'images faithful to the product: the pattern, colours and borders must never be made up;',
            'a consistent brand image from one store to the next;',
            'controlled costs, since every generation is paid for;',
            'a tool that sales staff use without any technical training.',
          ],
        },
        {
          heading: 'What I did',
          steps: [
            {
              heading: 'Starting from how the stores actually work',
              paragraphs: [
                'Before building anything, I watched how marketing and sales staff prepare their visuals and what held them back. The tool follows that work: the dashboard flags the store’s products that have no model shot yet, best-stocked first, and one click opens the studio already filled in.',
              ],
            },
            {
              heading: 'Two AI engines, each for its own job',
              paragraphs: [
                'The studio offers two engines: one for lively scenes, posters and free requests, the other for a faithful virtual try-on on a photo of a model. Staff choose how the shawl is worn, the pose, the setting (riad, medina, terrace, studio and more) and the photo style, then save their favourite combinations to keep a series consistent.',
                'The product comes from the internal digital catalogue or from a photo uploaded directly. Several colourways can be launched at once with the same setting.',
              ],
            },
            {
              heading: 'A shared queue and quotas per store',
              paragraphs: [
                'Generations go through a shared queue processed on the server: you can close the page and the result waits in your history. Each store has a daily and monthly allowance per engine, and a generation cancelled before it starts is not counted.',
              ],
            },
            {
              heading: 'Approval before anything is published',
              paragraphs: [
                'Every image starts as “to review”. The area manager approves it, or sends it back with a precise comment, such as a pattern distorted on the shoulder, and the salesperson regenerates it in one click. An image stays private until it is added to the product sheet.',
              ],
            },
            {
              heading: 'Shared product sheets in three languages',
              paragraphs: [
                'Each pattern has a single sheet shared by every store: names and descriptions in French, English and Arabic, specifications, colourways and images. Before generating, a salesperson can see whether another store has already published a good image, which avoids paying twice for the same picture. The sheet exports as a PDF or an image ready to send to a customer, and an image can be turned into a short video clip.',
                'The interface itself is available in French, English and Arabic, with a right-to-left layout.',
              ],
            },
          ],
        },
      ],
      result:
        "In PrestaShop, selecting the source photo, generating the image, approving it and assigning it to the product takes about two minutes in total. Generation costs range from USD 0.10 to USD 0.50 per image depending on resolution and quality.",
    },
    ar: {
      title: "منصة ذكاء اصطناعي لإنشاء محتوى المنتجات والكتالوجات التجارية",
      resultHeading: 'النتائج والقيمة التجارية',
      metaTitle: 'استوديو ذكاء اصطناعي لصور الأزياء وبطاقات المنتجات',
      metaDescription:
        'استوديو ذكاء اصطناعي داخلي يحوّل صورة شال إلى صور ملبوسة على عارضات، مع خطوة موافقة وحصص لكل متجر وبطاقات منتجات بثلاث لغات.',
      sector: 'الأزياء والتجزئة · الذكاء الاصطناعي التوليدي',
      lead: "صممت وطورت بمفردي أداتين مستخدمتين فعلياً، وحدة PrestaShop وتطبيقاً داخلياً للمتاجر لإنتاج الصور والفيديو والكتالوجات بصيغة PDF.",
      brief: {
        mission: 'تصميم وتطوير استوديو ذكاء اصطناعي داخلي، من توليد الصور إلى بطاقة المنتج',
        result: 'صور ملبوسة ببضع نقرات بدل جلسة تصوير',
      },
      technical: {
        "heading": "الملف التقني للمشروع",
        "groups": [
          {
            "heading": "التقنيات المستخدمة",
            "text": "React, Node.js, PrestaShop, OpenAI, FASHN AI, الذكاء الاصطناعي التوليدي, صلاحيات حسب الدور, FR / EN / AR (RTL)"
          },
          {
            "heading": "البنية ومسارات العمل",
            "text": "استوديو داخلي بطابور توليد مشترك وحصص لكل متجر وصلاحيات حسب الدور واعتماد الصور قبل الاستخدام."
          },
          {
            "heading": "التكامل والبيانات",
            "text": "OpenAI وFASHN AI للتوليد والتجربة الافتراضية، وبطاقات منتجات متعددة اللغات تُصدّر بصيغة PDF."
          },
          {
            "heading": "دوري ومسؤولياتي",
            "text": "فهم احتياجات المتاجر وتصميم المسارات وتطوير الاستوديو ودمج محركات الذكاء الاصطناعي."
          }
        ]
      },
      sections: [
        {
          "heading": "من النموذج الأولي إلى الاستخدام الفعلي",
          "paragraphs": [
            "كان تسليم الصور يستغرق أسبوعاً أو أكثر بعد التصوير، مع اختلاف الخلفيات والمقاسات والحاجة إلى ربط الصور بالمنتجات. أنشأت ثلاثة سيناريوهات على Make باستخدام Airtable وFASHN AI مع اعتماد النتائج عبر البريد الإلكتروني.",
            "يبحث المستخدم في PrestaShop عن مرجع المنتج ويختار الصورة من المعاينات. تتصل الوحدة مباشرة بواجهات الذكاء الاصطناعي وتربط الصورة المعتمدة بالمنتج. يساعد سجل المستخدمين والمراجع على تجنب التكرار.",
            "طورت تطبيقاً لمديري المتاجر باستخدام React وNode.js مع تخزين داخلي في ملفات. توفر قوالب التعليمات صوراً للواجهة وعروضاً بمنظور واحد أو اثنين أو أربعة.",
            "تنتج FASHN AI وOpenAI الصور، وتنتج FASHN AI الفيديو، بينما تترجم OpenAI معلومات المنتجات والعلامات والفئات.",
            "يمكن مشاركة كتالوج PDF لفئة مع تعريف بالعلامة وبيانات الاتصال، أو كتالوج لمنتج يجمع الألوان والمواصفات المشتركة. ينشئ التطبيق ملف PDF تلقائياً ويضبط تخطيط الصفحات وفق عدد المنتجات والمتغيرات."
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
                "الإنتاج",
                "دمجت OpenAI وFASHN AI لإنشاء صور تعرض المنتجات على عارضات."
              ],
              [
                "المتاجر",
                "طورت قائمة انتظار مشتركة وحصصاً لكل متجر وصلاحيات حسب الدور."
              ],
              [
                "النشر",
                "أضفت مراجعة بشرية وتصدير بطاقات المنتجات بثلاث لغات."
              ]
            ]
          }
        },
        {
          heading: 'السياق',
          paragraphs: [
            'تبيع المجموعة الشالات والوشاحات عبر شبكة من المتاجر وعلى موقعها ووسائل التواصل. كل تصميم جديد يحتاج إلى صور يظهر فيها ملبوساً، فهي التي تبيع. لكن جلسة تصوير لكل مجموعة مكلفة وبطيئة، لذلك كانت منتجات كثيرة تُنشر بصورة مسطحة فقط.',
            'أما مستشارو المبيعات في المتاجر، فكانوا يريدون إرسال صورة أنيقة للمنتج الذي يسأل عنه الزبون، بسرعة.',
          ],
        },
        {
          heading: 'التحدي',
          paragraphs: ['أصبح توليد صورة بالذكاء الاصطناعي أمراً سهلاً، لكن تحويله إلى أداة موثوقة لفريق كامل أصعب بكثير. كان المطلوب:'],
          list: [
            'صوراً وفية للمنتج: لا يُخترع أبداً التصميم ولا الألوان ولا الحواف؛',
            'صورة علامة متناسقة من متجر إلى آخر؛',
            'تكاليف متحكَّماً فيها، لأن كل عملية توليد مدفوعة؛',
            'أداة يستخدمها فريق المبيعات دون أي تكوين تقني.',
          ],
        },
        {
          heading: 'ما قمت به',
          steps: [
            {
              heading: 'الانطلاق من العمل الفعلي للمتاجر',
              paragraphs: [
                'قبل التطوير، لاحظت كيف يُعدّ فريق التسويق والمبيعات صورهم وما الذي يعيقهم. وتتبع الأداة هذا العمل: تشير لوحة المتابعة إلى منتجات المتجر التي لا صورة ملبوسة لها بعد، بدءاً بالأكثر توفراً في المخزون، ونقرة واحدة تفتح الاستوديو معبأً مسبقاً.',
              ],
            },
            {
              heading: 'محرّكان للذكاء الاصطناعي، لكل منهما دوره',
              paragraphs: [
                'يقدم الاستوديو محرّكين: أحدهما للمشاهد الحية والملصقات والطلبات الحرة، والآخر لتجربة افتراضية وفية على صورة عارضة. يختار المستشار طريقة ارتداء الشال والوضعية والخلفية (رياض، مدينة قديمة، شرفة، استوديو...) وأسلوب التصوير، ثم يحفظ تركيباته المفضلة للحفاظ على سلسلة متناسقة.',
                'يأتي المنتج من الكتالوج الرقمي الداخلي أو من صورة تُرفع مباشرة، ويمكن إطلاق عدة ألوان دفعة واحدة بالإخراج نفسه.',
              ],
            },
            {
              heading: 'طابور مشترك وحصص لكل متجر',
              paragraphs: [
                'تمر عمليات التوليد عبر طابور مشترك يُعالَج على الخادم: يمكن إغلاق الصفحة، فالنتيجة تنتظر في السجل. ولكل متجر رصيد يومي وشهري لكل محرّك، ولا تُحتسب عملية أُلغيت قبل انطلاقها.',
              ],
            },
            {
              heading: 'موافقة قبل أي نشر',
              paragraphs: [
                'تبدأ كل صورة بحالة «قيد المراجعة». يوافق عليها مسؤول المنطقة، أو يعيدها مع ملاحظة دقيقة، مثل تصميم مشوّه على الكتف، فيعيد المستشار توليدها بنقرة. وتبقى الصورة خاصة ما لم تُضف إلى بطاقة المنتج.',
              ],
            },
            {
              heading: 'بطاقات منتجات مشتركة بثلاث لغات',
              paragraphs: [
                'لكل تصميم بطاقة واحدة مشتركة بين جميع المتاجر: الأسماء والأوصاف بالفرنسية والإنجليزية والعربية، والخصائص، والألوان، والصور. وقبل التوليد، يرى المستشار إن كان متجر آخر قد نشر صورة جيدة، فيتجنب دفع ثمن الصورة نفسها مرتين. وتُصدَّر البطاقة بصيغة PDF أو صورة جاهزة لإرسالها إلى زبون، ويمكن تحويل صورة إلى مقطع فيديو قصير.',
                'والواجهة نفسها متوفرة بالفرنسية والإنجليزية والعربية، مع تخطيط من اليمين إلى اليسار.',
              ],
            },
          ],
        },
      ],
      result:
        "يستغرق اختيار الصورة الأصلية وتوليد الصورة الجديدة واعتمادها وربطها بالمنتج في PrestaShop نحو دقيقتين إجمالاً. وتتراوح تكلفة توليد الصورة الواحدة بين 0.10 و0.50 دولار أمريكي حسب الدقة والجودة.",
    },
  },
};

export default study;
