// Company identities are omitted; the presentation video is anonymised.
import type { CaseStudy } from './types';

const study: CaseStudy = {
  "professionalRole": "Full-Stack Developer & Product Owner - AI-Powered Sales Intelligence & CRM",
  "slug": "b2b-lead-intelligence-platform",
  "projectId": 6,
  "relatedSlugs": [
    "industrial-multilingual-showcase",
    "export-showcase-site-b2b-crm"
  ],
  "published": "2026-11-10",
  "video": {
    "src": "/videos/projects/lead-intelligence.mp4",
    "poster": "/videos/projects/lead-intelligence-poster.webp",
    "width": 1280,
    "height": 720,
    "duration": 56,
    "uploadDate": "2026-11-15"
  },
  "text": {
    "fr": {
      "title": "Prospection internationale, CRM B2B et pilotage commercial",
      "resultHeading": "Résultats et valeur métier",
      "metaTitle": "Prospection internationale, CRM B2B et pilotage commercial",
      "metaDescription": "J’ai relié la prospection assistée par IA, le suivi client et les indicateurs commerciaux dans un CRM utilisé au quotidien.",
      "sector": "B2B · Export et marché local",
      "mediaCaption": "Présentation anonymisée : qualification, pipeline et suivi des prospects.",
      "lead": "J’ai proposé ce projet à la direction générale pour remplacer le suivi sur Excel. Après validation, j’ai recueilli les besoins des commerciaux et de la direction, puis conçu, développé et déployé seul la plateforme.",
      "brief": {
        "mission": "Conception et développement d'une plateforme de prospection et d'un CRM, pour l'export et le marché local",
        "result": "Des portefeuilles Export et Maroc, avec qualification, pipeline et relances"
      },
      "technical": {
        "heading": "Fiche technique du projet",
        "groups": [
          {
            "heading": "Stack utilisée",
            "text": "React, TypeScript, TanStack Start, Supabase, PostgreSQL, Vercel, GPT-4, TailorData, Hunter.io"
          },
          {
            "heading": "Architecture et fonctionnement",
            "text": "Application React / TanStack Start avec Supabase, pipeline commercial, rôles et vues séparées pour les marchés local et export."
          },
          {
            "heading": "Intégrations et données",
            "text": "OpenAI pour la qualification et les suggestions de messages ; Hunter.io pour enrichir les contacts."
          },
          {
            "heading": "Mon rôle et mes responsabilités",
            "text": "Conception et développement intégral du projet, des premières lignes de code jusqu’à la mise en production."
          },
          {
            "heading": "SEO et performance",
            "text": "Prise en compte de la performance du CRM et de ses interfaces jusqu’à la mise en production."
          }
        ]
      },
      "sections": [
        {
          "heading": "Mes contributions",
          "contributions": {
            "headers": [
              "Domaine",
              "Réalisation"
            ],
            "rows": [
              [
                "Architecture",
                "Développement du CRM avec React, TanStack Start et Supabase, avec des vues distinctes pour les équipes Export et Maroc."
              ],
              [
                "Qualification",
                "Intégration de Hunter.io et d’OpenAI pour enrichir les contacts et soumettre les suggestions aux commerciaux."
              ],
              [
                "Suivi",
                "Organisation du pipeline, des relances et des tableaux de bord par période."
              ]
            ]
          }
        },
        {
          "heading": "Le contexte",
          "paragraphs": [
            "L'entreprise est organisée en plusieurs activités, chacune avec ses offres et ses produits. Ses équipes prospectaient entre recherches sur le web, tableurs et boîtes mail, sans vue commune sur qui avait déjà été contacté ni sur l'état de chaque discussion."
          ]
        },
        {
          "heading": "Le défi",
          "paragraphs": [
            "L'IA sait trouver et résumer beaucoup d'informations. Le risque, c'est de remplir un CRM d'entreprises mal ciblées, ou d'envoyer des messages sans contrôle. La plateforme devait donc :"
          ],
          "list": [
            "trouver des entreprises réellement liées aux produits de chaque activité ;",
            "expliquer pourquoi chaque prospect est proposé, sources à l’appui ;",
            "ne contacter personne sans l'accord d'un commercial ;",
            "garder des données propres, sans doublons ni fiches incomplètes."
          ]
        },
        {
          "heading": "Ce que j'ai fait",
          "steps": [
            {
              "heading": "Des recherches ciblées par activité et par produit",
              "paragraphs": [
                "Les commerciaux lancent une recherche TailorData selon leur disponibilité. Ils filtrent par pays, secteur, activité, capacité, taille et mots-clés. Des filtres SQL écartent les entreprises déjà connues. Les suggestions restent hors de la base tant que le commercial ne les a pas sélectionnées."
              ]
            },
            {
              "heading": "Une revue humaine avant tout",
              "paragraphs": [
                "Chaque découverte est présentée avec l'extrait de la source, le pays, le secteur, un score et une justification qui explique le lien avec les produits. Le commercial ouvre la source d'origine, puis approuve ou rejette. Rien n'entre dans le suivi commercial sans cette décision."
              ]
            },
            {
              "heading": "Une qualification par IA, un prospect ou un lot à la fois",
              "paragraphs": [
                "La sélection crée automatiquement la fiche. Les fonctions serveur utilisent Hunter.io pour rechercher les décideurs par rôle et vérifier les emails. Les fiches peuvent aussi inclure un téléphone et un profil LinkedIn. GPT-4 évalue la pertinence par activité et propose un premier email que le commercial envoie depuis sa propre messagerie."
              ]
            },
            {
              "heading": "Un CRM pour suivre chaque opportunité",
              "paragraphs": [
                "Les dossiers avancent dans un pipeline par étapes (nouveau, analysé, qualifié, contacté…), par glisser-déposer. Une page « à traiter » regroupe les relances en retard, du jour et de la semaine, ainsi que les prospects inactifs. Les vues export et marché local sont séparées, avec leurs commerciaux, leurs portefeuilles et leurs rôles."
              ]
            },
            {
              "heading": "Des données propres et des chiffres utiles",
              "paragraphs": [
                "Un module de qualité repère les fiches incomplètes, les e-mails à vérifier, les domaines à normaliser et les doublons, que l'administrateur fusionne. Les rapports suivent les taux de qualification et de gain, la valeur estimée du pipeline, les causes de perte et les concurrents rencontrés, et un journal garde la trace de chaque action."
              ]
            }
          ]
        },
        {
          "heading": "Du premier contact au suivi client",
          "paragraphs": [
            "Les demandes du site vitrine sont proposées à l’équipe concernée selon le pays. Le CRM suit les étapes de la découverte à la qualification, puis au contact, au rendez-vous et à l’opportunité gagnée ou perdue. Un espace dédié permet de poursuivre le suivi des clients."
          ]
        },
        {
          "heading": "Des indicateurs adaptés à chaque rôle",
          "paragraphs": [
            "Chaque commercial consulte ses résultats, chaque administrateur ceux de son équipe et la direction générale l’ensemble de l’activité. Les vues couvrent la journée, la semaine, le mois et l’année. Des défis quotidiens mettent en avant les actions réalisées.",
            "J’ai développé une API qui transmet les indicateurs au service gestion. Cette équipe les intègre à Power BI pour ses analyses. La plateforme suit également les coûts des API."
          ]
        }
      ],
      "result": "Les équipes Maroc et Export utilisent le CRM au quotidien pour choisir leurs prospects, organiser leurs relances et retrouver l’historique des échanges. La direction suit les actions de prospection et le suivi client à partir des mêmes données.",
      "highlights": [
        "Recherche et qualification assistée par IA",
        "Portefeuilles Export et Maroc",
        "Pipeline, agenda et relances"
      ],
      "delivery": "Conception, développement et mise en production, de bout en bout."
    },
    "en": {
      "title": "International prospecting, B2B CRM and sales reporting",
      "resultHeading": "Results and business value",
      "metaTitle": "International prospecting, B2B CRM and sales reporting",
      "metaDescription": "I combined AI-assisted prospecting, customer follow-up and sales reporting in a CRM used daily.",
      "sector": "B2B · Export and local market",
      "mediaCaption": "Anonymised presentation: qualification, pipeline and prospect follow-up.",
      "lead": "I proposed replacing spreadsheet tracking to the managing director. After approval, I gathered requirements from sales and management, then designed, built and deployed the platform independently.",
      "brief": {
        "mission": "Design and development of a prospecting platform and CRM, for export and the local market",
        "result": "Export and domestic portfolios with qualification, pipeline and follow-ups"
      },
      "technical": {
        "heading": "Project technical overview",
        "groups": [
          {
            "heading": "Technology stack",
            "text": "React, TypeScript, TanStack Start, Supabase, PostgreSQL, Vercel, GPT-4, TailorData, Hunter.io"
          },
          {
            "heading": "Architecture and workflows",
            "text": "React / TanStack Start application with Supabase, a sales pipeline, roles and separate local and export market views."
          },
          {
            "heading": "Integrations and data",
            "text": "OpenAI for qualification and suggested messages; Hunter.io for contact enrichment."
          },
          {
            "heading": "My role and responsibilities",
            "text": "Full project design and development, from the first lines of code through production deployment."
          },
          {
            "heading": "SEO and performance",
            "text": "CRM and interface performance considered through production deployment."
          }
        ]
      },
      "sections": [
        {
          "heading": "My contributions",
          "contributions": {
            "headers": [
              "Area",
              "What I built"
            ],
            "rows": [
              [
                "Architecture",
                "Built the CRM with React, TanStack Start and Supabase, separating export and Morocco portfolios."
              ],
              [
                "Qualification",
                "Integrated Hunter.io and OpenAI for contact enrichment and sales team review."
              ],
              [
                "Reporting",
                "Built pipeline tracking, follow-ups and period-based dashboards."
              ]
            ]
          }
        },
        {
          "heading": "The context",
          "paragraphs": [
            "The company is organised into several business units, each with its own offers and products. Its teams prospected across web searches, spreadsheets and inboxes, with no shared view of who had already been contacted or where each conversation stood."
          ]
        },
        {
          "heading": "The challenge",
          "paragraphs": [
            "AI can find and summarise a lot of information. The risk is filling a CRM with poorly targeted companies, or sending messages without control. So the platform had to:"
          ],
          "list": [
            "find companies genuinely related to each business unit’s products;",
            "explain why each prospect is suggested, with its sources;",
            "contact no one without a salesperson’s approval;",
            "keep the data clean, with no duplicates or incomplete records."
          ]
        },
        {
          "heading": "What I did",
          "steps": [
            {
              "heading": "Searches targeted by business unit and product",
              "paragraphs": [
                "Sales reps run TailorData searches on demand by country, sector, activity, capacity, company size and keywords. SQL filters exclude known companies. Suggestions stay out of the database until selected."
              ]
            },
            {
              "heading": "A human review first",
              "paragraphs": [
                "Each discovery comes with the source extract, the country, the sector, a score and a rationale explaining the link with the products. The salesperson opens the original source, then approves or rejects. Nothing enters the sales follow-up without that decision."
              ]
            },
            {
              "heading": "AI qualification, one prospect or a batch at a time",
              "paragraphs": [
                "Selection creates a lead record. Server functions use Hunter.io to find decision-makers by role and verify email addresses. Records can include phone numbers and LinkedIn profiles. GPT-4 assesses fit by business unit and drafts a first email that the rep sends from their own mailbox."
              ]
            },
            {
              "heading": "A CRM to follow every opportunity",
              "paragraphs": [
                "Accounts move through a pipeline of stages (new, analysed, qualified, contacted and so on) by drag and drop. A “to do” page gathers overdue follow-ups, today’s and this week’s, as well as inactive prospects. Export and local-market views are kept apart, each with its salespeople, portfolios and roles."
              ]
            },
            {
              "heading": "Clean data and useful figures",
              "paragraphs": [
                "A data-quality module flags incomplete records, emails to verify, domains to normalise and duplicates, which the administrator merges. Reports track qualification and win rates, estimated pipeline value, loss reasons and competitors met, and an activity log keeps a trace of every action."
              ]
            }
          ]
        },
        {
          "heading": "From first contact to customer follow-up",
          "paragraphs": [
            "Website enquiries are routed for review by country. Leads progress through analysis, qualification, contact, meetings and opportunities marked won or lost. A dedicated customer view supports ongoing follow-up."
          ]
        },
        {
          "heading": "Reporting by role",
          "paragraphs": [
            "Reps see personal performance, administrators see their team and the managing director sees all activity. Daily, weekly, monthly and yearly views complement shared daily challenges.",
            "I built an API that supplies metrics to the management reporting team. That team integrates the data into Power BI. The platform also tracks API costs."
          ]
        }
      ],
      "result": "Domestic and export teams use the CRM daily to review leads, schedule follow-ups and retrieve contact history. Management monitors prospecting and client activity from the same records.",
      "highlights": [
        "AI-assisted research and qualification",
        "Export and domestic portfolios",
        "Pipeline, calendar and follow-ups"
      ],
      "delivery": "End-to-end design, development and production deployment."
    },
    "ar": {
      "title": "التنقيب الدولي وإدارة عملاء الشركات ومتابعة المبيعات",
      "resultHeading": "النتائج والقيمة التجارية",
      "metaTitle": "التنقيب الدولي وإدارة عملاء الشركات ومتابعة المبيعات",
      "metaDescription": "جمعت البحث عن العملاء بمساعدة الذكاء الاصطناعي ومتابعة العملاء ومؤشرات المبيعات في نظام يُستخدم يومياً.",
      "sector": "B2B · التصدير والسوق المحلية",
      "mediaCaption": "عرض مع إخفاء الهوية: التأهيل ومسار الفرص ومتابعة العملاء المحتملين.",
      "lead": "اقترحت على المدير العام استبدال المتابعة عبر Excel. بعد الموافقة جمعت احتياجات فريق المبيعات والإدارة وصممت المنصة وطورتها وأطلقتها بمفردي.",
      "brief": {
        "mission": "تصميم وتطوير منصة للتنقيب ونظام CRM للتصدير وللسوق المحلية",
        "result": "محافظ للتصدير والسوق المحلي مع التأهيل ومسار الفرص والمتابعة"
      },
      "technical": {
        "heading": "الملف التقني للمشروع",
        "groups": [
          {
            "heading": "التقنيات المستخدمة",
            "text": "React, TypeScript, TanStack Start, Supabase, PostgreSQL, Vercel, GPT-4, TailorData, Hunter.io"
          },
          {
            "heading": "البنية ومسارات العمل",
            "text": "تطبيق React / TanStack Start مع Supabase ومسار مبيعات وأدوار وواجهات منفصلة للسوق المحلي والتصدير."
          },
          {
            "heading": "التكامل والبيانات",
            "text": "OpenAI للتأهيل واقتراح الرسائل، وHunter.io لإثراء جهات الاتصال."
          },
          {
            "heading": "دوري ومسؤولياتي",
            "text": "تصميم المشروع وتطويره بالكامل، من أول أسطر الشيفرة إلى الإطلاق في بيئة الإنتاج."
          },
          {
            "heading": "تحسين محركات البحث والأداء",
            "text": "مراعاة أداء نظام CRM وواجهاته حتى الإطلاق في بيئة الإنتاج."
          }
        ]
      },
      "sections": [
        {
          "heading": "مساهماتي",
          "contributions": {
            "headers": [
              "المجال",
              "ما أنجزته"
            ],
            "rows": [
              [
                "البنية",
                "طورت النظام باستخدام React وTanStack Start وSupabase مع فصل محافظ المغرب والتصدير."
              ],
              [
                "التأهيل",
                "دمجت Hunter.io وOpenAI لإثراء بيانات العملاء ومراجعة الاقتراحات."
              ],
              [
                "المتابعة",
                "طورت مراحل البيع والتذكيرات ولوحات المتابعة حسب الفترة."
              ]
            ]
          }
        },
        {
          "heading": "السياق",
          "paragraphs": [
            "تنقسم الشركة إلى عدة أنشطة، لكل منها عروضه ومنتجاته. وكانت فرقها تنقّب بين محركات البحث والجداول والبريد الإلكتروني، دون رؤية مشتركة لمن تم التواصل معه ولا لمرحلة كل نقاش."
          ]
        },
        {
          "heading": "التحدي",
          "paragraphs": [
            "يستطيع الذكاء الاصطناعي إيجاد الكثير من المعلومات وتلخيصها. لكن الخطر هو ملء نظام CRM بشركات غير مستهدفة جيداً، أو إرسال رسائل دون رقابة. لذلك كان على المنصة أن:"
          ],
          "list": [
            "تجد شركات مرتبطة فعلاً بمنتجات كل نشاط؛",
            "تشرح سبب اقتراح كل عميل محتمل، مع مصادره؛",
            "لا تتواصل مع أحد دون موافقة مستشار المبيعات؛",
            "تحافظ على بيانات نظيفة، بلا تكرار ولا ملفات ناقصة."
          ]
        },
        {
          "heading": "ما قمت به",
          "steps": [
            {
              "heading": "عمليات بحث موجهة حسب النشاط والمنتج",
              "paragraphs": [
                "يبحث الموظف عند الحاجة عبر TailorData حسب البلد والقطاع والنشاط والقدرة وحجم الشركة والكلمات المفتاحية. تستبعد فلاتر SQL الشركات المعروفة وتبقى الاقتراحات خارج قاعدة البيانات حتى اختيارها."
              ]
            },
            {
              "heading": "مراجعة بشرية قبل كل شيء",
              "paragraphs": [
                "يُعرض كل اكتشاف مع مقتطف من المصدر والبلد والقطاع وتقييم وتبرير يشرح الصلة بالمنتجات. يفتح المستشار المصدر الأصلي، ثم يوافق أو يرفض. ولا يدخل أي شيء إلى المتابعة التجارية دون هذا القرار."
              ]
            },
            {
              "heading": "تأهيل بالذكاء الاصطناعي، لعميل واحد أو لمجموعة",
              "paragraphs": [
                "يؤدي الاختيار إلى إنشاء ملف تلقائياً. تستخدم وظائف الخادم Hunter.io للبحث عن أصحاب القرار حسب الدور والتحقق من البريد. يمكن إضافة الهاتف وLinkedIn. يقيّم GPT-4 ملاءمة الشركة لكل وحدة أعمال ويقترح رسالة يرسلها الموظف من بريده الخاص."
              ]
            },
            {
              "heading": "نظام CRM لمتابعة كل فرصة",
              "paragraphs": [
                "تتقدم الملفات في مسار مبيعات من مراحل (جديد، محلَّل، مؤهَّل، تم التواصل...) بالسحب والإفلات. وتجمع صفحة «للمعالجة» المتابعات المتأخرة ومتابعات اليوم والأسبوع، والعملاء المحتملين غير النشطين. وتُفصل واجهة التصدير عن واجهة السوق المحلية، لكل منهما مستشاروه ومحافظه وأدواره."
              ]
            },
            {
              "heading": "بيانات نظيفة وأرقام مفيدة",
              "paragraphs": [
                "ترصد وحدة الجودة الملفات الناقصة، وعناوين البريد التي يجب التحقق منها، والنطاقات التي يجب توحيدها، والتكرارات التي يدمجها المسؤول. وتتابع التقارير نسب التأهيل والفوز، والقيمة التقديرية لمسار المبيعات، وأسباب الخسارة، والمنافسين، ويحتفظ سجل بأثر كل إجراء."
              ]
            }
          ]
        },
        {
          "heading": "من التواصل الأول إلى متابعة العميل",
          "paragraphs": [
            "تُوجّه طلبات الموقع حسب البلد. ينتقل الملف من التحليل والتأهيل إلى التواصل والموعد ثم فرصة ناجحة أو خاسرة. تتيح مساحة العملاء مواصلة المتابعة."
          ]
        },
        {
          "heading": "مؤشرات حسب الدور",
          "paragraphs": [
            "يرى الموظف نتائجه والمشرف نتائج فريقه والمدير العام النشاط كاملاً. تتوفر مؤشرات يومية وأسبوعية وشهرية وسنوية وتحديات يومية مشتركة.",
            "طورت واجهة API لنقل المؤشرات إلى قسم التسيير الذي يدمجها في Power BI. تتابع المنصة أيضاً تكاليف الواجهات."
          ]
        }
      ],
      "result": "تستخدم فرق المغرب والتصدير النظام يومياً لاختيار العملاء وجدولة المتابعة ومراجعة سجل التواصل. تتابع الإدارة نشاط المبيعات وخدمة العملاء من البيانات نفسها.",
      "highlights": [
        "بحث وتأهيل بمساعدة الذكاء الاصطناعي",
        "محافظ للتصدير والسوق المحلي",
        "مسار فرص وتقويم ومتابعات"
      ],
      "delivery": "التصميم والتطوير والإطلاق في بيئة الإنتاج، من البداية إلى النهاية."
    }
  }
};

export default study;
