import portfolio from "./portfolio.json";

export const languages = ["en", "fr", "ar"] as const;
export type Language = (typeof languages)[number];
type PortfolioData = typeof portfolio;

const frenchPortfolio: PortfolioData = {
  ...portfolio,
  profile: {
    ...portfolio.profile,
    title: "Responsable achats et supply chain | Consultant en marchés publics | Spécialiste SAP MM",
    availability: "Disponible pour des missions de conseil et de direction",
    location: "Annaba, Algérie",
    languages: ["Français", "Arabe", "Anglais"],
    summary: "Dirigeant des achats et de la supply chain, fort de plus de 30 ans d’expérience dans l’industrie lourde et la sidérurgie. Expert en approvisionnement de matières premières, optimisation des stocks industriels et SAP MM. Consultant indépendant et formateur, j’accompagne les organisations dans la rationalisation de leur supply chain, la gouvernance des achats et la conformité des marchés publics.",
    shortBio: "Fort de plus de 30 ans d’expérience de direction dans les achats industriels, la supply chain et la gestion ERP (SAP MM), notamment dans la sidérurgie et les secteurs énergétiques algériens, j’interviens comme facilitateur stratégique et conseiller en développement de marché. Je relie les fournisseurs locaux et internationaux d’équipements, de pièces de rechange critiques et de services techniques aux grands comptes industriels. Ma connaissance des cahiers des charges, des procédures de qualification fournisseurs et des décideurs industriels permet de réduire les obstacles à l’entrée sur le marché, les risques de conformité et les délais de décision. Reconnu pour mon intégrité, ma rigueur opérationnelle et mon orientation résultats, j’aide mes partenaires à réussir dans l’écosystème industriel algérien. En parallèle de mon activité de conseil, je forme aux achats et aux marchés publics à l’Institut Supérieur de Gestion Annaba (ISGA) et auprès d’autres organismes locaux.",
  },
  highlights: [
    { metric: "30+", label: "Années dans la sidérurgie et l’industrie lourde" },
    { metric: "SAP MM", label: "Expertise de key user certifié" },
    { metric: "Achats & marchés publics", label: "Formateur en achats d’entreprise" },
    { metric: "MENA", label: "Conseil dans plusieurs marchés régionaux" },
  ],
  expertise: [
    { title: "Achats industriels et sidérurgie", description: "Sourcing stratégique de matières premières, pièces MRO et équipements industriels lourds, avec plus de 30 ans d’expérience dans la sidérurgie." },
    { title: "Marchés publics", description: "Conformité réglementaire, préparation des offres, évaluation des appels d’offres et gouvernance des achats selon les cadres algériens et MENA." },
    { title: "SAP MM et optimisation ERP", description: "Key user SAP Materials Management, reliant les réalités de l’entrepôt à la fiabilité ERP, à la visibilité des dépenses et à la prévision de la demande." },
    { title: "Stocks et gestion des magasins", description: "Rationalisation des stocks pour réduire les immobilisations et prévenir les ruptures susceptibles d’interrompre la production." },
    { title: "Formation des dirigeants et des équipes", description: "Conception et animation de formations pratiques pour les acheteurs, responsables supply chain et commissions d’appel d’offres." },
  ],
  experience: [
    { period: "2025 – Aujourd’hui", role: "Consultant indépendant – Achats et commande publique", organization: "Conseil indépendant (Algérie)", details: "Accompagnement des industriels et titulaires de marchés publics en restructuration de supply chain, négociation fournisseurs, réduction des coûts et conformité des appels d’offres." },
    { period: "2025 – Aujourd’hui", role: "Formateur en entreprise – Gestion des achats et marchés publics", organization: "Institut Supérieur de Gestion Annaba (ISGA)", details: "Conception et animation de formations sur site pour les responsables achats, acheteurs et commissions d’appel d’offres." },
    { period: "Plus de 30 ans d’expérience", role: "Dirigeant achats et supply chain", organization: "Industrie sidérurgique et manufacturière lourde", details: "Pilotage des achats de matières premières, de la gestion de stocks industriels à grande échelle et des processus de mise en œuvre SAP MM." },
  ],
  valueProposition: [
    { title: "Opérationnel immédiatement", description: "Un impact rapide dans les chaînes d’approvisionnement complexes de la sidérurgie, de la fabrication et de l’industrie lourde." },
    { title: "Conformité prête pour l’audit", description: "Respect rigoureux des règles des marchés publics et de la gouvernance interne des achats." },
    { title: "Exécution multilingue", description: "Interventions en français, en arabe et en anglais professionnel auprès des clients locaux." },
  ],
  consultingPitches: [
    {
      id: "steel-heavy-industry",
      targetAudience: "Sidérurgie et industrie lourde (supply chain et stocks)",
      subject: "Optimiser l’approvisionnement en matières premières et les stocks dans la sidérurgie",
      keyOfferings: [
        "Optimisation des matières premières et pièces MRO : audit des cycles d’achat pour réduire les délais et améliorer les conditions fournisseurs.",
        "Rationalisation des stocks : mise en place de contrôles éprouvés pour réduire les stocks dormants sans créer de pénuries critiques.",
        "Alignement des processus SAP MM : amélioration du suivi, de la prévision et de la conformité des achats grâce aux fonctions SAP MM.",
      ],
    },
    {
      id: "public-procurement-mena",
      targetAudience: "Commande publique et conformité des appels d’offres (Algérie / MENA)",
      subject: "Renforcer la conformité et l’efficacité des marchés publics",
      keyOfferings: [
        "Stratégie d’appel d’offres et préparation des soumissions : structuration d’offres techniques et financières compétitives et conformes.",
        "Audits et gouvernance des achats : revue des procédures internes pour réduire les risques réglementaires et garantir la conformité.",
        "Montée en compétences des équipes : ateliers pratiques adaptés aux agents achats et aux commissions d’appel d’offres.",
      ],
    },
    {
      id: "industrial-business-development",
      targetAudience: "Mise en relation d’affaires",
      subject: "Développement commercial industriel et accès au marché",
      phases: [
        {
          title: "1. Analyse du marché et qualification des partenaires (semaines 1 à 3)",
          items: [
            { title: "Cartographie des opportunités", description: "Repérer les besoins actifs, appels d’offres à venir et difficultés opérationnelles des sites industriels : pièces critiques, maintenance et réduction des coûts." },
            { title: "Enregistrement des fournisseurs", description: "Guider le partenaire dans les procédures obligatoires de qualification et d’enregistrement auprès des grands comptes industriels." },
          ],
        },
        {
          title: "2. Mises en relation et positionnement stratégique (en continu)",
          items: [
            { title: "Mise en relation B2B", description: "Organiser des rencontres techniques et commerciales ciblées entre les équipes du partenaire et les décideurs des sites industriels." },
            { title: "Alignement technique", description: "Présenter la proposition de valeur du partenaire dans le langage opérationnel et les indicateurs clés des responsables d’usine algériens." },
          ],
        },
        {
          title: "3. Appui aux appels d’offres et conclusion des affaires (par projet)",
          items: [
            { title: "Veille et analyse des appels d’offres", description: "Repérer les consultations publiques ou restreintes et examiner les conditions techniques et commerciales." },
            { title: "Optimisation des offres", description: "Conseiller sur les prix, les partenaires locaux, le service après-vente et les listes de conformité avant dépôt." },
            { title: "Suivi contractuel", description: "Accompagner les négociations, l’émission des bons de commande et les premières étapes de livraison ou de mise en service." },
          ],
        },
      ],
    },
  ],
  contact: {
    ...portfolio.contact,
    location: "Annaba, Algérie (mobilité possible vers le Golfe)",
    inquiryTypes: [
      "Conseil en supply chain et achats sidérurgiques",
      "Conseil en marchés publics",
      "Optimisation des processus SAP MM",
      "Demande de formation en entreprise",
    ],
  },
};

