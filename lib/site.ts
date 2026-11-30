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
