import {
  BrainCircuit,
  Building2,
  Code2,
  Factory,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  LifeBuoy,
  Lock,
  Monitor,
  Plug,
  Rocket,
  ShoppingBag,
  Smartphone,
  Target,
  TrendingUp,
  Truck,
  Users,
  Eye,
  Briefcase,
  type LucideIcon,
} from "lucide-react";

export const SITE = {
  name: "SoftDevSol",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://softdevsol.com",
  email: "hello@softdevsol.com",
  billingEmail: "billing@softdevsol.com",
  careersEmail: "hello@softdevsol.com",
  description:
    "SoftDevSol designs, builds and supports custom software, web and mobile applications, integrations and AI automation for startups, growing businesses and enterprise teams around the world.",
};

export const HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_222138_3e3205be-3364-417b-a64a-bfe087acbec4.mp4";

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "Services", href: "/services" },
  { label: "Medical Billing", href: "/medical-billing-rcm" },
  { label: "Industries", href: "/industries" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "FAQs", href: "/faqs" },
];

export const COMPANY_LINKS: NavLink[] = [
  { label: "About Us", href: "/about-us" },
  { label: "Why Choose Us", href: "/why-choose-us" },
  { label: "Our Process", href: "/our-process" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact-us" },
];

export const LEGAL_LINKS: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

/** Hero figures: commitments we can stand behind, not inflated counts. */
export const STATS = [
  { value: "1", suffix: "Day", label: "Reply\nTime" },
  { value: "2", suffix: "Wks", label: "To Your\nProposal" },
  { value: "100", suffix: "%", label: "Code\nOwnership" },
];

export const TECH = [
  ".NET / C#",
  "ASP.NET Core",
  "Node.js",
  "Express",
  "React",
  "Next.js",
  "TypeScript",
  "React Native",
  "SQL Server",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Microsoft Azure",
  "AWS",
  "Google Cloud",
  "Large language model APIs",
  "Retrieval-augmented generation",
  "Workflow automation",
];

export type Service = {
  slug: string;
  title: string;
  summary: string;
  intro: string;
  points: string[];
  deliverables: string[];
  icon: LucideIcon;
};

export const SERVICES: Service[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software",
    summary: "Applications designed around your workflows, customers and growth plans.",
    intro:
      "Off-the-shelf tools force your team to work around them. We build software that fits how your business actually runs, from internal operations systems to customer-facing platforms, designed to grow with you.",
    points: ["Business process systems", "Customer platforms", "Legacy modernisation", "MVPs for new products"],
    deliverables: [
      "Requirements and solution design",
      "Architecture and technical plan",
      "Production-ready application",
      "Automated tests and documentation",
      "Deployment and handover",
    ],
    icon: Code2,
  },
  {
    slug: "web-application-development",
    title: "Web Applications",
    summary: "Fast, secure web apps, portals and dashboards built with .NET, React and the MERN stack.",
    intro:
      "We build web applications that load fast, work on every device and stay maintainable. Customer portals, admin dashboards, booking systems and SaaS products, built on proven stacks your future team can hire for.",
    points: [".NET and ASP.NET Core", "React and Next.js", "MERN stack", "Portals and dashboards"],
    deliverables: [
      "Responsive user interface",
      "Secure back end and APIs",
      "Role-based access control",
      "Cloud hosting and CI/CD",
      "Performance and security checks",
    ],
    icon: Monitor,
  },
  {
    slug: "mobile-app-development",
    title: "Mobile Apps",
    summary: "Cross-platform and native apps for iOS and Android, from MVP to scale.",
    intro:
      "We design and build mobile apps people keep using. Most projects use React Native for one shared codebase across iOS and Android, with native modules where performance or device features demand it.",
    points: ["React Native", "iOS and Android", "Offline support", "App Store releases"],
    deliverables: [
      "UX and UI design",
      "Cross-platform mobile app",
      "Back end and admin panel",
      "Push notifications and analytics",
      "App Store and Google Play submission",
    ],
    icon: Smartphone,
  },
  {
    slug: "api-development-integration",
    title: "APIs and Integrations",
    summary: "Connect your CRM, ERP, payment, marketing and third-party platforms.",
    intro:
      "Disconnected tools mean double entry, errors and missing data. We design clean APIs and build reliable integrations so your systems share data automatically and your team works from a single source of truth.",
    points: ["REST and GraphQL APIs", "CRM and ERP integration", "Payment gateways", "Data synchronisation"],
    deliverables: [
      "Integration and data-flow design",
      "Documented APIs",
      "Error handling and retries",
      "Monitoring and alerts",
      "Security and access controls",
    ],
    icon: Plug,
  },
  {
    slug: "ai-automation",
    title: "AI and Automation",
    summary: "Practical AI that removes repetitive work and speeds up decisions.",
    intro:
      "We focus on AI that earns its place: document processing, smart search, assistants grounded in your own data and workflow automation that frees your team from repetitive tasks, with clear measures of quality and cost.",
    points: ["LLM integrations", "Retrieval-augmented generation", "Document processing", "Workflow automation"],
    deliverables: [
      "Use-case discovery and ROI review",
      "Prototype and evaluation",
      "Production integration",
      "Guardrails and human review steps",
      "Usage, quality and cost monitoring",
    ],
    icon: BrainCircuit,
  },
  {
    slug: "software-maintenance-support",
    title: "Maintenance and Support",
    summary: "Keep your software secure, stable and improving after launch.",
    intro:
      "Software needs care after launch. We monitor, patch, fix and improve your applications, whether we built them or not, with agreed response targets and regular reporting.",
    points: ["Bug fixes", "Security updates", "Performance tuning", "New features"],
    deliverables: [
      "Code and infrastructure review",
      "Monitoring and alerting",
      "Dependency and security updates",
      "Agreed response targets",
      "Monthly health report",
    ],
    icon: LifeBuoy,
  },
];

