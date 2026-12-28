// All site content lives here — edit this one file to update the site.

export const profile = {
  name: "Sabrina Do",
  role: "Software Engineer at Meta",
  location: "New York City",
  intro:
    "Software engineer at Meta and MIT computer science graduate, based in New York. I build web products and ML systems — and, off the clock, photography and baking tools.",
  email: "sabpdo@gmail.com",
  github: "https://github.com/sabpdo",
  linkedin: "https://www.linkedin.com/in/sabrina-phuonglan-do",
  devpost: "https://devpost.com/sabpdo",
  resumePdf: "https://sabpdo.github.io/Sabrina_Do_Resume.pdf",
};

export type Project = {
  name: string;
  description: string;
  tags: string[];
  live?: string;
  github?: string;
  note?: string;
  motif: "whisk" | "camera" | "sliders" | "ledger" | "leaf" | "book" | "glasses" | "shield" | "invoice" | "frame";
};

export const featured: Project[] = [
  {
    name: "Baking Hub",
    description:
      "A recipe home with a reels-style Watch feed, pantry tracking, cook mode with timers, and grocery lists.",
    tags: ["Next.js", "TypeScript", "Neon"],
    live: "https://baking-inspiration-board.vercel.app",
    github: "https://github.com/sabpdo/baking-inspiration-board",
    motif: "whisk",
  },
  {
    name: "Photography",
    description:
      "A cream editorial portfolio of 125 photographs across 11 chapters, with a private admin for uploads and curation.",
    tags: ["Next.js", "TypeScript", "Neon", "Blob"],
    live: "https://sabrina-photography.vercel.app",
    github: "https://github.com/sabpdo/sabrina-photography",
    motif: "camera",
  },
  {
    name: "Lightroom",
    description:
      "A private browser photo editor — local masks, healing, color grading, presets, and cloud storage.",
    tags: ["Next.js", "TypeScript", "Canvas", "Neon"],
    live: "https://sabrina-lightroom.vercel.app",
    github: "https://github.com/sabpdo/photo-editor",
    motif: "sliders",
  },
  {
    name: "Spending",
    description: "A personal finance dashboard for month-by-month spending, budgets, and subscriptions.",
    tags: ["Next.js", "TypeScript"],
    live: "https://sabrina-spending.vercel.app",
    note: "Private · password-protected",
    motif: "ledger",
  },
];

export const earlier: Project[] = [
  {
    name: "Fitz",
    description: "AI fashion social platform, built at TreeHacks.",
    tags: ["Hackathon", "AI"],
    live: "https://fitzz-ai.vercel.app",
    github: "https://github.com/sabpdo/Treehacks-Fitz",
    motif: "leaf",
  },
  {
    name: "Golden Book",
    description: "A book-sharing web app.",
    tags: ["Vue", "Express", "MongoDB"],
    live: "https://golden-book-sabrina-dos-projects.vercel.app",
    motif: "book",
  },
  {
    name: "Golden Book Official",
    description: "The official Golden Book site.",
    tags: ["Web"],
    live: "https://goldenbookofficial-sabrina-dos-projects.vercel.app",
    motif: "book",
  },
  {
    name: "Glasses Inventory",
    description: "Inventory tracker for glasses.",
    tags: ["Web"],
    live: "https://md-glasses-inventory.vercel.app",
    motif: "glasses",
  },
  {
    name: "PodiGuard",
    description: "An earlier web project.",
    tags: ["Web"],
    live: "https://podiguard.vercel.app",
    motif: "shield",
  },
  {
    name: "WI EECS Invoice",
    description: "Invoice tool built for Women in EECS.",
    tags: ["Web"],
    live: "https://wieecs-invoice.vercel.app",
    motif: "invoice",
  },
  {
    name: "Photography Portfolio (earlier)",
    description: "An earlier version of the photography portfolio.",
    tags: ["Web"],
    live: "https://sabrina-photography-portfolio.vercel.app",
    motif: "frame",
  },
];

