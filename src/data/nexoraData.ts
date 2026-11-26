export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  detailedTitle: string;
  shortDescription: string;
  fullDescription: string;
  iconName: 'BrainCircuit' | 'Workflow' | 'BarChart3' | 'Code2' | 'BotMessageSquare' | 'CloudCog';
  benefits: string[];
  useCases: string[];
  techStack: string[];
  accent: 'purple' | 'cyan';
}

export interface SolutionProduct {
  id: string;
  name: string;
  tagline: string;
  overview: string;
  features: string[];
  benefits: string[];
  badge: string;
  accent: 'purple' | 'cyan';
  mockupType: 'flow' | 'insights' | 'assist';
}

export interface InsightArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readingTime: string;
  excerpt: string;
  featured?: boolean;
  gradient: string;
  author: string;
  content: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  accent: string;
  specialty: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  roleTitle: string;
  personaName: string;
  companyType: string;
}

export const TECH_BADGES = [
  'Artificial Intelligence',
  'Machine Learning',
  'Python',
  'Cloud Computing',
  'Data Analytics',
  'Automation',
];

export const FULL_TECH_STACK = [
  { name: 'Python', category: 'AI & Backend' },
  { name: 'JavaScript', category: 'Web Platform' },
  { name: 'React', category: 'Frontend UI' },
  { name: 'Node.js', category: 'Runtime & APIs' },
  { name: 'TensorFlow', category: 'Deep Learning' },
  { name: 'PyTorch', category: 'ML Research' },
  { name: 'SQL', category: 'Data Warehousing' },
  { name: 'AWS', category: 'Cloud Infrastructure' },
  { name: 'Docker', category: 'Containerization' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-ml',
    slug: 'ai-machine-learning',
    title: 'AI & Machine Learning',
    detailedTitle: 'Artificial Intelligence & Machine Learning',
    shortDescription:
      'Develop intelligent systems that learn, adapt and improve business operations.',
    fullDescription:
      'We design, train, and deploy custom machine learning models and predictive AI systems tailored to your operational data—turning complex patterns into reliable forecasting, anomaly detection, and intelligent decision support.',
    iconName: 'BrainCircuit',
    benefits: [
      'Higher forecasting accuracy across demand, churn, and inventory',
      'Automated pattern recognition across unstructured documents and signals',
      'Continuous model monitoring and lifecycle governance',
    ],
    useCases: [
      'Predictive maintenance and operational risk scoring',
      'Intelligent document classification and extraction',
      'Personalized recommendation engines for SaaS and e-commerce',
    ],
    techStack: ['Python', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'FastAPI'],
    accent: 'purple',
  },
  {
    id: 'automation',
    slug: 'business-automation',
    title: 'Business Automation',
    detailedTitle: 'Business Process Automation',
    shortDescription:
      'Automate repetitive tasks and optimize workflows.',
    fullDescription:
      'Eliminate manual bottlenecks across finance, operations, and customer onboarding. Our intelligent automation pipelines connect your existing tools with AI-driven routing, validation, and exception handling.',
    iconName: 'Workflow',
    benefits: [
      'Dramatically reduced manual data entry and operational overhead',
      'Faster turnaround times with 24/7 rule and AI-assisted execution',
      'Full auditability and human-in-the-loop approval checkpoints',
    ],
    useCases: [
      'Automated invoice processing and ERP reconciliation',
      'Cross-platform CRM and ticketing synchronization',
      'Employee onboarding and compliance workflow orchestration',
    ],
    techStack: ['Python', 'Node.js', 'Webhooks', 'Redis', 'Docker'],
    accent: 'cyan',
  },
  {
    id: 'analytics',
    slug: 'data-analytics',
    title: 'Data Analytics',
    detailedTitle: 'Data Analytics & Visualization',
    shortDescription:
      'Convert raw data into actionable business insights.',
    fullDescription:
      'Unify fragmented data silos into clean, governed analytics pipelines and executive-ready dashboards. We help leadership teams track KPIs in real time and uncover growth opportunities hidden in operational metrics.',
    iconName: 'BarChart3',
    benefits: [
      'Single source of truth across product, sales, and finance data',
      'Interactive self-serve dashboards for faster executive decisions',
      'Automated anomaly alerts when key metrics drift',
    ],
    useCases: [
      'Executive revenue and cohort retention intelligence',
      'Supply chain visibility and SLA performance tracking',
      'Marketing attribution and funnel conversion analytics',
    ],
    techStack: ['SQL', 'Python', 'dbt', 'PostgreSQL', 'React'],
    accent: 'purple',
  },
  {
    id: 'software',
    slug: 'custom-software',
    title: 'Custom Software Development',
    detailedTitle: 'Full-Stack Software Development',
    shortDescription:
      'Build scalable digital products tailored to business needs.',
    fullDescription:
      'From rapid MVP prototypes to resilient enterprise web platforms, our engineering team builds clean, maintainable full-stack software designed for speed, security, and long-term scalability.',
    iconName: 'Code2',
    benefits: [
      'Modular, API-first architecture built for future expansion',
      'Responsive, accessible user interfaces with modern UX standards',
      'Automated testing and CI/CD pipelines from day one',
    ],
    useCases: [
      'B2B SaaS platforms and customer-facing web portals',
      'Internal operations consoles and workflow tools',
      'Legacy system modernization and API integration layers',
    ],
    techStack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    accent: 'cyan',
  },
  {
    id: 'chatbots',
    slug: 'ai-chatbots',
    title: 'AI Chatbots & Assistants',
    detailedTitle: 'AI Chatbots & Virtual Assistants',
    shortDescription:
      'Create conversational AI experiences for customers and teams.',
    fullDescription:
      'Deliver instant, context-aware assistance across web, support desks, and internal knowledge bases. Our conversational AI agents combine retrieval-augmented generation (RAG) with strict guardrails and seamless human handoff.',
    iconName: 'BotMessageSquare',
    benefits: [
      '24/7 instant responses grounded in your verified documentation',
      'Reduced tier-1 support load while preserving brand voice',
      'Seamless escalation to human agents with full conversation context',
    ],
    useCases: [
      'Customer support triage and order/account self-service',
      'Internal HR, IT, and engineering knowledge copilots',
      'Interactive lead qualification and onboarding assistants',
    ],
    techStack: ['Python', 'LLM APIs', 'Vector DB', 'React', 'WebSockets'],
    accent: 'purple',
  },
  {
    id: 'cloud',
    slug: 'cloud-solutions',
    title: 'Cloud & Digital Solutions',
    detailedTitle: 'Cloud Infrastructure & Deployment',
    shortDescription:
      'Build flexible, scalable and secure cloud-based applications.',
    fullDescription:
      'Architect resilient cloud environments that scale effortlessly with demand. We design containerized deployments, observability stacks, and security-first cloud foundations so your AI and software workloads run reliably.',
    iconName: 'CloudCog',
    benefits: [
      'High availability and auto-scaling under variable traffic loads',
      'Infrastructure-as-code for repeatable, auditable deployments',
      'Cost optimization and real-time telemetry monitoring',
    ],
    useCases: [
      'Cloud migration and containerized microservices deployment',
      'ML model serving infrastructure with GPU/CPU autoscaling',
      'Zero-downtime CI/CD release pipelines and disaster recovery',
    ],
    techStack: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
    accent: 'cyan',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Innovation First',
    description: 'We embrace emerging technologies to solve modern challenges.',
    iconName: 'Sparkles' as const,
  },
  {
    title: 'Data-Driven Thinking',
    description: 'We transform information into meaningful decisions.',
    iconName: 'LineChart' as const,
  },
  {
    title: 'Scalable Engineering',
    description: 'We design solutions that grow alongside businesses.',
    iconName: 'Layers' as const,
  },
  {
    title: 'Human-Centered Technology',
    description: 'We build intuitive experiences that people love using.',
    iconName: 'Users' as const,
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand business challenges and objectives.',
  },
  {
    step: '02',
    title: 'Strategize',
    description: 'Design a technology roadmap and solution architecture.',
  },
  {
    step: '03',
    title: 'Build',
    description: 'Develop, test and optimize intelligent solutions.',
  },
  {
    step: '04',
    title: 'Transform',
    description: 'Deploy solutions and continuously improve performance.',
  },
];

