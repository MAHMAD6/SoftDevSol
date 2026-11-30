import {
  BrainCircuit,
  Cloud,
  Code2,
  PenTool,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export const SITE = {
  name: "SoftDevSol",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://softdevsol.com",
  email: "hello@softdevsol.com",
  description:
    "SoftDevSol is a software development agency that designs, builds and scales web, mobile and cloud products for startups and enterprises.",
};

export const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export const SECONDARY_LINKS = [
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
];

export const LEGAL_LINKS = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

// Placeholder figures: replace with real numbers before launch.
export const STATS = [
  { value: "120", label: "Products\nShipped" },
  { value: "60", label: "Happy\nClients" },
  { value: "10", label: "Years\nBuilding" },
];

export type Service = {
  slug: string;
  title: string;
  summary: string;
  points: string[];
  icon: LucideIcon;
};

export const SERVICES: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    summary:
      "Fast, accessible web apps and platforms built with modern frameworks and solid engineering practice.",
    points: ["Next.js & React apps", "SaaS platforms", "E-commerce", "API design & integration"],
    icon: Code2,
  },
  {
    slug: "mobile-apps",
    title: "Mobile Apps",
    summary:
      "Native-feeling iOS and Android apps from a single codebase, designed for real-world performance.",
    points: ["React Native & Flutter", "Offline-first sync", "App Store launch", "Push & in-app payments"],
    icon: Smartphone,
  },
  {
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    summary:
      "Infrastructure that scales with you: automated pipelines, observability and cost-aware cloud architecture.",
    points: ["AWS, GCP & Azure", "CI/CD pipelines", "Kubernetes & serverless", "Monitoring & alerting"],
    icon: Cloud,
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    summary:
      "Research-led product design that turns complex workflows into interfaces people enjoy using.",
    points: ["User research", "Design systems", "Prototyping", "Usability testing"],
    icon: PenTool,
  },
  {
    slug: "ai-data",
    title: "AI & Data",
    summary:
      "Practical AI features and data pipelines that make your product smarter and your decisions sharper.",
    points: ["LLM integrations", "Data pipelines", "Analytics dashboards", "Automation"],
    icon: BrainCircuit,
  },
  {
    slug: "qa-support",
    title: "QA & Support",
    summary:
      "Automated testing, security reviews and ongoing maintenance so your software keeps running smoothly.",
    points: ["Automated testing", "Security audits", "Performance tuning", "SLA-backed support"],
    icon: ShieldCheck,
  },
];

export const PROCESS = [
  {
    title: "Discover",
    text: "We dig into your goals, users and constraints to define scope, risks and a clear roadmap.",
  },
  {
    title: "Design",
    text: "Wireframes, prototypes and a design system, validated with real users before we write code.",
  },
  {
    title: "Build",
    text: "Two-week sprints, weekly demos and transparent progress, with tests and code review on every change.",
  },
  {
    title: "Launch & Scale",
    text: "Smooth releases, monitoring and continuous improvement as your product and user base grow.",
  },
];

export type Project = {
  slug: string;
  name: string;
  industry: string;
  year: string;
  services: string[];
  summary: string;
  challenge: string;
  solution: string;
  results: { value: string; label: string }[];
  stack: string[];
  gradient: string;
};