export const AUDIENCES = [
  {
    title: "Startups",
    text: "Validate your idea quickly with a focused MVP, then scale with a team that already knows your product.",
  },
  {
    title: "Growing businesses",
    text: "Replace manual processes and disconnected tools with systems that save time and give you control.",
  },
  {
    title: "Enterprise teams",
    text: "Add specialist capacity for modernisation, integrations and new digital products without long hiring cycles.",
  },
];

export const WHY = [
  {
    icon: Users,
    title: "Senior-led from day one",
    text: "Experienced engineers shape your architecture and plan, not just your sales proposal.",
  },
  {
    icon: Eye,
    title: "Transparent by design",
    text: "Clear scope, honest estimates, weekly demos and full visibility of progress.",
  },
  {
    icon: Target,
    title: "Business-first engineering",
    text: "We start with the problem, the users and the return on investment, then choose the technology.",
  },
  {
    icon: Lock,
    title: "Security and confidentiality",
    text: "NDAs on request, controlled access, and code and data that belong to you.",
  },
];

export const WHY_EXTRA = [
  {
    icon: Layers,
    title: "Maintainable code",
    text: "Typed code, automated tests, code review and documentation, so your software is easy to change later.",
  },
  {
    icon: Rocket,
    title: "Working software early",
    text: "Short cycles and regular demos mean you see progress every week, not just at the end.",
  },
  {
    icon: TrendingUp,
    title: "Built to grow",
    text: "Architecture and hosting choices that handle growth without expensive rewrites.",
  },
  {
    icon: Briefcase,
    title: "Flexible engagement",
    text: "Fixed scope, time and materials, a dedicated team or a support retainer: pick what fits.",
  },
];

export const PROCESS = [
  {
    title: "Discover",
    text: "We learn your goals, users and constraints, and agree on what success looks like.",
    details: ["Free consultation", "Stakeholder and user interviews", "Review of current systems", "Success measures agreed"],
  },
  {
    title: "Plan and design",
    text: "Scope, architecture, timeline and user experience, agreed before development starts.",
    details: ["Written scope and estimate", "Architecture and tech choices", "Wireframes and UI design", "Delivery timeline"],
  },
  {
    title: "Build and test",
    text: "Short development cycles with regular demos, code reviews and testing.",
    details: ["Two-week sprints", "Weekly demos", "Code review on every change", "Automated and manual testing"],
  },
  {
    title: "Launch",
    text: "Deployment, data migration, training and a smooth handover.",
    details: ["Production deployment", "Data migration", "Team training", "Documentation and handover"],
  },
  {
    title: "Support and improve",
    text: "Monitoring, maintenance and new features as your business grows.",
    details: ["Monitoring and alerts", "Security updates", "Bug fixes", "Roadmap of improvements"],
  },
];