export const SOLUTIONS: SolutionProduct[] = [
  {
    id: 'nexora-flow',
    name: 'Nexora Flow',
    badge: 'Workflow Automation',
    tagline: 'AI-powered workflow automation platform.',
    overview:
      'An intelligent workflow automation platform that helps businesses reduce repetitive tasks by connecting triggers, AI classification, and cross-app actions in a visual orchestration canvas.',
    features: [
      'Visual drag-and-drop workflow builder with conditional AI routing',
      'Pre-built connectors for CRM, email, Slack, and ERP webhooks',
      'Real-time execution logs, retry policies, and human-approval gates',
    ],
    benefits: [
      'Cut manual operational handoffs and accelerate cycle times',
      'Eliminate error-prone copy-paste workflows across departments',
      'Scale repeatable processes without expanding headcount',
    ],
    accent: 'purple',
    mockupType: 'flow',
  },
  {
    id: 'nexora-insights',
    name: 'Nexora Insights',
    badge: 'Business Intelligence',
    tagline: 'Intelligent analytics and business intelligence dashboard.',
    overview:
      'A business intelligence platform that transforms raw operational data into interactive dashboards, natural-language metric queries, and automated anomaly alerts.',
    features: [
      'Unified KPI cockpit with live trend forecasting and cohort breakdowns',
      'Natural-language query bar to explore metrics without writing SQL',
      'Automated weekly executive digests and threshold alerts',
    ],
    benefits: [
      'Turn scattered spreadsheets into a single decision-ready view',
      'Spot revenue risks and operational bottlenecks days earlier',
      'Empower non-technical teams to answer data questions independently',
    ],
    accent: 'cyan',
    mockupType: 'insights',
  },
  {
    id: 'nexora-assist',
    name: 'Nexora Assist',
    badge: 'Conversational AI',
    tagline: 'AI-powered customer support assistant.',
    overview:
      'An AI-powered virtual assistant that helps organizations automate customer interactions with grounded knowledge-base answers, instant ticket triage, and smooth human escalation.',
    features: [
      'Context-aware responses grounded in your verified help docs',
      'Automatic intent detection, sentiment tagging, and CRM sync',
      'One-click escalation to live support agents with full summary',
    ],
    benefits: [
      'Deliver instant, accurate responses around the clock',
      'Reduce repetitive support volume while keeping CSAT high',
      'Equip human agents with drafted replies and ticket context',
    ],
    accent: 'purple',
    mockupType: 'assist',
  },
];