// Sample case studies: replace with real client work before launch.
export const PROJECTS: Project[] = [
  {
    slug: "ledgerly",
    name: "Ledgerly",
    industry: "Fintech",
    year: "2025",
    services: ["Web Development", "UI/UX Design", "Cloud & DevOps"],
    summary: "A real-time finance dashboard that gives small businesses a live view of cash flow.",
    challenge:
      "Ledgerly's customers juggled spreadsheets and three banking portals to understand their cash position, and the existing MVP could not keep up with growing data volumes.",
    solution:
      "We rebuilt the platform on Next.js with a streaming data layer, unified bank feeds behind one API, and designed a dashboard that surfaces what matters in seconds.",
    results: [
      { value: "3x", label: "Faster load times" },
      { value: "40%", label: "More weekly active users" },
      { value: "99.9%", label: "Uptime since launch" },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "AWS"],
    gradient: "from-[#5E0ED7] via-[#8B5CF6] to-[#C4B5FD]",
  },
  {
    slug: "meditrack",
    name: "MediTrack",
    industry: "Healthcare",
    year: "2025",
    services: ["Mobile Apps", "UI/UX Design", "QA & Support"],
    summary: "A patient companion app that keeps treatment plans, reminders and care teams in sync.",
    challenge:
      "Patients were missing appointments and medication, and clinics had no simple way to stay in touch between visits.",
    solution:
      "We designed and shipped a cross-platform app with offline-first reminders, secure messaging and a clinic portal, built to strict privacy requirements.",
    results: [
      { value: "28%", label: "Fewer missed appointments" },
      { value: "4.8", label: "App Store rating" },
      { value: "50k+", label: "Monthly active patients" },
    ],
    stack: ["React Native", "Node.js", "GraphQL", "GCP"],
    gradient: "from-[#0EA5E9] via-[#6366F1] to-[#5E0ED7]",
  },
  {
    slug: "cargoline",
    name: "Cargoline",
    industry: "Logistics",
    year: "2024",
    services: ["Web Development", "Cloud & DevOps", "AI & Data"],
    summary: "A fleet and shipment platform with route optimisation and live tracking.",
    challenge:
      "Dispatchers planned routes by hand, and customers had no visibility into where their shipments were.",
    solution:
      "We built a dispatch console with automated route optimisation, a customer tracking portal and an event-driven backend that handles thousands of updates per second.",
    results: [
      { value: "18%", label: "Lower fuel costs" },
      { value: "2x", label: "Shipments per dispatcher" },
      { value: "<1s", label: "Tracking latency" },
    ],
    stack: ["React", "Go", "Kafka", "Kubernetes"],
    gradient: "from-[#F97316] via-[#EC4899] to-[#5E0ED7]",
  },
  {
    slug: "studio-os",
    name: "Studio OS",
    industry: "SaaS",
    year: "2024",
    services: ["UI/UX Design", "Web Development", "AI & Data"],
    summary: "An all-in-one workspace for creative studios, with AI-assisted project planning.",
    challenge:
      "Creative teams were spread across a dozen tools for briefs, timelines, invoices and feedback.",
    solution:
      "We designed a unified workspace and design system, then shipped AI features that draft project plans and summarise client feedback.",
    results: [
      { value: "12k", label: "Teams onboarded" },
      { value: "35%", label: "Less time on admin" },
      { value: "6 wks", label: "From kickoff to beta" },
    ],
    stack: ["Next.js", "Python", "OpenAI API", "Supabase"],
    gradient: "from-[#10B981] via-[#14B8A6] to-[#5E0ED7]",
  },
];