const arabicPortfolio: PortfolioData = {
  ...portfolio,
  profile: {
    ...portfolio.profile,
    title: "قيادة المشتريات وسلاسل الإمداد | استشاري الصفقات العمومية | أخصائي SAP MM",
    availability: "متاح لمهام الاستشارات والقيادة",
    location: "عنابة، الجزائر",
    languages: ["الفرنسية", "العربية", "الإنجليزية"],
    summary: "قيادي في المشتريات وسلاسل الإمداد بخبرة تنفيذية تزيد على 30 عاماً في الصناعات الثقيلة وصناعة الفولاذ. خبير في توريد المواد الخام، وتحسين المخزون الصناعي، ونظام SAP MM. أعمل مستشاراً مستقلاً ومدرباً، وأدعم المؤسسات في ترشيد سلاسل الإمداد، وحوكمة المشتريات، والامتثال للصفقات العمومية.",
    shortBio: "بخبرة تتجاوز 30 عاماً في قيادة المشتريات الصناعية وسلاسل الإمداد وإدارة أنظمة ERP (SAP MM) في قطاعات الفولاذ والصناعات الثقيلة والطاقة في الجزائر، أعمل ميسّراً استراتيجياً للأعمال ومستشاراً لدخول الأسواق. أربط الموردين المحليين والدوليين للمعدات الصناعية وقطع الغيار الحيوية والخدمات التقنية بكبرى المؤسسات الصناعية. وتتيح لي معرفتي العملية بدفاتر الشروط وإجراءات تأهيل الموردين والوصول المباشر إلى مسؤولي المصانع والمشتريات تقليل عوائق دخول السوق ومخاطر الامتثال وتسريع اتخاذ القرار. ألتزم بالنزاهة والانضباط التشغيلي وتحقيق النتائج، وأساعد شركائي على النجاح في البيئة الصناعية الجزائرية. وإلى جانب الاستشارات، أدرّس المشتريات والصفقات العمومية في المعهد العالي للتسيير بعنابة (ISGA) ومؤسسات تدريب محلية أخرى.",
  },
  highlights: [
    { metric: "+30", label: "عاماً في صناعة الفولاذ والصناعات الثقيلة" },
    { metric: "SAP MM", label: "خبرة معتمدة كمستخدم رئيسي" },
    { metric: "المشتريات والصفقات العمومية", label: "مدرب في مشتريات المؤسسات" },
    { metric: "MENA", label: "استشارات عبر أسواق المنطقة" },
  ],
  expertise: [
    { title: "المشتريات الصناعية وصناعة الفولاذ", description: "تأمين المصادر الاستراتيجية للمواد الخام وقطع الغيار ومعدات الصناعة الثقيلة، استناداً إلى خبرة تتجاوز 30 عاماً في قطاع الفولاذ." },
    { title: "الصفقات العمومية", description: "الامتثال التنظيمي، وإعداد العروض، وتقييم المناقصات، وحوكمة المشتريات وفق الأطر الجزائرية والإقليمية." },
    { title: "تحسين SAP MM وأنظمة ERP", description: "مستخدم رئيسي لنظام SAP لإدارة المواد، يربط واقع المستودعات بدقة النظام ووضوح الإنفاق وتوقع الطلب." },
    { title: "المخزون وإدارة المستودعات", description: "ترشيد المخزون للحد من المواد الراكدة ومنع النقص الذي قد يوقف الإنتاج." },
    { title: "تدريب القيادات والفرق", description: "تصميم وتنفيذ برامج تدريبية عملية لفرق المشتريات وسلاسل الإمداد ولجان المناقصات." },
  ],
  experience: [
    { period: "2025 – حتى الآن", role: "مستشار مستقل – المشتريات والصفقات العمومية", organization: "استشارات مستقلة (الجزائر)", details: "دعم المؤسسات الصناعية والمتعاملين مع القطاع العام في إعادة هيكلة سلاسل الإمداد، والتفاوض مع الموردين، وخفض التكاليف، والامتثال للمناقصات." },
    { period: "2025 – حتى الآن", role: "مدرب مؤسسات – تسيير المشتريات والصفقات العمومية", organization: "المعهد العالي للتسيير بعنابة (ISGA)", details: "تصميم وتنفيذ دورات تدريبية ميدانية لمسؤولي المشتريات والمشترين ولجان المناقصات." },
    { period: "أكثر من 30 عاماً من الخبرة", role: "قيادي في المشتريات وسلاسل الإمداد", organization: "صناعات الفولاذ والتصنيع الثقيل", details: "إدارة مشتريات المواد الخام وعمليات المخزون الصناعي واسعة النطاق وسير عمل تطبيق نظام SAP MM." },
  ],
  valueProposition: [
    { title: "أثر تشغيلي فوري", description: "نتائج سريعة في سلاسل الإمداد المعقدة لصناعة الفولاذ والتصنيع والصناعات الثقيلة." },
    { title: "امتثال جاهز للتدقيق", description: "التزام دقيق بقواعد الصفقات العمومية وحوكمة المشتريات الداخلية." },
    { title: "تنفيذ متعدد اللغات", description: "تنفيذ عملي بالفرنسية والعربية والإنجليزية المهنية لخدمة العملاء المحليين." },
  ],
  consultingPitches: [
    {
      id: "steel-heavy-industry",
      targetAudience: "صناعة الفولاذ والصناعات الثقيلة (سلاسل الإمداد والمخزون)",
      subject: "تحسين توريد المواد الخام وضبط المخزون في صناعة الفولاذ",
      keyOfferings: [
        "تحسين توريد المواد الخام وقطع الغيار: تدقيق دورات الشراء لتقليل آجال التوريد وتحسين شروط الموردين.",
        "ترشيد المخزون: تطبيق ضوابط مجرّبة للحد من المخزون الراكد مع تجنب النقص الحرج.",
        "مواءمة إجراءات SAP MM: الاستفادة من النظام لتحسين التتبع والتوقع والامتثال في المشتريات.",
      ],
    },
    {
      id: "public-procurement-mena",
      targetAudience: "الصفقات العمومية والامتثال للمناقصات (الجزائر والمنطقة)",
      subject: "تعزيز الامتثال والكفاءة في الصفقات العمومية والمناقصات",
      keyOfferings: [
        "استراتيجية المناقصات وإعداد العروض: إعداد عروض تقنية ومالية تنافسية ومتوافقة مع المتطلبات.",
        "تدقيق المشتريات والحوكمة: مراجعة الإجراءات الداخلية للحد من المخاطر التنظيمية وتعزيز الامتثال.",
        "تطوير مهارات الفرق: ورش عملية مصممة لمسؤولي المشتريات ولجان المناقصات.",
      ],
    },
    {
      id: "industrial-business-development",
      targetAudience: "تيسير التعارف التجاري",
      subject: "تطوير الأعمال الصناعية ودعم دخول السوق",
      phases: [
        {
          title: "1. تقييم السوق وتأهيل الشركاء (الأسابيع 1–3)",
          items: [
            { title: "رسم خريطة الفرص", description: "تحديد الاحتياجات القائمة والمناقصات القادمة والتحديات التشغيلية في المصانع، مثل قطع الغيار الحيوية وتعطل الصيانة ومبادرات خفض التكاليف." },
            { title: "تسجيل الموردين", description: "إرشاد الشريك ومساعدته في إجراءات التأهيل والتسجيل الإلزامية لدى كبرى المؤسسات الصناعية." },
          ],
        },
        {
          title: "2. التعارف الاستراتيجي وتحديد الموقع (مستمر)",
          items: [
            { title: "التوفيق بين الشركات", description: "تنظيم اجتماعات تقنية وتجارية مستهدفة بين فرق الشريك وصناع القرار في المصانع." },
            { title: "المواءمة التقنية", description: "عرض قيمة الشريك بلغة التشغيل ومؤشرات الأداء التي تهم مسؤولي المصانع في الجزائر." },
          ],
        },
        {
          title: "3. دعم المناقصات وإتمام الصفقات (حسب المشروع)",
          items: [
            { title: "رصد المناقصات وتحليلها", description: "التعرف المبكر على الاستشارات المفتوحة والمحدودة ومراجعة الشروط التقنية والتجارية بدقة." },
            { title: "تحسين العروض", description: "تقديم المشورة بشأن التسعير والشراكات المحلية وخدمات ما بعد البيع وقوائم الامتثال قبل الإيداع." },
            { title: "متابعة العقود", description: "دعم التفاوض التجاري وإصدار أوامر الشراء ومراحل التسليم والتشغيل الأولى." },
          ],
        },
      ],
    },
  ],
  contact: {
    ...portfolio.contact,
    location: "عنابة، الجزائر (متاح للتنقل أو السفر إلى دول الخليج)",
    inquiryTypes: [
      "استشارات سلاسل الإمداد ومشتريات الفولاذ",
      "استشارات الصفقات العمومية",
      "تحسين إجراءات SAP MM",
      "طلب تدريب مؤسساتي",
    ],
  },
};

