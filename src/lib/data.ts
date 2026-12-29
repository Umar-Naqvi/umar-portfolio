export type ProjectCategory = 'product' | 'growth' | 'analytics';

export interface ProjectItem {
  id: string;
  type: 'live' | 'case-study';
  category: ProjectCategory;
  title: string;
  heading: string;
  subtitle?: string;
  logoUrl?: string;
  logoBg?: 'dark' | 'light' | 'none';
  icon?: 'Variable' | 'TrendingUp' | 'ShoppingBag' | 'BarChart3' | 'Workflow' | 'Sparkles' | 'Receipt';
  description: string;
  secondaryText?: string;
  techStackBadge: string[];
  metrics: string[];
  year?: string;
  cta: { text: string; link: string };
  secondaryLink?: { text: string; link: string } | null;
  technicalImplementation?: {
    title: string;
    techDecisions?: { title: string; points: string[] };
    architectureChoice?: { title: string; body: string };
    whyThisMattered?: { title: string; body: string };
    aiIntegrationChallenge?: { title: string; body: string; points: string[] };
    productInsight?: { title: string; body: string };
  };
}

export const AI_MODEL_CONFIG = {
  id: 'gemini-3.5-flash-lite',
  displayName: 'Gemini 3.5 Flash-Lite',
  badge: 'GEMINI-3.5-FLASH-LITE',
};