export const SERVICE_DETAILS: Record<string, { intro: string; deliverables: string[] }> = {
  "web-development": {
    intro:
      "We build web applications that load fast, rank well and stay maintainable as your team and traffic grow. From marketing sites to complex SaaS platforms, every build gets typed code, automated tests and a deployment pipeline from day one.",
    deliverables: ["Technical architecture", "Responsive front end", "Secure APIs & integrations", "CI/CD & hosting setup", "Documentation & handover"],
  },
  "mobile-apps": {
    intro:
      "We ship iOS and Android apps from a shared codebase without compromising on feel. Offline support, smooth animations and careful release management are part of every engagement.",
    deliverables: ["Cross-platform app", "Backend & admin panel", "Analytics & crash reporting", "App Store & Play Store release", "Post-launch iteration"],
  },
  "cloud-devops": {
    intro:
      "We design cloud infrastructure that is secure, observable and cost-aware. Whether you are migrating a legacy system or scaling a fast-growing product, we automate the path from commit to production.",
    deliverables: ["Infrastructure as code", "CI/CD pipelines", "Containerisation", "Monitoring & alerting", "Cost optimisation review"],
  },
  "ui-ux-design": {
    intro:
      "Good software starts with understanding people. We run research, map journeys and prototype quickly, then turn validated ideas into a design system your engineers can build with confidence.",
    deliverables: ["User research & personas", "Wireframes & flows", "High-fidelity UI", "Interactive prototypes", "Design system & tokens"],
  },
  "ai-data": {
    intro:
      "We add AI where it creates real value: summarising, searching, recommending and automating. Behind it we build reliable data pipelines and dashboards so every decision is backed by numbers.",
    deliverables: ["AI feature discovery", "LLM & RAG integrations", "Data pipelines & warehousing", "Dashboards & reporting", "Evaluation & guardrails"],
  },
  "qa-support": {
    intro:
      "Launch is the beginning. We keep your software healthy with automated test suites, security reviews, performance tuning and responsive support backed by clear SLAs.",
    deliverables: ["Test automation", "Security & dependency audits", "Performance profiling", "Incident response", "Monthly health reports"],
  },
};

// Placeholder testimonials: replace with real, approved client quotes before launch.
export const TESTIMONIALS = [
  {
    quote:
      "SoftDevSol felt like part of our team from week one. They shipped faster than we expected and the code quality has held up as we've grown.",
    role: "CTO",
    company: "Fintech startup",
  },
  {
    quote:
      "Clear communication, honest estimates and a product our users genuinely love. We've already started our second project together.",
    role: "Head of Product",
    company: "Healthcare provider",
  },
  {
    quote:
      "They untangled a legacy platform we'd been afraid to touch and gave us a cloud setup our own engineers now enjoy working with.",
    role: "VP Engineering",
    company: "Logistics company",
  },
];

export const FAQS = [
  {
    q: "How much does a project cost?",
    a: "It depends on scope. Most MVPs start in the mid five figures, while larger platforms are planned in phases. After a short discovery call we send a detailed estimate with no obligation.",
  },
  {
    q: "How long does it take to build an MVP?",
    a: "Typically 8–12 weeks from kickoff to launch, including design. We work in two-week sprints so you see working software early and often.",
  },
  {
    q: "Who owns the code?",
    a: "You do. All code, designs and documentation are transferred to you, and we work in repositories you control from day one.",
  },
  {
    q: "Can you work with our existing team?",
    a: "Yes. We regularly embed alongside in-house engineers, follow your processes and tools, and help level up the team along the way.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. We offer flexible maintenance and support plans covering monitoring, updates, bug fixes and continued feature development.",
  },
];

export const JOBS = [
  {
    slug: "senior-full-stack-engineer",
    title: "Senior Full-Stack Engineer",
    type: "Full-time",
    location: "Remote",
    summary: "Lead the build of web platforms with Next.js, TypeScript and Node.js across client projects.",
  },
  {
    slug: "mobile-engineer",
    title: "Mobile Engineer (React Native)",
    type: "Full-time",
    location: "Remote",
    summary: "Ship polished iOS and Android apps and own the release process end to end.",
  },
  {
    slug: "product-designer",
    title: "Product Designer",
    type: "Full-time",
    location: "Hybrid",
    summary: "Turn research into intuitive interfaces and maintain design systems for client products.",
  },
  {
    slug: "devops-engineer",
    title: "DevOps Engineer",
    type: "Contract",
    location: "Remote",
    summary: "Design cloud infrastructure, CI/CD pipelines and observability for scaling products.",
  },
];

export const PERKS = [
  "Remote-first with flexible hours",
  "Annual learning budget",
  "Latest hardware of your choice",
  "Paid time off and public holidays",
  "Small senior teams, real ownership",
  "Work across varied industries",
];

export const HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_222138_3e3205be-3364-417b-a64a-bfe087acbec4.mp4";