export const resume = {
  education: {
    school: "Massachusetts Institute of Technology",
    degree: "B.S. Computer Science and Engineering (6-3)",
    years: "2022 – 2026",
    gpa: "GPA 5.0 / 5.0",
    classes: [
      "Database Systems",
      "Distributed Systems",
      "Data Structures & Algorithms",
      "Machine Learning",
      "Low-Level Programming in C and Assembly",
      "Computer Language Engineering",
      "Digital and Computational Photography",
    ],
    awards: [
      "2nd Place Team — Series Hax",
      "Best Web App with Qoom — HackTable",
      "1st Place — NASA Momentum Engineering Challenge",
      "Google CS Research Mentorship Fellow",
      "MIT Pirate",
    ],
    orgs: [
      "Women in EECS — President",
      "HackMIT — Executive Board",
      "Tau Beta Pi",
      "HKN — Technology Chair, 2025–26",
    ],
  },
  experience: [
    {
      company: "Meta",
      title: "Software Engineer",
      dates: "Aug 2026 – Present",
      location: "New York",
      bullets: [] as string[],
    },
    {
      company: "Harmonie Health",
      title: "Founding Software Engineer",
      dates: "Oct 2025 – Jun 2026",
      location: "",
      bullets: [
        "Architected and launched a full-stack TypeScript + Swift platform personalizing Spotify playback using realtime biometric data from Apple Watch, Oura Ring, and WHOOP.",
        "Owned the product end to end: recommendation engine, iOS app, third-party integrations, subscription platform, and backend infrastructure.",
      ],
    },
    {
      company: "Instagram",
      title: "Software Engineering Intern",
      dates: "May – Aug 2025",
      location: "",
      bullets: [
        "Shipped 3 protections against email compromise and hacked accounts impacting 9M+ users (Python, Hack, SQL), following experimentation and analysis.",
        "Built an LLM-powered bot used across five teams, reducing on-call triage.",
      ],
    },
    {
      company: "Scale AI",
      title: "Technical Advisor, GenAI",
      dates: "",
      location: "",
      bullets: [
        "Guided LLM training by solving Olympiad-level programming and math problems, engineering prompts, and auditing 50+ PRs.",
      ],
    },
    {
      company: "InKeep (YC W23)",
      title: "Software Engineering Intern",
      dates: "Jan – Feb 2025",
      location: "",
      bullets: [
        "Built a RAG search system with over 70% accuracy, including vector database infrastructure for embedding retrieval and intent-aware search.",
      ],
    },
    {
      company: "Meta",
      title: "Software Engineering Intern — Messenger Privacy",
      dates: "May – Aug 2024",
      location: "",
      bullets: [
        "Built an ML algorithm with 91% accuracy automating privacy audits, saving 20 engineer-weeks per year.",
        "Built an API scanning the codebase daily, eliminating manual review of 100K assets.",
        "Delivered end-to-end data/ML pipelines and interfaces; led the project independently with TDD and design docs.",
      ],
    },
    {
      company: "Nasdaq",
      title: "Software Engineering Intern",
      dates: "Jan – Feb 2024",
      location: "",
      bullets: [
        "Built a full-stack application from scratch serving 100+ users (React, Flask, Postgres) with 10+ APIs and a robust database schema.",
        "Built a UI optimizing identification of regulatory requirements by 70%.",
      ],
    },
    {
      company: "NASA",
      title: "Software Engineering Intern",
      dates: "May – Jul 2023",
      location: "",
      bullets: [
        "Automated aerospace data processing with TensorFlow, cutting review time by 80%; analyzed Mars organic samples with Python, NumPy, Pandas, and Matplotlib.",
        "Trained CNNs with TensorFlow, Keras, and scikit-learn, improving performance 11% to 99% accuracy.",
        "Presented at the Lunar and Planetary Science Conference 2024.",
      ],
    },
  ],
  skills: [
    "Python",
    "Java",
    "C++",
    "JavaScript / TypeScript",
    "React",
    "SQL",
    "PostgreSQL",
    "TensorFlow",
    "Swift",
    "Hack",
  ],
};