export const portfolioData = {
  profile: {
    name: 'Mohammed Umar Ben Naqvi',
    shortName: 'Umar Naqvi',
    role: 'Product, Growth & Business Operations',
    secondaryRole: 'AI-Native Builder',
    currentRole: 'Business Development Associate at LeadIcon Technologies Pvt. Ltd.',
    tagline: 'Turning customer requirements into working apps in 24 hours—and finalized products in 72.',
    location: 'Bengaluru, Karnataka, India',
    availability: 'Open to Product, Growth & Business Ops opportunities',
    resumeUrl: '/Umar_Naqvi_Integrated_Resume.pdf',
    resumeFileName: 'Umar_Naqvi_Integrated_Resume.pdf',
    logoUrl: '/logo.png',
    languages: ['English', 'Hindi', 'Kannada'],
    contact: {
      email: 'mdumarnaqvi4@gmail.com',
      phone: '+91 73491 08925',
      whatsappNumber: '917349108925',
      socials: {
        linkedin: 'https://www.linkedin.com/in/mohammedumarnaqvi/',
        github: 'https://github.com/mdumarnaqvi',
        instagram: 'https://www.instagram.com/umar_irwin/',
        instagramHandle: '@umar_irwin',
        x: 'https://x.com/umar_irwin',
        xHandle: '@umar_irwin',
        whatsapp:
          'https://wa.me/917349108925?text=Hi%20Umar%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect.',
        portfolio: 'https://umarnaqvi-portfolio.vercel.app',
      },
    },
    bio: 'Cross-functional business and product professional with 3+ years of combined experience across product strategy, growth marketing, business analysis, CRM operations, and AI-accelerated product building. Currently at LeadIcon Technologies in Bengaluru, I bridge business requirements, mobile app releases, and paid acquisition—shipping working apps and products within 24 hours of customer contact, then optimizing and finalizing them within 72 hours.',
    aboutPreview:
      'I operate at the intersection of product strategy, growth execution, and AI-native building. Whether gathering requirements for AI and CRM software at LeadIcon, running performance campaigns across Google, Meta, and LinkedIn, or shipping SaaS tools solo with Next.js and Firebase, I focus on turning real customer needs into measurable outcomes fast.\n\nMy operating rhythm: Understand the business bottleneck, deliver a working app or product within 24 hours, and iterate directly with stakeholders to finalize it within 72 hours.',
    philosophy:
      'AI is the ultimate implementation layer. Combined with sharp product thinking, CRM analytics, and growth discipline, it eliminates execution bottlenecks so teams can validate with working products in hours instead of waiting months for specs.',
    hobbies: [
      'Football Enthusiast (EA Sports FC)',
      'Avid Reader (Durjoy Dutta, Colleen Hoover)',
      'AI & MarTech Explorer (Gemini, RAG Agents, Workflow Automation)',
    ],
  },

  deliveryWorkflow: {
    eyebrow: 'Rapid Delivery at LeadIcon Technologies',
    headline: 'From initial customer contact to a finalized product in 72 hours.',
    description:
      'While working for LeadIcon Technologies across AI, CRM, scanning software, and market research products, I translate customer requirements directly into working applications built for what people actually need—moving from discovery to production without traditional bottlenecks.',
    stages: [
      {
        window: 'Hour 0',
        title: 'Customer Discovery',
        detail:
          'Capture real operational pain points, requirements, and success criteria directly from initial customer contact.',
      },
      {
        window: '24 Hours',
        title: 'Working App & Solution',
        detail:
          'Architect and ship a functional, usable app or tailored product prototype so stakeholders experience the solution immediately.',
      },
      {
        window: '72 Hours',
        title: 'Optimized & Finalized',
        detail:
          'Incorporate customer feedback, refine UX, harden edge cases, and finalize the product ready for real-world deployment.',
      },
    ],
  },

  socialProof: [
    { metric: '24h → 72h', label: 'Working App to Final Product', sub: 'LeadIcon client delivery' },
    { metric: '3+ Yrs', label: 'Cross-Functional Experience', sub: 'Product, growth & CRM ops' },
    { metric: '100+', label: 'BillFlow Week-1 Active Users', sub: 'Concept to live SaaS' },
    { metric: '1M+', label: 'Organic Campaign Views', sub: 'National festival strategy' },
    { metric: '50%', label: 'Time Saved & Organic Growth', sub: 'SAP CRM & SEO outcomes' },
  ],

  experience: [
    {
      id: 'leadicon',
      period: 'Apr 2026 – Present',
      role: 'Business Development Associate',
      focus: 'Product, Growth & Business Operations',
      org: 'LeadIcon Technologies Pvt. Ltd.',
      location: 'Bengaluru, India',
      highlight:
        'Provided solutions within 24 hours with working apps and products, then optimized and finalized them within 72 hours from initial customer contact—tailored directly to what customers and teams needed.',
      bullets: [
        'Work across business development, product strategy, technology, and growth for solutions spanning AI, CRM, scanning software, and market research.',
        'Gather business requirements, drive feature planning, product analysis, and product-market fit research—translating business needs into actionable product requirements.',
        'Deliver working apps and tailored product solutions within 24 hours of initial customer contact, then optimize, iterate on feedback, and finalize within 72 hours.',
        'Coordinate Android and iOS application development, build preparation, release management, and publishing workflows for Google Play and Apple App Store.',
        'Plan and execute customer acquisition campaigns across Google Ads, Meta Ads, and LinkedIn; monitor ad spend, KPIs (CTR, CPC, CVR, ROAS), budgets, and growth opportunities.',
        'Manage website development, content strategy, UI/UX coordination, and technical, on-page, and off-page SEO alongside sales pitches, product decks, and marketing collateral.',
      ],
      tags: ['Product Strategy', '24h → 72h Delivery', 'App Store Releases', 'Google & Meta Ads', 'SEO', 'AI & CRM'],
    },
    {
      id: 'renuka',
      period: 'May 2024 – May 2025',
      role: 'CRM & Marketing Coordinator',
      focus: 'SAP CRM & Sales Operations',
      org: 'Renuka Automotive (Ashok Leyland)',
      location: 'Vijayapura, India',
      highlight: 'Reduced manual data compilation time by 50% through streamlined SAP CRM workflows and reporting dashboards.',
      bullets: [
        'Managed customer lifecycle data and sales tracking in SAP CRM to improve visibility across lead and sales pipelines.',
        'Analysed historical sales performance and customer data to identify trends, commercial opportunities, and process bottlenecks.',
        'Built Advanced Excel dashboards and periodic revenue reports to guide management decisions.',
        'Coordinated multi-district regional marketing campaigns aligned with sales team targets.',
      ],
      tags: ['SAP CRM', 'Advanced Excel', 'Sales Analytics', 'Regional GTM'],
    },
    {
      id: 'freelance',
      period: 'Apr 2023 – Mar 2024',
      role: 'Digital Marketing & Web Freelancer',
      focus: 'Client Growth & Deployment',
      org: 'Independent Consultant',
      location: 'Remote / India',
      highlight: 'Generated 1M+ organic views for a national-level college festival and contributed to 30% website traffic growth.',
      bullets: [
        'Developed integrated digital marketing strategies for clients across e-commerce, automotive, hospitality, and fitness.',
        'Executed SEO, SEM, content marketing, and social media campaigns focused on visibility, acquisition, and lead generation.',
        'Delivered full-cycle web projects from Figma wireframes through WordPress and Firebase implementation and deployment.',
        'Led social media strategy for a national-level college festival, generating over 1 million organic views.',
      ],
      tags: ['SEO / SEM', 'Figma', 'WordPress', 'Firebase', 'Content Strategy'],
    },
    {
      id: 'rediso',
      period: 'Nov 2022 – Jan 2023',
      role: 'Digital Marketing Intern',
      focus: 'SEO & Audience Research',
      org: 'REDISO International',
      location: 'Karnataka, India',
      highlight: 'Contributed to SEO content initiatives associated with 50% organic traffic growth.',
      bullets: [
        'Supported content publishing, website updates, social media campaign coordination, and audience outreach.',
        'Conducted market research to identify audience segments and engagement opportunities.',
        'Contributed to SEO content work and campaign performance reporting.',
      ],
      tags: ['SEO Content', 'Market Research', 'Campaign Reporting'],
    },
  ],

  education: [
    {
      id: 'mba',
      period: 'Nov 2024 – Feb 2026',
      degree: 'MBA, Marketing',
      institution: 'Golden Gate University, San Francisco',
      meta: 'GPA: 3.82 / 4.00',
      detail:
        'Applied strategic marketing, AARRR funnel frameworks, pricing models, and growth analytics across projects including DukaanBill, Amazon Growth Plan, and Uber × ICC.',
    },
    {
      id: 'bba',
      period: 'Oct 2021 – Oct 2024',
      degree: 'BBA, Marketing & Data Analytics',
      institution: 'BLDE A. S. Patil College of Commerce, Vijayapura',
      meta: 'Marketing & Analytics Foundation',
      detail:
        'Built strong fundamentals in data analytics, Tableau, and reporting; conducted an end-to-end organizational workflow study at SWASTIC Rotomatic.',
    },
  ],

  certifications: [
    { name: 'Google Ads Search Certification', issuer: 'Google' },
    { name: 'Google Analytics Certification (GA4)', issuer: 'Google' },
    { name: 'HubSpot Inbound Certification', issuer: 'HubSpot Academy' },
    { name: 'Advanced Excel', issuer: 'LearnVern' },
  ],

  skills: [
    {
      title: 'Growth & Performance',
      items: [
        'Growth Strategy & Funnel Design',
        'Google Ads, Meta Ads & LinkedIn Ads',
        'On-Page, Off-Page & Technical SEO',
        'SEM & Lead Generation',
        'CTR, CPC, CVR & ROAS Optimization',
        'Product Positioning & Content Strategy',
      ],
    },
    {
      title: 'Product & Tech Operations',
      items: [
        'Requirements Gathering & Feature Planning',
        '24h → 72h Rapid App Prototyping',
        'Product-Market Fit & Market Research',
        'Google Play & App Store Publishing',
        'Release Management & GTM Support',
        'AI-Native Building (Cursor, Claude, Gemini)',
      ],
    },
    {
      title: 'Business & CRM Analytics',
      items: [
        'SAP CRM, Salesforce & HubSpot',
        'Business Process Analysis & Improvement',
        'Stakeholder Collaboration & Sales Ops',
        'KPI, Revenue & Budget Tracking',
        'Advanced Excel, Tableau & Power BI',
        'Data Visualization & Reporting',
      ],
    },
    {
      title: 'Stack & Creative Tools',
      items: [
        'Next.js, React & Tailwind CSS',
        'Firebase, Vercel & WordPress',
        'GA4 & Google Search Console',
        'Jira, Figma & Microsoft Visio',
        'Canva & Adobe Premiere Pro',
        'ChatGPT, Gemini & RAG Workflows',
      ],
    },
  ],

  projects: [
    {
      id: 'billflow',
      type: 'live',
      category: 'product',
      year: '2025',
      title: 'BillFlow',
      heading: 'BillFlow — SaaS Billing Platform',
      subtitle: 'Mobile-first invoicing for Indian SMBs',
      logoUrl: '/billflow.png',
      logoBg: 'light',
      description:
        'Built a billing SaaS product for Indian SMBs from concept to live deployment using Next.js, Firebase, Tailwind CSS, and Vercel. Solves manual calculations, UPI payment friction, and unreliable internet for shop owners.',
      techStackBadge: ['Next.js', 'Firebase', 'Tailwind CSS', 'Vercel', 'PWA'],
      metrics: [
        '100+ active daily users in week 1',
        'Invoices created in under 10 seconds',
        'Offline-first architecture with UPI QR sharing',
      ],
      cta: { text: 'View Live Product', link: 'https://billflow.shop' },
      secondaryLink: { text: 'Technical Deep Dive', link: '/billflow-technical' },
    },
    {
      id: 'ai-twin',
      type: 'live',
      category: 'product',
      year: '2025–2026',
      title: 'AI Portfolio Twin',
      heading: 'AI Portfolio Twin — RAG Assistant',
      subtitle: 'Conversational interface powered by Gemini 3.5 Flash-Lite',
      logoUrl: '/logo.png',
      logoBg: 'dark',
      description:
        'A Retrieval-Augmented Generation assistant integrated directly into this portfolio. Visitors and recruiters can ask contextual questions about LeadIcon, my 24h→72h delivery workflow, shipped products, growth projects, and background in real time.',
      secondaryText:
        'Challenge: Static resumes hide context. Solution: An interactive AI assistant updated to Gemini 3.5 Flash-Lite.',
      techStackBadge: ['Gemini 3.5 Flash-Lite', 'RAG', 'Next.js', 'Vercel AI SDK'],
      metrics: [
        'Shipped in 2 days; upgraded to Gemini 3.5 Flash-Lite',
        'Grounded on resumes, LeadIcon work & case studies',
        'Low-latency streaming responses with quick prompts',
      ],
      cta: { text: 'Launch AI Twin', link: '#' },
      secondaryLink: null,
    },
    {
      id: 'dukaanbill',
      type: 'case-study',
      category: 'product',
      year: '2025',
      title: 'DukaanBill',
      heading: 'DukaanBill — Offline PWA & SaaS Growth Model',
      logoUrl: '/dukaanbill.png',
      logoBg: 'light',
      description:
        'Offline-first billing tool paired with an MBA SaaS freemium pricing strategy, revenue projections, and scalable customer acquisition framework tailored for 63M+ Indian MSMEs.',
      techStackBadge: ['React', 'PWA', 'Local Storage', 'Freemium Pricing', 'GTM'],
      metrics: [
        '100% offline reliability for MSMEs',
        'Freemium pricing & revenue projection model',
        'Shipped prototype in 2 weeks',
      ],
      cta: {
        text: 'View Case Study',
        link: 'https://drive.google.com/file/d/1EKhmWHEms5L6Ej2P1iZzdBX_6KTtW2tr/view?usp=drive_link',
      },
      technicalImplementation: {
        title: 'Product & Growth Strategy',
        techDecisions: {
          title: 'Key Product & Pricing Decisions:',
          points: [
            'Built as an offline-first PWA using browser storage to ensure zero internet dependency',
            'Deliberately excluded cloud sync for V1 to validate real shop-owner usage faster',
            'Designed a freemium pricing tier, revenue projection model, and scalable SMB acquisition funnel (MBA project)',
          ],
        },
        architectureChoice: {
          title: 'Core Trade-off:',
          body: 'Focused V1 validation on reliability and billing speed (<10s per bill) rather than complex sync infrastructure, keeping Browser Print API lean and fast on low-end devices.',
        },
        whyThisMattered: {
          title: 'Why This Mattered:',
          body: 'Combines hands-on product scoping with MBA-level monetization and customer acquisition modeling.',
        },
      },
    },
    {
      id: 'notevault',
      type: 'case-study',
      category: 'product',
      year: '2025',
      title: 'NoteVault',
      heading: 'NoteVault — AI Study Platform',
      logoUrl: '/notevault.png',
      logoBg: 'dark',
      description:
        'EdTech platform using Gemini AI to shift students from passive reading to active recall through structured, curriculum-aligned auto-generated quizzes.',
      techStackBadge: ['React', 'Firebase', 'Gemini AI', 'Prompt Engineering'],
      metrics: [
        'Structured JSON quiz generation',
        'Difficulty levels mapped to Bloom’s Taxonomy',
        'Hallucination guards grounded in uploaded notes',
      ],
      cta: {
        text: 'View Case Study',
        link: 'https://drive.google.com/file/d/1yHjGt3Hy1qcDq7GE8Sc40450laAAVfz3/view?usp=drive_link',
      },
      technicalImplementation: {
        title: 'AI Product Thinking',
        techDecisions: {
          title: 'AI Strategy:',
          points: [
            'Engineered structured prompt schemas for reliable JSON quiz responses',
            'Implemented difficulty tiers aligned to syllabus Bloom’s Taxonomy',
            'Integrated Firebase for real-time teacher–student synchronization',
          ],
        },
        aiIntegrationChallenge: {
          title: 'The Product Challenge:',
          body: 'How do you keep AI-generated assessments accurate, age-appropriate, and aligned to real curricula?',
          points: [
            'Built a validation layer over AI-generated questions',
            'Added retry logic with refined constraints',
            'Grounded outputs strictly on uploaded notes to curb hallucinations',
          ],
        },
        productInsight: {
          title: 'Product Insight:',
          body: 'AI is the engine, but trust is the product. Learners only adopt active-recall tools when they trust accuracy.',
        },
      },
    },
    {
      id: 'algebra-quest',
      type: 'case-study',
      category: 'product',
      year: '2025',
      title: 'Algebra Quest',
      heading: 'Algebra Quest — Gamified Math Learning',
      icon: 'Variable',
      logoBg: 'dark',
      description:
        'Narrative-driven EdTech product design created to carry Grade 3–6 learners past the 7-minute engagement drop-off point in algebra lessons.',
      techStackBadge: ['Gamification', 'Product Design', 'EdTech', 'UX Strategy'],
      metrics: [
        'Addressed 7-minute engagement drop-off',
        'Engagement-first narrative mission UX',
        'Non-intrusive progress reporting for parents',
      ],
      cta: {
        text: 'View Case Study',
        link: 'https://drive.google.com/file/d/1XxeoS25bzpdZKMU468-HXprnc6RtIIA0/view?usp=drive_link',
      },
      technicalImplementation: {
        title: 'Product Strategy',
        techDecisions: {
          title: 'Key Decisions:',
          points: [
            'Replaced digital worksheet UI with a mission-driven narrative experience',
            'Introduced algebraic variables intuitively via game mechanics before formal notation',
            'Designed concise, non-intrusive progress summaries for parents',
          ],
        },
        architectureChoice: {
          title: 'The Trade-off:',
          body: 'Prioritized flow state over early vocabulary mastery—engagement first, formal math terms once intuition clicks.',
        },
        whyThisMattered: {
          title: 'Why This Mattered:',
          body: 'Demonstrates user-psychology-led EdTech design and structured thinking around measurable retention bottlenecks.',
        },
      },
    },
    {
      id: 'uber-icc',
      type: 'case-study',
      category: 'growth',
      year: '2025–2026',
      title: 'Uber × ICC Campaign',
      heading: 'Uber × ICC — Integrated Acquisition Campaign',
      icon: 'TrendingUp',
      logoBg: 'dark',
      description:
        'MBA growth strategy project designing a multi-channel customer acquisition campaign with defined funnel stages, messaging, and KPI tracking around high-intent live sports moments.',
      techStackBadge: ['Growth Strategy', 'Multi-Channel Funnel', 'KPI Tracking', 'MBA Project'],
      metrics: [
        'End-to-end acquisition funnel architecture',
        'Cross-channel attribution & KPI dashboard plan',
        'Event-driven customer acquisition positioning',
      ],
      cta: {
        text: 'Ask AI Twin About This',
        link: '#chat',
      },
      technicalImplementation: {
        title: 'Campaign Architecture',
        techDecisions: {
          title: 'Strategic Pillars:',
          points: [
            'Mapped awareness, consideration, conversion, and repeat-ride funnel stages',
            'Defined channel-specific creative and targeting hypotheses across digital and experiential touchpoints',
            'Established performance metrics (CTR, CPC, CVR, CAC, ROAS) for ongoing campaign optimization',
          ],
        },
        whyThisMattered: {
          title: 'Why This Mattered:',
          body: 'Translates brand-scale partnerships into disciplined, measurable acquisition funnels rather than vanity reach.',
        },
      },
    },
    {
      id: 'amazon-growth',
      type: 'case-study',
      category: 'growth',
      year: '2025–2026',
      title: 'Amazon Growth Plan',
      heading: 'Amazon — Digital Marketing Growth Plan',
      icon: 'ShoppingBag',
      logoBg: 'dark',
      description:
        'Comprehensive MBA growth framework combining customer segmentation, lifecycle retention strategies, and KPI performance dashboards.',
      techStackBadge: ['Segmentation', 'Retention Strategy', 'Performance Dashboards', 'MBA Project'],
      metrics: [
        'Structured audience segmentation framework',
        'Lifecycle retention & repeat-purchase levers',
        'Executive KPI tracking dashboard design',
      ],
      cta: {
        text: 'Ask AI Twin About This',
        link: '#chat',
      },
      technicalImplementation: {
        title: 'Growth Framework',
        techDecisions: {
          title: 'Core Components:',
          points: [
            'Segmented cohorts by behavior, frequency, and value drivers',
            'Designed retention loops aligned to repeat engagement and loyalty metrics',
            'Specified performance dashboards tying acquisition spend directly to LTV and revenue outcomes',
          ],
        },
        whyThisMattered: {
          title: 'Why This Mattered:',
          body: 'Demonstrates analytical marketing discipline across both acquisition efficiency and long-term retention.',
        },
      },
    },
    {
      id: 'deloitte-analytics',
      type: 'case-study',
      category: 'analytics',
      year: '2024–2025',
      title: 'Deloitte Data Simulation',
      heading: 'Deloitte Data Analytics Simulation',
      icon: 'BarChart3',
      logoBg: 'dark',
      description:
        'Built an interactive Tableau dashboard and performed Advanced Excel analysis on a complex dataset to uncover actionable business insights.',
      techStackBadge: ['Tableau', 'Advanced Excel', 'Data Visualization', 'Business Insights'],
      metrics: [
        'Interactive Tableau executive dashboard',
        'Complex dataset cleaning & Excel modeling',
        'Structured business insight recommendations',
      ],
      cta: {
        text: 'Ask AI Twin About This',
        link: '#chat',
      },
      technicalImplementation: {
        title: 'Analytics Methodology',
        techDecisions: {
          title: 'Execution Steps:',
          points: [
            'Cleaned and structured raw multi-dimensional data using Advanced Excel formulas and pivot logic',
            'Designed clear Tableau visualizations highlighting key variance drivers and performance trends',
            'Synthesized findings into stakeholder-ready business recommendations',
          ],
        },
      },
    },
    {
      id: 'swastic-workflow',
      type: 'case-study',
      category: 'analytics',
      year: '2024',
      title: 'SWASTIC Workflow Study',
      heading: 'Organizational Workflow Study — SWASTIC Rotomatic',
      icon: 'Workflow',
      logoBg: 'dark',
      description:
        'Studied end-to-end organizational workflows for an industrial manufacturer to identify operational inefficiencies and recommend targeted process improvements.',
      techStackBadge: ['Process Analysis', 'Operations', 'Microsoft Visio', 'Recommendations'],
      metrics: [
        'End-to-end operational workflow mapping',
        'Bottleneck & handoff inefficiency audit',
        'Actionable process improvement roadmap',
      ],
      cta: {
        text: 'Ask AI Twin About This',
        link: '#chat',
      },
      technicalImplementation: {
        title: 'Process Analysis Summary',
        techDecisions: {
          title: 'Key Focus Areas:',
          points: [
            'Documented current-state workflows across departments and handoff points',
            'Isolated manual bottlenecks, rework loops, and reporting delays',
            'Proposed practical process streamlining recommendations for operational throughput',
          ],
        },
      },
    },
  ] as ProjectItem[],
};
