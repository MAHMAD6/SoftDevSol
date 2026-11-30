export type Block = { type: "h2" | "p"; text: string } | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO
  readTime: string;
  body: Block[];
};

export const POSTS: Post[] = [
  {
    slug: "how-to-scope-an-mvp",
    title: "How to Scope an MVP That Actually Ships",
    excerpt: "The fastest path to a useful product is deciding what not to build. Here's the framework we use with every founder.",
    category: "Product",
    date: "2026-10-14",
    readTime: "6 min read",
    body: [
      { type: "p", text: "Most MVPs fail not because the team built the wrong thing, but because they built too many things. Every extra feature adds design, engineering, testing and support cost, and pushes real user feedback further away." },
      { type: "h2", text: "Start with one painful problem" },
      { type: "p", text: "Write down the single problem your first users feel most sharply. If you can't describe it in one sentence, the scope will drift. Everything in the first release should directly help solve that problem." },
      { type: "h2", text: "Map the critical path" },
      { type: "p", text: "List the smallest set of steps a user must complete to get value: sign up, do the core action, see the result. Anything off that path is a candidate for later." },
      { type: "ul", items: ["Must have: features on the critical path", "Should have: features that remove major friction", "Could have: everything else, parked in the backlog"] },
      { type: "h2", text: "Fake what you can" },
      { type: "p", text: "Admin panels, complex billing and automated onboarding can often be handled manually at first. Doing things that don't scale lets you learn what's worth automating." },
      { type: "h2", text: "Set a hard deadline" },
      { type: "p", text: "A fixed launch date forces healthy trade-offs. We typically aim for 8–12 weeks from kickoff, with working software demoed every two weeks so priorities can shift based on what we learn." },
    ],
  },
  {
    slug: "choosing-a-tech-stack-in-2026",
    title: "Choosing a Tech Stack in 2026: A Practical Guide",
    excerpt: "Boring technology, hiring pools and long-term maintenance matter more than benchmarks. How we pick tools for client projects.",
    category: "Engineering",
    date: "2026-09-02",
    readTime: "8 min read",
    body: [
      { type: "p", text: "Clients often ask which framework is best. The honest answer is that the best stack is the one your team can build, hire for and maintain for years. Performance differences rarely decide a product's success." },
      { type: "h2", text: "Optimise for the team, not the trend" },
      { type: "p", text: "A widely used stack means more experienced developers, better documentation and fewer surprises. We favour mature, well-supported ecosystems so knowledge transfers easily." },
      { type: "h2", text: "Our usual defaults" },
      { type: "ul", items: ["Web: React or Next.js with TypeScript", "Back end: .NET and ASP.NET Core, or Node.js and Express (MERN)", "Mobile: React Native for shared code with the web team", "Data: SQL Server or PostgreSQL first, MongoDB where documents fit better", "Cloud: Microsoft Azure, AWS or Google Cloud with infrastructure as code"] },
      { type: "h2", text: "When to break the rules" },
      { type: "p", text: "Heavy real-time processing, machine learning workloads or strict platform requirements can justify specialised tools. The key is to make that choice deliberately and document why." },
    ],
  },
  {
    slug: "adding-ai-features-responsibly",
    title: "Adding AI Features Your Users Will Trust",
    excerpt: "AI can make a product feel magical or untrustworthy. Lessons from shipping LLM features into production apps.",
    category: "AI",
    date: "2026-07-21",
    readTime: "7 min read",
    body: [
      { type: "p", text: "Large language models make it easy to prototype impressive features in an afternoon. Turning that prototype into something reliable enough for real users takes more care." },
      { type: "h2", text: "Pick tasks where mistakes are cheap" },
      { type: "p", text: "Summaries, drafts and search suggestions are great starting points because a human reviews the output. Fully automated decisions need much stronger safeguards." },
      { type: "h2", text: "Ground answers in your data" },
      { type: "p", text: "Retrieval-augmented generation lets the model answer from your own documents and cite sources, which reduces made-up answers and builds user confidence." },
      { type: "h2", text: "Measure before and after launch" },
      { type: "ul", items: ["Build an evaluation set of real examples", "Track quality, latency and cost per request", "Give users an easy way to flag bad answers", "Review flagged cases every sprint"] },
      { type: "p", text: "Treated like any other feature, with tests, monitoring and iteration, AI becomes a dependable part of the product rather than a demo." },
    ],
  },
];

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}