export const ILLUSTRATIVE_STATS = [
  {
    value: 50,
    suffix: '+',
    label: 'Projects Conceptually Delivered',
    sublabel: 'Illustrative prototype figure',
  },
  {
    value: 25,
    suffix: '+',
    label: 'Technology Solutions',
    sublabel: 'Illustrative prototype figure',
  },
  {
    value: 98,
    suffix: '%',
    label: 'Client Satisfaction Target',
    sublabel: 'Illustrative prototype target',
  },
  {
    value: 24,
    suffix: '/7',
    label: 'Intelligent Automation',
    sublabel: 'Continuous operational capability',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Integrating an intelligent workflow layer transformed how our lean team handles onboarding and reporting—freeing engineers to focus on core product innovation.',
    roleTitle: 'Startup Founder',
    personaName: 'Aarav Mehta (Sample Persona)',
    companyType: 'Fictional B2B SaaS Concept',
  },
  {
    id: 't2',
    quote:
      'Having real-time analytics alongside automated exception routing gave our operations team clarity we never had with fragmented spreadsheets.',
    roleTitle: 'Business Operations Manager',
    personaName: 'Elena Vance (Sample Persona)',
    companyType: 'Fictional Logistics Enterprise',
  },
  {
    id: 't3',
    quote:
      'The architectural balance between scalable cloud engineering and clean, human-centered interfaces makes this approach stand out for modern organizations.',
    roleTitle: 'Technology Consultant',
    personaName: 'Marcus Chen (Sample Persona)',
    companyType: 'Fictional Advisory Practice',
  },
];

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: 'ai-transforming-businesses',
    title: 'How Artificial Intelligence Is Transforming Modern Businesses',
    category: 'Artificial Intelligence',
    date: 'October 14, 2026',
    readingTime: '6 min read',
    excerpt:
      'From predictive forecasting to intelligent customer experiences, explore how practical AI adoption is reshaping competitive advantage across industries.',
    featured: true,
    gradient: 'from-[#8157FF]/40 via-[#10162A] to-[#35D6E8]/30',
    author: 'NEXORA Research Desk (Demo)',
    content: [
      'Artificial intelligence has moved decisively beyond experimental labs into everyday business operations. Organizations of every size are discovering that the highest-impact AI initiatives rarely begin with hype—they begin with a clearly defined operational bottleneck.',
      'Whether it is predicting inventory demand, summarizing complex customer feedback, or routing support tickets with high precision, modern AI systems amplify human teams rather than replacing their judgment.',
      'Successful adoption requires three pillars: clean and accessible data pipelines, human-centered interface design, and measurable business KPIs from day one. Companies that treat AI as an integrated engineering discipline rather than a standalone novelty consistently outperform their peers.',
    ],
  },
  {
    id: 'future-of-automation',
    title: 'The Future of Business Process Automation',
    category: 'Automation',
    date: 'October 08, 2026',
    readingTime: '5 min read',
    excerpt:
      'Why static rule-based scripts are giving way to adaptive, AI-orchestrated workflows that handle exceptions gracefully.',
    gradient: 'from-[#35D6E8]/35 via-[#10162A] to-[#8157FF]/30',
    author: 'NEXORA Automation Lab (Demo)',
    content: [
      'Traditional automation excelled at rigid, predictable tasks—moving a row from one spreadsheet to another when every field matched an exact format. The moment an invoice arrived with a slightly different layout, the script broke.',
      'Next-generation business process automation pairs deterministic APIs with intelligent classification and extraction models. Workflows can now interpret unstructured inputs, verify confidence thresholds, and route edge cases to human reviewers automatically.',
      'The result is resilient automation that adapts as business tools evolve, cutting manual busywork while keeping humans firmly in control of critical decisions.',
    ],
  },
  {
    id: 'ml-data-to-decisions',
    title: 'Machine Learning: From Data to Decisions',
    category: 'Machine Learning',
    date: 'September 29, 2026',
    readingTime: '7 min read',
    excerpt:
      'A practical framework for turning historical operational records into reliable, production-grade predictive models.',
    gradient: 'from-[#8157FF]/35 via-[#10162A] to-[#6366F1]/30',
    author: 'NEXORA Data Science (Demo)',
    content: [
      'Many machine learning prototypes stall before reaching production because teams optimize model complexity before validating data quality and decision workflows.',
      'Starting with a clear decision—such as identifying which accounts are most likely to churn next quarter—allows engineers to engineer relevant features, establish baseline metrics, and deploy lightweight models that deliver immediate value.',
      'Once in production, continuous monitoring for data drift ensures predictions remain trustworthy as market conditions shift.',
    ],
  },
  {
    id: 'why-data-analytics',
    title: 'Why Every Business Needs Data Analytics',
    category: 'Data Analytics',
    date: 'September 18, 2026',
    readingTime: '4 min read',
    excerpt:
      'How unified dashboards and clean telemetry replace guesswork with confident, timely strategic execution.',
    gradient: 'from-[#35D6E8]/30 via-[#10162A] to-[#0EA5E9]/25',
    author: 'NEXORA Analytics Team (Demo)',
    content: [
      'Growing companies generate thousands of signals every day across CRM platforms, billing systems, and product telemetry. Without a unified analytics layer, those signals remain trapped in silos.',
      'Modern business intelligence brings these streams together into a single source of truth—giving founders, operators, and analysts shared visibility into what is working and where friction is emerging.',
      'When teams trust their numbers, meetings shift from debating whose spreadsheet is right to deciding what action to take next.',
    ],
  },
  {
    id: 'building-scalable-software',
    title: 'Building Scalable Software Products',
    category: 'Engineering',
    date: 'September 05, 2026',
    readingTime: '6 min read',
    excerpt:
      'Architectural principles for designing modular, cloud-ready web applications that stay fast as your user base grows.',
    gradient: 'from-[#8157FF]/30 via-[#10162A] to-[#35D6E8]/35',
    author: 'NEXORA Engineering (Demo)',
    content: [
      'Scalability is not just about handling high traffic—it is about keeping a codebase clean enough that your team can ship new features safely as complexity increases.',
      'By combining strongly typed TypeScript interfaces, modular API boundaries, containerized deployments, and automated observability, startups can move quickly in the early stages without accumulating crippling technical debt.',
    ],
  },
  {
    id: 'generative-ai-innovation',
    title: 'Generative AI and the Next Wave of Innovation',
    category: 'Generative AI',
    date: 'August 24, 2026',
    readingTime: '5 min read',
    excerpt:
      'Understanding how retrieval-augmented generation and domain-specific copilots are redefining knowledge work.',
    gradient: 'from-[#A855F7]/35 via-[#10162A] to-[#35D6E8]/30',
    author: 'NEXORA AI Research (Demo)',
    content: [
      'Generative AI has unlocked natural-language interfaces for software that previously required specialized training. Yet enterprise reliability demands more than a generic prompt.',
      'By grounding generative models in verified company knowledge bases through Retrieval-Augmented Generation (RAG) and enforcing clear permission boundaries, businesses can deploy helpful assistants that are accurate, auditable, and aligned with brand standards.',
    ],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'ceo',
    name: 'Rohan Kulkarni',
    role: 'Chief Executive Officer',
    specialty: 'Product Strategy & Enterprise AI',
    bio: 'Fictional executive profile representing strategic leadership focused on making practical AI accessible to growing businesses.',
    initials: 'RK',
    accent: 'from-[#8157FF] to-[#35D6E8]',
  },
  {
    id: 'cto',
    name: 'Ananya Sharma',
    role: 'Chief Technology Officer',
    specialty: 'Distributed Systems & Cloud Architecture',
    bio: 'Fictional engineering leader profile overseeing scalable full-stack platforms, cloud reliability, and security architecture.',
    initials: 'AS',
    accent: 'from-[#35D6E8] to-[#8157FF]',
  },
  {
    id: 'ai-head',
    name: 'Dr. Vikram Nair',
    role: 'Head of AI Research',
    specialty: 'Machine Learning & Applied NLP',
    bio: 'Fictional research lead profile guiding applied machine learning, retrieval-augmented generation, and model evaluation.',
    initials: 'VN',
    accent: 'from-[#8157FF] to-[#C084FC]',
  },
  {
    id: 'design-head',
    name: 'Maya Lin',
    role: 'Head of Product Design',
    specialty: 'Human-Centered AI Interfaces',
    bio: 'Fictional design leader profile crafting intuitive SaaS experiences that turn complex data workflows into effortless tools.',
    initials: 'ML',
    accent: 'from-[#35D6E8] to-[#60A5FA]',
  },
];

export const CORE_VALUES = [
  {
    title: 'Innovation',
    description: 'Pushing boundaries with purposeful, forward-looking technology.',
  },
  {
    title: 'Integrity',
    description: 'Building transparent, responsible, and trustworthy AI systems.',
  },
  {
    title: 'Collaboration',
    description: 'Partnering closely with teams to solve real operational problems.',
  },
  {
    title: 'Excellence',
    description: 'Delivering clean engineering, refined design, and measurable quality.',
  },
  {
    title: 'Continuous Learning',
    description: 'Evolving alongside rapid advancements in AI and software engineering.',
  },
];
