// Company identities are omitted; presentation captures use demonstration identities.
import type { CaseStudy } from './types';

const study: CaseStudy = {
  "professionalRole": "Full-Stack Developer & Product Owner - Social Prospecting & B2B CRM",
  "slug": "export-showcase-site-b2b-crm",
  "projectId": 12,
  "published": "2026-11-10",
  "relatedSlugs": [
    "industrial-multilingual-showcase",
    "b2b-lead-intelligence-platform"
  ],
  "video": {
    "src": "/videos/projects/export-showcase-2026.mp4",
    "poster": "/videos/projects/export-showcase-2026-poster.webp",
    "width": 1920,
    "height": 1080,
    "duration": 50,
    "uploadDate": "2026-11-29"
  },
  "text": {
    "fr": {
      "title": "Prospection sur les réseaux sociaux et CRM B2B international",
      "resultHeading": "Résultats et valeur métier",
      "metaTitle": "Prospection sur les réseaux sociaux et CRM B2B international",
      "metaDescription": "J’ai conçu et développé seul un CRM de prospection sociale, puis un site WordPress multilingue qui lui transmet les demandes des acheteurs par API.",
      "sector": "Textile · Site export & CRM B2B",
      "lead": "J’ai conçu et développé seul un CRM de prospection sociale, puis un site WordPress multilingue qui lui transmet les demandes des acheteurs par API.",
      "mediaCaption": "Nouvelle direction artistique : montage de captures du site actuel, avec identités et données de démonstration. Accueil, catalogue, produit, formulaire et mobile.",
      "brief": {
        "mission": "Conception du site international et du CRM de prospection B2B",
        "result": "Des collections accessibles en trois langues et un espace de suivi des demandes"
      },
      "technical": {
        "heading": "Fiche technique du projet",
        "groups": [
          {
            "heading": "Stack utilisée",
            "text": "React · TypeScript · TanStack Start · Supabase · PostgreSQL · Vercel · WordPress · Apify · OpenAI"
          },
          {
            "heading": "Architecture et parcours",
            "text": "Site WordPress en anglais, arabe et russe, associé à une application CRM distincte. Les demandes du site apparaissent dans la file de revue des candidats."
          },
          {
            "heading": "Mon rôle",
            "text": "Conception et développement intégral du projet, des premières lignes de code jusqu’à la mise en production."
          },
          {
            "heading": "SEO et performance",
            "text": "J’assure la maintenance et les évolutions du site et du CRM depuis leur mise en production."
          }
        ]
      },
      "sections": [
        {
          "heading": "Le besoin",
          "paragraphs": [
            "Depuis Dubaï, l’équipe cherchait à identifier des grossistes, distributeurs et détaillants dans plusieurs pays. Après une première expérience de CRM pour la prospection web, j’ai proposé un outil adapté aux réseaux sociaux et aux langues des marchés visés."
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
                "Site export",
                "Développement du site WordPress en anglais, arabe et russe, avec lecture de droite à gauche."
              ],
              [
                "Intégration",
                "Acheminement des demandes du site vers la file de revue du CRM distinct."
              ],
              [
                "Prospection",
                "Détection des doublons, notation par règles et planification des relances."
              ]
            ]
          }
        },
        {
          "heading": "Le CRM : organiser la prospection et la relation commerciale",
          "steps": [
            {
              "heading": "Une campagne par réseau et par pays",
              "paragraphs": [
                "Le commercial choisit Facebook, Instagram, TikTok ou Telegram, puis le pays. Chaque réseau a sa propre configuration Apify. L’application ajoute les mots-clés adaptés au pays et affiche le coût de chaque campagne."
              ]
            },
            {
              "heading": "Un score sur 100 que les commerciaux peuvent ajuster",
              "paragraphs": [
                "Le score tient compte de la visibilité du profil, de sa pertinence pour l’activité, de la date de dernière publication et du nombre d’abonnés. Les commerciaux peuvent modifier le poids de chaque critère. Des filtres SQL détectent les doublons avant validation."
              ]
            },
            {
              "heading": "Des candidats revus avant leur entrée au portefeuille",
              "paragraphs": [
                "Les recherches et les imports alimentent une file de candidats. Le commercial examine la source, la pertinence et les informations disponibles avant d’accepter, de rejeter ou de rattacher un candidat à une entreprise existante.",
                "Les commerciaux peuvent importer leurs listes et exporter la base du CRM. J’ai intégré OpenAI pour la traduction."
              ]
            },
            {
              "heading": "Des demandes du site dans le même espace",
              "paragraphs": [
                "Les demandes du site suivent leurs propres règles de filtrage et de notation. Transmises par API au CRM, elles sont vérifiées et validées par le commercial responsable du pays concerné."
              ]
            },
            {
              "heading": "Un suivi des opportunités et des relances",
              "paragraphs": [
                "Le parcours global va de la découverte à la revue, puis au portefeuille, au travail commercial, à l’opportunité et au client après une première affaire gagnée.",
                "À l’intérieur de ce parcours, l’opportunité possède sept statuts distincts : nouvelle, contact engagé, besoin identifié, devis envoyé, négociation, gagnée et perdue. Les tâches et échéances organisent les prochaines actions."
              ]
            }
          ]
        },
        {
          "heading": "Le site vitrine : présenter la maison et ses collections",
          "steps": [
            {
              "heading": "Une identité et un savoir-faire visibles",
              "paragraphs": [
                "J’ai organisé la présentation autour de l’histoire de la maison, des collections et des étapes de fabrication : création, impression et finition. La présence internationale complète ce parcours pour les distributeurs qui cherchent un partenaire."
              ]
            },
            {
              "heading": "Un catalogue pour les acheteurs professionnels",
              "paragraphs": [
                "Les familles de châles et de foulards conduisent aux produits. Le parcours met en avant la demande de catalogue et le partenariat ; les fiches permettent de préparer une demande d’information ou de devis."
              ]
            },
            {
              "heading": "Trois langues et un parcours mobile",
              "paragraphs": [
                "Le site propose l’anglais, l’arabe avec une mise en page de droite à gauche, et le russe. Les accès aux collections et aux demandes professionnelles restent disponibles sur mobile.",
                "J’ai développé un thème sur mesure et travaillé le référencement international. L’équipe gère les collections et leurs traductions dans WordPress. Les visiteurs peuvent aussi démarrer une conversation sur WhatsApp."
              ]
            }
          ]
        }
      ],
      "result": "L’équipe utilise le CRM presque tous les jours et a identifié des opportunités dans plusieurs pays. Pour poursuivre les échanges, elle partage aussi les catalogues PDF produits avec la plateforme de création de contenus IA.",
      "highlights": [
        "Collections en anglais, arabe et russe",
        "Revue humaine des candidats",
        "Opportunités, tâches et relances"
      ],
      "delivery": "Conception, développement et mise en production, de bout en bout.",
      "secondaryVideoTitle": "Le CRM B2B - extrait de la démonstration précédente"
    },
    "en": {
      "title": "Social prospecting and international B2B CRM",
      "resultHeading": "Results and business value",
      "metaTitle": "Social prospecting and international B2B CRM",
      "metaDescription": "I independently built a social prospecting CRM, then a multilingual WordPress site that sends buyer enquiries to the CRM via an API.",
      "sector": "Textiles · Export website & B2B CRM",
      "lead": "I independently built a social prospecting CRM, then a multilingual WordPress site that sends buyer enquiries to the CRM via an API.",
      "mediaCaption": "Updated art direction: an animated presentation of current website captures, using fictional identities and demonstration data. Home, catalogue, product, enquiry form and mobile.",
      "brief": {
        "mission": "Design of the international website and B2B prospecting CRM",
        "result": "Collections in three languages and a workspace for enquiry follow-up"
      },
      "technical": {
        "heading": "Project technical overview",
        "groups": [
          {
            "heading": "Technology stack",
            "text": "React · TypeScript · TanStack Start · Supabase · PostgreSQL · Vercel · WordPress · Apify · OpenAI"
          },
          {
            "heading": "Architecture and journeys",
            "text": "A WordPress website in English, Arabic and Russian, paired with a separate CRM application. Website enquiries appear in the candidate review queue."
          },
          {
            "heading": "My role",
            "text": "Full project design and development, from the first lines of code through production deployment."
          },
          {
            "heading": "SEO and performance",
            "text": "I continue to maintain and improve both systems in production."
          }
        ]
      },
      "sections": [
        {
          "heading": "The need",
          "paragraphs": [
            "The Dubai team needed to reach wholesalers, distributors and retailers across markets. Building on an earlier web prospecting CRM, I proposed a tool designed around social networks and local languages."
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
                "Export site",
                "Developed the WordPress site in English, Arabic and Russian with right-to-left support."
              ],
              [
                "Integration",
                "Routed enquiries to the separate CRM review queue."
              ],
              [
                "Prospecting",
                "Implemented duplicate detection, rule-based scoring and follow-ups."
              ]
            ]
          }
        },
        {
          "heading": "The CRM: organising prospecting and sales relationships",
          "steps": [
            {
              "heading": "Campaigns by network and country",
              "paragraphs": [
                "Reps select Facebook, Instagram, TikTok or Telegram, then a country. Each network has its own Apify configuration. The app adds country-specific keywords and displays the cost of each campaign."
              ]
            },
            {
              "heading": "An adjustable score out of 100",
              "paragraphs": [
                "Reps can change the weight of profile visibility, business fit, latest post date and follower count. SQL filters flag duplicates before review."
              ]
            },
            {
              "heading": "Candidates reviewed before joining the portfolio",
              "paragraphs": [
                "Searches and imports feed a candidate queue. The salesperson examines the source, relevance and available information before accepting, rejecting or linking a candidate to an existing company.",
                "Reps can import lists and export CRM records. I integrated OpenAI for translation."
              ]
            },
            {
              "heading": "Website enquiries in the same workspace",
              "paragraphs": [
                "Website enquiries follow separate filtering and scoring rules. An API sends them to the CRM for verification and approval by the rep responsible for the country."
              ]
            },
            {
              "heading": "Opportunity stages and follow-ups",
              "paragraphs": [
                "The overall journey runs from discovery to review, portfolio entry, sales work, opportunity and customer after a first won deal.",
                "Within that journey, opportunities have seven distinct statuses: new, contact engaged, need identified, quote sent, negotiation, won and lost. Tasks and due dates organise next actions."
              ]
            }
          ]
        },
        {
          "heading": "The website: presenting the house and its collections",
          "steps": [
            {
              "heading": "Identity and manufacturing expertise",
              "paragraphs": [
                "I structured the presentation around the house’s history, collections and production stages: design, printing and finishing. International presence completes the journey for distributors looking for a partner."
              ]
            },
            {
              "heading": "A catalogue for trade buyers",
              "paragraphs": [
                "Scarf and shawl families lead to individual products. The journey highlights catalogue and partnership requests; product sheets help visitors prepare an information or quote enquiry."
              ]
            },
            {
              "heading": "Three languages and a mobile journey",
              "paragraphs": [
                "The site offers English, Arabic with a right-to-left layout, and Russian. Collections and business enquiry entry points remain accessible on mobile.",
                "I built a custom theme and handled international SEO. The team manages collections and translations in WordPress. Visitors can also start a WhatsApp conversation."
              ]
            }
          ]
        }
      ],
      "result": "The team uses the CRM almost daily and has identified opportunities in several countries. Reps also share PDF catalogues created with the AI content platform during follow-up.",
      "highlights": [
        "Collections in English, Arabic and Russian",
        "Human review of candidates",
        "Opportunities, tasks and follow-ups"
      ],
      "delivery": "End-to-end design, development and production deployment.",
      "secondaryVideoTitle": "The B2B CRM - excerpt from the previous walkthrough"
    },
    "ar": {
      "title": "التنقيب عبر شبكات التواصل وإدارة العملاء الدوليين",
      "resultHeading": "النتائج والقيمة التجارية",
      "metaTitle": "التنقيب عبر شبكات التواصل وإدارة العملاء الدوليين",
      "metaDescription": "صممت وطورت بمفردي نظاماً للتنقيب عبر شبكات التواصل ثم موقع WordPress متعدد اللغات يرسل طلبات المشترين إلى النظام عبر API.",
      "sector": "النسيج · موقع للتصدير ونظام CRM",
      "lead": "صممت وطورت بمفردي نظاماً للتنقيب عبر شبكات التواصل ثم موقع WordPress متعدد اللغات يرسل طلبات المشترين إلى النظام عبر API.",
      "mediaCaption": "التوجه البصري الجديد: مونتاج لقطات من الموقع الحالي بهويات وبيانات توضيحية، يشمل الرئيسية والكتالوج والمنتج والنموذج والهاتف.",
      "brief": {
        "mission": "تصميم الموقع الدولي ونظام CRM للتنقيب بين الشركات",
        "result": "مجموعات بثلاث لغات ومساحة لمتابعة الطلبات"
      },
      "technical": {
        "heading": "الملف التقني للمشروع",
        "groups": [
          {
            "heading": "التقنيات المستخدمة",
            "text": "React · TypeScript · TanStack Start · Supabase · PostgreSQL · Vercel · WordPress · Apify · OpenAI"
          },
          {
            "heading": "البنية ومسارات الاستخدام",
            "text": "موقع WordPress بالإنجليزية والعربية والروسية مع تطبيق CRM مستقل. تظهر طلبات الموقع في قائمة مراجعة المرشحين."
          },
          {
            "heading": "دوري",
            "text": "تصميم المشروع وتطويره بالكامل، من أول أسطر الشيفرة إلى الإطلاق في بيئة الإنتاج."
          },
          {
            "heading": "تحسين محركات البحث والأداء",
            "text": "أواصل صيانة الموقع والنظام وتطويرهما بعد الإطلاق."
          }
        ]
      },
      "sections": [
        {
          "heading": "الحاجة",
          "paragraphs": [
            "احتاج فريق دبي إلى الوصول لتجار الجملة والموزعين وتجار التجزئة في عدة دول. انطلاقاً من تجربة سابقة في البحث عبر الويب اقترحت أداة تناسب شبكات التواصل ولغات الأسواق المستهدفة."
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
                "الموقع",
                "طورت موقع WordPress بالإنجليزية والعربية والروسية مع دعم الكتابة من اليمين."
              ],
              [
                "التكامل",
                "ربطت طلبات الموقع بقائمة المراجعة في نظام مستقل لإدارة العملاء."
              ],
              [
                "الاستقطاب",
                "طورت كشف التكرار والتقييم بقواعد محددة وجدولة المتابعة."
              ]
            ]
          }
        },
        {
          "heading": "نظام CRM: تنظيم التنقيب والعلاقة التجارية",
          "steps": [
            {
              "heading": "حملات حسب الشبكة والبلد",
              "paragraphs": [
                "يختار الموظف Facebook أو Instagram أو TikTok أو Telegram ثم البلد. لكل شبكة إعدادات Apify خاصة بها، ويضيف التطبيق الكلمات المفتاحية المناسبة للبلد ويعرض تكلفة كل حملة."
              ]
            },
            {
              "heading": "تقييم قابل للتعديل من 100 نقطة",
              "paragraphs": [
                "يتحكم الموظف في وزن ظهور الحساب وملاءمته للنشاط وتاريخ آخر منشور وعدد المتابعين. تكشف فلاتر SQL التكرار قبل المراجعة."
              ]
            },
            {
              "heading": "مراجعة المرشحين قبل إضافتهم إلى المحفظة",
              "paragraphs": [
                "تغذّي عمليات البحث والاستيراد قائمة المرشحين. يراجع المسؤول المصدر والملاءمة والمعلومات المتاحة قبل القبول أو الرفض أو الربط بشركة موجودة.",
                "يمكن استيراد القوائم وتصدير بيانات النظام. دمجت OpenAI للترجمة."
              ]
            },
            {
              "heading": "طلبات الموقع في المساحة نفسها",
              "paragraphs": [
                "تخضع طلبات الموقع لقواعد تصفية وتقييم مستقلة وتنتقل عبر API إلى النظام حيث يراجعها ويعتمدها المسؤول عن البلد المعني."
              ]
            },
            {
              "heading": "حالات الفرص والمتابعة",
              "paragraphs": [
                "يمر المسار العام بالاكتشاف والمراجعة والإضافة إلى المحفظة والعمل التجاري والفرصة، ثم يصبح الحساب عميلاً بعد أول صفقة ناجحة.",
                "ضمن هذا المسار، للفرصة سبع حالات: جديدة، بدأ التواصل، حُدّدت الحاجة، أُرسل عرض السعر، تفاوض، رابحة وخاسرة. تنظّم المهام والمواعيد الإجراءات التالية."
              ]
            }
          ]
        },
        {
          "heading": "الموقع: تقديم الدار ومجموعاتها",
          "steps": [
            {
              "heading": "هوية وخبرة صناعية واضحتان",
              "paragraphs": [
                "نظّمت العرض حول تاريخ الدار ومجموعاتها ومراحل الإنتاج: التصميم والطباعة والتشطيب. ويكمل الحضور الدولي المسار للموزعين الباحثين عن شريك."
              ]
            },
            {
              "heading": "كتالوج للمشترين المحترفين",
              "paragraphs": [
                "تقود عائلات الشالات والأوشحة إلى المنتجات. يبرز المسار طلب الكتالوج والشراكة، وتساعد بطاقات المنتجات على إعداد طلب معلومات أو عرض سعر."
              ]
            },
            {
              "heading": "ثلاث لغات ومسار للهاتف",
              "paragraphs": [
                "الموقع متاح بالإنجليزية والعربية بتخطيط من اليمين إلى اليسار والروسية، مع وصول إلى المجموعات والطلبات المهنية على الهاتف.",
                "طورت قالباً مخصصاً وعملت على تحسين الظهور في محركات البحث الدولية. يدير الفريق المجموعات وترجماتها في WordPress ويمكن للزوار بدء محادثة عبر WhatsApp."
              ]
            }
          ]
        }
      ],
      "result": "يستخدم الفريق النظام بشكل شبه يومي وحدد فرصاً في عدة دول. ويشارك مع العملاء كتالوجات PDF التي ينتجها عبر منصة إنشاء المحتوى بالذكاء الاصطناعي.",
      "highlights": [
        "مجموعات بالإنجليزية والعربية والروسية",
        "مراجعة بشرية للمرشحين",
        "فرص ومهام ومتابعات"
      ],
      "delivery": "التصميم والتطوير والإطلاق في بيئة الإنتاج، من البداية إلى النهاية.",
      "secondaryVideoTitle": "نظام CRM للشركات - مقتطف من العرض السابق"
    }
  },
  "secondaryVideo": {
    "src": "/videos/projects/export-crm-excerpt.mp4",
    "poster": "/videos/projects/export-crm-excerpt-poster.webp",
    "width": 1280,
    "height": 720,
    "duration": 45,
    "uploadDate": "2026-11-29"
  }
};

export default study;