export const ENGAGEMENTS = [
  {
    title: "Fixed-Scope Project",
    text: "Clear deliverables, timeline and budget. Ideal for well-defined projects and MVPs.",
  },
  {
    title: "Time and Materials",
    text: "Pay for actual effort with full flexibility. Ideal for evolving products.",
  },
  {
    title: "Dedicated Team",
    text: "Developers who work as an extension of your team, on a monthly basis.",
  },
  {
    title: "Support Retainer",
    text: "Ongoing maintenance, fixes and improvements with agreed response targets.",
  },
];

export const FIRST_WEEKS = [
  "A free consultation to understand your goals.",
  "A written summary of our understanding and recommended approach.",
  "A clear proposal with scope, timeline, team and engagement model.",
  "An NDA, if you need one, before you share sensitive details.",
];

export type Industry = { slug: string; title: string; text: string; solutions: string[]; icon: LucideIcon };

export const INDUSTRIES: Industry[] = [
  {
    slug: "healthcare",
    title: "Healthcare",
    text: "Patient portals, scheduling, practice tools and integrations, built with privacy of patient data in mind.",
    solutions: ["Patient and appointment portals", "Practice management tools", "Billing and claims workflows"],
    icon: HeartPulse,
  },
  {
    slug: "finance",
    title: "Finance and Fintech",
    text: "Dashboards, payment flows and reporting systems where accuracy and security are non-negotiable.",
    solutions: ["Client and investor portals", "Payment integrations", "Reporting and reconciliation"],
    icon: Landmark,
  },
  {
    slug: "retail",
    title: "Retail and E-commerce",
    text: "Storefronts, inventory and order systems that connect sales channels and reduce manual work.",
    solutions: ["Custom storefronts", "Inventory and order management", "Marketplace integrations"],
    icon: ShoppingBag,
  },
  {
    slug: "logistics",
    title: "Logistics and Transport",
    text: "Tracking, dispatch and field apps that give teams and customers real-time visibility.",
    solutions: ["Shipment tracking portals", "Driver and field apps", "Route and dispatch tools"],
    icon: Truck,
  },
  {
    slug: "education",
    title: "Education",
    text: "Learning platforms, enrolment systems and admin tools for schools, academies and training providers.",
    solutions: ["Learning management systems", "Enrolment and fee portals", "Student and parent apps"],
    icon: GraduationCap,
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    text: "Client portals, document workflows and automation for agencies, consultancies and firms.",
    solutions: ["Client portals", "Document automation", "Time, billing and CRM integration"],
    icon: Building2,
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    text: "Listing platforms, tenant portals and property management systems.",
    solutions: ["Listing and search platforms", "Tenant and owner portals", "Maintenance request systems"],
    icon: Home,
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    text: "Production tracking, inventory and ERP integrations that replace spreadsheets on the shop floor.",
    solutions: ["Production tracking", "Inventory and procurement", "ERP integrations"],
    icon: Factory,
  },
];

/** Types of solutions we build. Shown on the portfolio page until client work can be published. */
export const SOLUTIONS = [
  {
    title: "Customer Portals",
    text: "Self-service portals where customers book, pay, track orders and manage their accounts.",
    tags: ["React", "ASP.NET Core", "Payments"],
  },
  {
    title: "Operations Dashboards",
    text: "Real-time dashboards that replace spreadsheets and give managers a live view of the business.",
    tags: ["Next.js", "SQL Server", "Reporting"],
  },
  {
    title: "Booking and Scheduling",
    text: "Appointment, resource and staff scheduling with reminders and calendar sync.",
    tags: ["MERN", "Notifications", "Integrations"],
  },
  {
    title: "Field Service Apps",
    text: "Mobile apps for teams on the move: jobs, checklists, photos and signatures, even offline.",
    tags: ["React Native", "Offline sync", "Azure"],
  },
  {
    title: "System Integrations",
    text: "Connecting CRM, ERP, accounting and e-commerce platforms so data flows automatically.",
    tags: ["APIs", "Webhooks", "Automation"],
  },
  {
    title: "AI Document Processing",
    text: "Extracting, classifying and summarising documents and emails to remove manual data entry.",
    tags: ["LLM APIs", "RAG", "Workflow automation"],
  },
];