export const portfolioByLanguage: Record<Language, PortfolioData> = {
  en: portfolio,
  fr: frenchPortfolio,
  ar: arabicPortfolio,
};

type InterfaceCopy = {
  documentTitle: string;
  metaDescription: string;
  chooseLanguage: string;
  languageNames: Record<Language, string>;
  navigationLabel: string;
  nav: { experience: string; expertise: string; services: string; insights: string };
  header: { email: string; whatsapp: string };
  hero: {
    discuss: string;
    explore: string;
    steelmakingImage: string;
    portraitImage: string;
    photoLabel: string;
    photoLocation: string;
    yearsInIndustry: string;
    scroll: string;
    metricsLabel: string;
  };
  clock: { label: string; accessibleLabel: string };
  experience: { kicker: string; headingFirst: string; headingEmphasis: string; description: string; linkedin: string };
  expertise: { kicker: string; headingFirst: string; headingEmphasis: string; headingLast: string; description: string };
  services: { kicker: string; promise: string; headingFirst: string; headingEmphasis: string };
  insights: {
    kicker: string;
    heading: string;
    firstTitle: string;
    firstDescription: string;
    secondTitle: string;
    secondDescription: string;
  };
  contact: {
    kicker: string;
    headingFirst: string;
    headingEmphasis: string;
    description: string;
    basedIn: string;
    languages: string;
    linkedin: string;
    resume: string;
    resumeAccessibleLabel: string;
  };
  footer: { description: string; backToTop: string };
};