export type FaqItem = { q: string; a: string; category: string };

export const FAQS: FaqItem[] = [
  {
    category: "Getting started",
    q: "How do we get started?",
    a: "Book a free consultation or send us your requirements. Within one business day we reply with next steps, and within the first two weeks you receive a written summary and a clear proposal.",
  },
  {
    category: "Getting started",
    q: "Can you sign an NDA before we share details?",
    a: "Yes. We can sign an NDA before you share any sensitive information about your product or business.",
  },
  {
    category: "Getting started",
    q: "Do you work with clients outside your region?",
    a: "Yes. We work remotely with clients worldwide and agree meeting times that suit your time zone.",
  },
  {
    category: "Cost and timeline",
    q: "How much does a project cost?",
    a: "It depends on scope, complexity and the engagement model. After the consultation we provide a written estimate with a clear breakdown, so there are no surprises.",
  },
  {
    category: "Cost and timeline",
    q: "How long does it take to build an MVP?",
    a: "Most focused MVPs take 8 to 12 weeks from kickoff to launch. We agree the timeline in the proposal and show progress in weekly demos.",
  },
  {
    category: "Cost and timeline",
    q: "Which engagement model should I choose?",
    a: "Fixed scope suits well-defined projects, time and materials suits evolving products, a dedicated team suits ongoing development, and a support retainer suits live software. We will recommend one after the consultation.",
  },
  {
    category: "Working together",
    q: "Who owns the code?",
    a: "You do. The code, designs, documentation and data belong to you, and we can work in repositories and cloud accounts you control from day one.",
  },
  {
    category: "Working together",
    q: "How will I know how the project is going?",
    a: "You get weekly demos, access to the task board and a single point of contact. Progress, risks and budget are always visible.",
  },
  {
    category: "Working together",
    q: "Which technologies do you use?",
    a: "Mainly .NET and ASP.NET Core, React and Next.js, Node.js and the MERN stack, React Native for mobile, and SQL Server, PostgreSQL, MySQL or MongoDB, hosted on Azure, AWS or Google Cloud. We choose based on your needs.",
  },
  {
    category: "After launch",
    q: "Do you offer support after launch?",
    a: "Yes. Our maintenance and support retainers cover monitoring, security updates, fixes and new features with agreed response targets.",
  },
  {
    category: "After launch",
    q: "Can you take over software another team built?",
    a: "Yes. We start with a code and infrastructure review, report what we find, and then stabilise and improve the system.",
  },
];

export const MEDICAL_BILLING = {
  services: [
    { title: "Eligibility Verification", text: "Insurance eligibility and benefits checked before the visit to reduce denials." },
    { title: "Charge Entry and Coding Support", text: "Accurate charge capture and claim preparation for clean submissions." },
    { title: "Claim Submission", text: "Timely electronic claim submission with scrubbing to catch errors early." },
    { title: "Payment Posting", text: "Posting of payments and adjustments so your books always match reality." },
    { title: "Denial Management", text: "Root-cause analysis, corrections and appeals to recover lost revenue." },
    { title: "A/R Follow-up", text: "Persistent follow-up on outstanding claims to shorten your payment cycle." },
    { title: "Credentialing Support", text: "Help with payer enrolment and keeping provider credentials up to date." },
    { title: "Reporting", text: "Clear monthly reports on collections, denials and accounts receivable." },
  ],
  who: ["Independent practices", "Specialty clinics", "Group practices", "Healthcare startups"],
};

export const ROLES = [
  {
    title: "Software Engineers",
    text: ".NET, React, Node.js and React Native engineers who care about clean, tested code.",
  },
  {
    title: "Product Designers",
    text: "Designers who turn research and requirements into clear, usable interfaces.",
  },
  {
    title: "QA and DevOps",
    text: "People who keep quality high and releases smooth, from test automation to cloud infrastructure.",
  },
  {
    title: "Medical Billing Specialists",
    text: "Experienced billing and revenue cycle professionals for our healthcare service line.",
  },
];

export const PERKS = [
  "Remote-friendly with flexible hours",
  "Learning and certification support",
  "Small senior teams, real ownership",
  "Modern tools and practices",
  "Work across varied industries",
  "Room to grow with a new company",
];