export const interfaceCopy: Record<Language, InterfaceCopy> = {
  en: {
    documentTitle: "Boutoutane Brahim | Procurement & Supply Chain Advisory",
    metaDescription: "Procurement and supply chain advisory, public tender compliance, SAP MM optimization, and executive training across Algeria and the GCC.",
    chooseLanguage: "Choose language",
    languageNames: { en: "English", fr: "French", ar: "Arabic" },
    navigationLabel: "Main navigation",
    nav: { experience: "Experience", expertise: "Expertise", services: "Services", insights: "Insights" },
    header: { email: "Start a conversation", whatsapp: "Chat on WhatsApp" },
    hero: { discuss: "Discuss a mandate", explore: "Explore expertise", steelmakingImage: "Steelmaking process at an industrial plant", portraitImage: "Portrait of Boutoutane Brahim", photoLabel: "STEELMAKING", photoLocation: "ANNABA, ALGERIA", yearsInIndustry: "years in heavy industry", scroll: "Scroll to explore", metricsLabel: "Career highlights" },
    clock: { label: "ANNABA LOCAL TIME", accessibleLabel: "Local date and time in Annaba, Algeria" },
    experience: { kicker: "01 / Career evidence", headingFirst: "Built on the", headingEmphasis: "shop floor.", description: "Three decades of translating operational pressure into clearer, more reliable procurement systems.", linkedin: "Connect on LinkedIn" },
    expertise: { kicker: "02 / Core expertise", headingFirst: "Make complex", headingEmphasis: "supply chains", headingLast: "work.", description: "Practical leadership across procurement, industrial inventory and public tender governance, grounded in the realities of production." },
    services: { kicker: "03 / Advisory & training", promise: "Clear priorities. Measurable operational impact.", headingFirst: "Where I can", headingEmphasis: "make a difference." },
    insights: { kicker: "04 / Lessons learned & field experience", heading: "Track Record & Insights", firstTitle: "Field Experience & Key Insights", firstDescription: "Beyond theoretical advice, my approach is built on hands-on field experience. By sharing practical lessons learned from past industrial and procurement operations, I help partners anticipate challenges, streamline decision-making, and avoid costly mistakes from day one.", secondTitle: "Proven Track Record & Lessons Learned", secondDescription: "Every project brings valuable operational insights. Through real-world feedback and documented results, I translate years of on-the-ground experience into clear, actionable guidance—giving partners the confidence and market intelligence needed to succeed." },
    contact: { kicker: "05 / Begin a conversation", headingFirst: "Let’s get to", headingEmphasis: "work.", description: "Available for advisory mandates, leadership roles and tailored training across Algeria.", basedIn: "Based in", languages: "Languages", linkedin: "LinkedIn profile", resume: "Download CV", resumeAccessibleLabel: "Download Brahim Boutoutane Resume, December 2026 V1, PDF" },
    footer: { description: "Procurement / Supply Chain / Advisory", backToTop: "Back to top" },
  },
  fr: {
    documentTitle: "Boutoutane Brahim | Conseil en achats et supply chain",
    metaDescription: "Conseil en achats et supply chain, conformité des marchés publics, optimisation SAP MM et formation des équipes en Algérie et dans le Golfe.",
    chooseLanguage: "Choisir la langue",
    languageNames: { en: "Anglais", fr: "Français", ar: "Arabe" },
    navigationLabel: "Navigation principale",
    nav: { experience: "Parcours", expertise: "Expertise", services: "Services", insights: "Retours d’expérience" },
    header: { email: "Prendre contact", whatsapp: "Discuter sur WhatsApp" },
    hero: { discuss: "Échanger sur une mission", explore: "Découvrir mon expertise", steelmakingImage: "Procédé de fabrication de l’acier dans une usine", portraitImage: "Portrait de Boutoutane Brahim", photoLabel: "SIDÉRURGIE", photoLocation: "ANNABA, ALGÉRIE", yearsInIndustry: "ans dans l’industrie lourde", scroll: "Défiler pour découvrir", metricsLabel: "Repères de carrière" },
    clock: { label: "HEURE LOCALE À ANNABA", accessibleLabel: "Date et heure locales à Annaba, Algérie" },
    experience: { kicker: "01 / Expérience professionnelle", headingFirst: "L’expérience du", headingEmphasis: "terrain.", description: "Trois décennies à transformer les contraintes opérationnelles en systèmes d’achat plus fiables et plus lisibles.", linkedin: "Retrouver mon profil LinkedIn" },
    expertise: { kicker: "02 / Domaines d’expertise", headingFirst: "Faire fonctionner", headingEmphasis: "les chaînes logistiques", headingLast: "complexes.", description: "Un leadership opérationnel en achats, gestion des stocks industriels et gouvernance des marchés publics, au plus près des réalités de production." },
    services: { kicker: "03 / Conseil et formation", promise: "Des priorités claires. Un impact opérationnel mesurable.", headingFirst: "Là où je peux", headingEmphasis: "faire la différence." },
    insights: { kicker: "04 / Retours d’expérience et enseignements", heading: "Expérience & enseignements", firstTitle: "Expérience de terrain et enseignements clés", firstDescription: "Au-delà des conseils théoriques, mon approche s’appuie sur une expérience concrète du terrain. En partageant les enseignements tirés d’opérations industrielles et d’achats, j’aide mes partenaires à anticiper les difficultés, à simplifier les décisions et à éviter des erreurs coûteuses dès le départ.", secondTitle: "Résultats éprouvés et leçons apprises", secondDescription: "Chaque projet apporte des enseignements opérationnels précieux. À partir des retours du terrain et de résultats documentés, je transforme des années d’expérience en recommandations claires et applicables, pour donner à mes partenaires la confiance et la connaissance du marché nécessaires à leur réussite." },
    contact: { kicker: "05 / Entrer en contact", headingFirst: "Passons à", headingEmphasis: "l’action.", description: "Disponible pour des missions de conseil, des postes de direction et des formations sur mesure en Algérie.", basedIn: "Localisation", languages: "Langues", linkedin: "Profil LinkedIn", resume: "Télécharger le CV", resumeAccessibleLabel: "Télécharger le CV de Brahim Boutoutane, décembre 2026, version 1, PDF" },
    footer: { description: "Achats / Supply chain / Conseil", backToTop: "Retour en haut" },
  },
  ar: {
    documentTitle: "براهيم بوتوتان | استشارات المشتريات وسلاسل الإمداد",
    metaDescription: "استشارات المشتريات وسلاسل الإمداد، والامتثال للصفقات العمومية، وتحسين SAP MM، وتدريب الفرق في الجزائر ودول الخليج.",
    chooseLanguage: "اختر اللغة",
    languageNames: { en: "الإنجليزية", fr: "الفرنسية", ar: "العربية" },
    navigationLabel: "التنقل الرئيسي",
    nav: { experience: "الخبرة", expertise: "مجالات الخبرة", services: "الخدمات", insights: "رؤى ميدانية" },
    header: { email: "ابدأ محادثة", whatsapp: "تواصل عبر واتساب" },
    hero: { discuss: "ناقش مهمة استشارية", explore: "استكشف مجالات الخبرة", steelmakingImage: "عملية صناعة الفولاذ في مصنع صناعي", portraitImage: "صورة براهيم بوتوتان", photoLabel: "صناعة الفولاذ", photoLocation: "عنابة، الجزائر", yearsInIndustry: "عاماً في الصناعات الثقيلة", scroll: "مرر لاستكشاف المزيد", metricsLabel: "أبرز محطات المسيرة المهنية" },
    clock: { label: "التوقيت المحلي في عنابة", accessibleLabel: "التاريخ والوقت المحليان في عنابة، الجزائر" },
    experience: { kicker: "01 / الخبرة المهنية", headingFirst: "خبرة من", headingEmphasis: "أرض الميدان.", description: "ثلاثة عقود من تحويل ضغوط التشغيل إلى أنظمة مشتريات أوضح وأكثر موثوقية.", linkedin: "تواصل عبر لينكدإن" },
    expertise: { kicker: "02 / مجالات الخبرة", headingFirst: "نجعل", headingEmphasis: "سلاسل الإمداد المعقدة", headingLast: "أكثر كفاءة.", description: "قيادة عملية للمشتريات والمخزون الصناعي وحوكمة الصفقات العمومية، مستندة إلى واقع الإنتاج." },
    services: { kicker: "03 / الاستشارات والتدريب", promise: "أولويات واضحة. أثر تشغيلي قابل للقياس.", headingFirst: "مجالات أستطيع فيها", headingEmphasis: "إحداث فرق." },
    insights: { kicker: "04 / دروس مستفادة وخبرة ميدانية", heading: "الخبرة والرؤى العملية", firstTitle: "الخبرة الميدانية وأهم الرؤى", firstDescription: "لا يقتصر نهجي على المشورة النظرية، بل يستند إلى خبرة ميدانية عملية. ومن خلال مشاركة الدروس المستفادة من العمليات الصناعية وعمليات المشتريات السابقة، أساعد الشركاء على توقع التحديات وتبسيط القرارات وتجنب الأخطاء المكلفة منذ البداية.", secondTitle: "سجل مثبت ودروس مستفادة", secondDescription: "يقدم كل مشروع رؤى تشغيلية قيّمة. ومن خلال الملاحظات الواقعية والنتائج الموثقة، أحوّل سنوات الخبرة الميدانية إلى إرشادات واضحة قابلة للتطبيق، تمنح الشركاء الثقة والمعرفة بالسوق اللازمتين للنجاح." },
    contact: { kicker: "05 / لنبدأ الحوار", headingFirst: "لنبدأ", headingEmphasis: "العمل.", description: "متاح للمهام الاستشارية والأدوار القيادية وبرامج التدريب المصممة حسب الحاجة في الجزائر.", basedIn: "الموقع", languages: "اللغات", linkedin: "الملف على لينكدإن", resume: "تنزيل السيرة الذاتية", resumeAccessibleLabel: "تنزيل السيرة الذاتية لبراهيم بوتوتان، ديسمبر 2026، الإصدار الأول، PDF" },
    footer: { description: "المشتريات / سلاسل الإمداد / الاستشارات", backToTop: "العودة إلى الأعلى" },
  },
};