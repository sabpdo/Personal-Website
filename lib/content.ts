// All site content lives here — edit this one file to update the site.

export const profile = {
  name: "Sabrina Do",
  role: "Software Engineer at Instagram (Meta)",
  location: "New York City",
  intro:
    "I'm a software engineer at Instagram (Meta) in New York. I grew up in SoCal and studied computer science at MIT.",
  email: "sabpdo@gmail.com",
  github: "https://github.com/sabpdo",
  linkedin: "https://www.linkedin.com/in/sabrina-phuonglan-do",
  devpost: "https://devpost.com/sabpdo",
  resumePdf: "/Sabrina_Do_Resume.pdf",
};

export type Project = {
  slug: string;
  name: string;
  description: string;
  longDescription?: string;
  badge?: string;
  tags: string[];
  live?: string;
  github?: string;
  links?: { label: string; href: string }[];
  why?: string;
  hardest?: string;
  next?: string;
  note?: string;
  shots?: { src: string; alt: string }[];
  gif?: string;
  presentation?: { title: string; embed: string; href: string };
  videos?: { title: string; embed: string }[];
  motif: "whisk" | "camera" | "sliders" | "leaf" | "book" | "glasses" | "shield" | "invoice" | "frame" | "code";
};

export const featured: Project[] = [
  {
    slug: "baking-hub",
    gif: "/projects/scroll-baking.svg",
    name: "Baking Hub",
    description:
      "Turns recipes from Reels and the web into clear steps you can bake from.",
    longDescription:
      "Ever find a great recipe on Reels, then have to keep pausing the video to follow it? I built Baking Hub to fix that. It turns recipes from Instagram and the web into clear ingredients and steps, all in one place. You can save favorites, make a cookbook, and bake step by step with built-in timers.",
    tags: ["Next.js", "TypeScript", "Neon"],
    live: "https://baking-inspiration-board.vercel.app",
    github: "https://github.com/sabpdo/baking-inspiration-board",
    shots: [
      { src: "/projects/baking-1.svg", alt: "Baking Hub recipe grid" },
      { src: "/projects/baking-2.svg", alt: "Baking Hub recipe with grocery list and reviews" },
    ],
    motif: "whisk",
    why: "I save recipes from Instagram and the web. They were scattered across saved posts, screenshots, and tabs. I wanted one place I could actually cook from. It also checks each recipe against my pantry, so I can see what I can make now and what I still need to buy.",
    hardest: "Imported recipes are messy. Ingredients come out of order. Steps say ‘the sugar’ when a recipe has three sugars. I match each step to the right part of the recipe. Mochi sugar, dough sugar, and dusting cornstarch stay separate.",
  },
  {
    slug: "photography",
    gif: "/projects/scroll-photography.svg",
    name: "Photography Portfolio",
    description:
      "My travel, landscape and portrait photos, on a site I built to replace my Wix template.",
    tags: ["Next.js", "TypeScript", "Neon", "Blob"],
    live: "https://sabrina-photography.vercel.app",
    github: "https://github.com/sabpdo/sabrina-photography",
    motif: "camera",
    why: "My photos were on Wix. The site felt like a template. I wanted chapters that open full screen. I also wanted an admin I control.",
    hardest: "Speed was the hard part. My first version asked the database for every photo. It also sent large images to phones. I added server rendering, a short cache, and responsive image sizes. Edits still show up live.",
    next: "Add titles and locations to more photos, then keep shooting.",
  },
  {
    slug: "darkroom",
    gif: "/projects/scroll-darkroom.svg",
    name: "Darkroom",
    description:
      "A photo editor that runs in your browser. I use it to sort, edit and publish photos straight to my photography site.",
    tags: ["Next.js", "TypeScript", "Canvas", "Neon"],
    live: "https://sabrina-lightroom.vercel.app",
    github: "https://github.com/sabpdo/photo-editor",
    shots: [
      { src: "/projects/lightroom-1.svg", alt: "Darkroom photo editor with Weathering the Storm, a Hawaii photograph by Sabrina Do" },
    ],
    motif: "sliders",
    why: "I wanted to cull and edit in my browser. I also wanted to publish straight to my photography site. I did not want a desktop app in between.",
    hardest: "Making edits predictable. Each slider change is one undo step. A virtual copy cannot undo past its copied settings. Every view uses the same render function. The grid, filmstrip, print, and export all match.",
    next: "I want real segmentation masks in the browser. After that, I want RAW support. I would start with Canon CR2.",
  },
];

export const earlier: Project[] = [
  {
    slug: "fitz",
    gif: "/projects/scroll-fitz.svg",
    name: "Fitz",
    description: "Post your outfit, get AI style ideas from your own closet, and see what your friends are wearing.",
    badge: "TreeHacks",
    tags: ["React", "TypeScript", "Vite", "Supabase", "OpenAI"],
    live: "https://fitzz-ai.vercel.app",
    github: "https://github.com/sabpdo/Treehacks-Fitz",
    shots: [{ src: "/projects/fitz-1.svg", alt: "Fitz home page" }],
    motif: "leaf",
    why: "I built Fitz at TreeHacks. It is an AI fashion social platform. I wanted outfit feedback to feel social. I did not want it to feel like a form.",
    hardest: "Time was the hard part. I had to finish the main loop before judging. People post an outfit, get AI feedback, and see friends. I cut anything that did not help that loop.",
  },
  {
    slug: "golden-book",
    gif: "/projects/scroll-golden.svg",
    name: "Golden Book",
    description:
      "Most social apps assume you grew up with them. Golden Book is made for older adults, with messaging, a community board, and privacy settings that are easy to understand.",
    tags: ["Vue.js", "Express", "MongoDB"],
    live: "https://golden-book-sabrina-dos-projects.vercel.app",
    github: "https://github.com/sabpdo/GoldenBook",
    links: [
      { label: "Official site", href: "https://goldenbookofficial-sabrina-dos-projects.vercel.app" },
    ],
    shots: [
      { src: "https://github.com/user-attachments/assets/f40c381b-b190-4850-b627-549ab7527bbf", alt: "Golden Book messaging" },
      { src: "https://github.com/user-attachments/assets/1192e2b4-5f53-450f-8c8f-1639c8b8a70f", alt: "Golden Book community board" },
      { src: "/projects/golden-1.svg", alt: "Golden Book welcome screen" },
      { src: "/projects/goldenofficial-1.svg", alt: "Golden Book official site" },
    ],
    motif: "book",
    why: "Most social media assumes young users who are comfortable with tech. I designed Golden Book for older adults. Community comes first. The privacy controls are meant to be easy to understand.",
    hardest: "I had to make permissions easy to reason about. An older user should be able to tell who can see what. I did not want that to become a settings maze.",
    next: "I want to test it with older adults. That is the only way to know if the privacy model is clear.",
  },
  {
    slug: "glasses-inventory",
    gif: "/projects/scroll-glasses.svg",
    name: "Glasses Inventory",
    description: "Staff scan glasses to keep track of what's in stock.",
    badge: "Built for Pacific Eye Care",
    tags: ["Next.js", "TypeScript", "Prisma", "Neon", "Tailwind CSS"],
    live: "https://md-glasses-inventory.vercel.app",
    github: "https://github.com/sabpdo/GlassesInventory",
    shots: [{ src: "/projects/glasses-1.svg", alt: "Glasses Inventory stock list with sample frames" }],
    motif: "glasses",
  },
  {
    slug: "podiguard",
    gif: "/projects/scroll-podiguard.svg",
    name: "PodiGuard",
    description: "Helps people with diabetic foot ulcers track healing from home. It guides them to take a clear photo, in English or Arabic, and shows their progress over time.",
    badge: "Khalifa–MIT · IAP Abu Dhabi",
    tags: ["Next.js", "TypeScript", "Supabase", "TensorFlow.js", "Tailwind CSS"],
    live: "https://podiguard.vercel.app",
    github: "https://github.com/sabpdo/Podiguard",
    links: [
      { label: "Khalifa–MIT Healthcare Innovation", href: "https://www.ku.ac.ae/khalifa-university-and-mit-host-joint-healthcare-innovation-program-with-32-uae-and-us-students" },
    ],
    shots: [
      { src: "/projects/podiguard-1.svg", alt: "PodiGuard home screen with sample data" },
      { src: "/projects/podiguard-2.svg", alt: "PodiGuard progress chart with sample data" },
    ],
    presentation: {
      title: "PodiGuard Demo Presentation",
      embed: "https://docs.google.com/presentation/d/1pRRO5czqYNnn3SQlb4WPfBWsfF_fimONkC6FBTZNoKY/embed?start=false&loop=false&delayms=3000",
      href: "https://docs.google.com/presentation/d/1pRRO5czqYNnn3SQlb4WPfBWsfF_fimONkC6FBTZNoKY/edit?usp=sharing",
    },
    videos: [
      { title: "Photo upload", embed: "https://drive.google.com/file/d/1796NnQ4aMrGSeFMF9JwdRm5eucNrQ7iI/preview" },
      { title: "Progress tracking", embed: "https://drive.google.com/file/d/1ey34iRzNVJtrEYarqXDGzXOOFW7vMnA1/preview" },
      { title: "Education", embed: "https://drive.google.com/file/d/1W5ShkdS0sDfJpbSMV-AgPzB2mc9IWjih/preview" },
    ],
    motif: "shield",
    why: "I built PodiGuard in Abu Dhabi during the two week Khalifa University and MIT Healthcare Innovation Program over IAP. Diabetic foot ulcers need steady photo records. At home, patients do not have a clinician framing each shot.",
    hardest: "I had to help a patient take a usable wound photo. Position, distance, and light all matter. I used real time detection in the browser. It works in English and Arabic. The photos become a progress timeline a clinician can review.",
    next: "A clinician should review the wound analysis before any real patient uses it.",
  },
  {
    slug: "wi-eecs-invoice",
    gif: "/projects/scroll-wieecs.svg",
    name: "WiEECS Invoice",
    description: "Creates sponsor invoices. Pick a tier and it fills in the price and benefits.",
    badge: "MIT Women in EECS",
    tags: ["HTML", "CSS", "JavaScript"],
    live: "https://wieecs-invoice.vercel.app",
    github: "https://github.com/sabpdo/wieecs-invoice",
    shots: [{ src: "/projects/wieecs-1.svg", alt: "WiEECS invoice tool" }],
    motif: "invoice",
  },
  {
    slug: "leftover-love",
    name: "Leftover Love",
    description: "A food-sharing app that helps people give extra food to each other instead of throwing it out.",
    badge: "Software Design 6.1040",
    tags: ["Vue.js", "Express", "MongoDB"],
    motif: "leaf",
  },
  {
    slug: "eco-calc",
    name: "Eco-Calc",
    description: "Estimates your carbon footprint and water use.",
    badge: "HackTable · Best Web App with Qoom",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/sabpdo/Eco-Calc",
    links: [{ label: "Devpost", href: "https://devpost.com/software/eco-calc" }],
    videos: [
      { title: "Demo", embed: "https://www.youtube.com/embed/bdru0v1pXVs" },
    ],
    shots: [{ src: "https://opengraph.githubassets.com/1/sabpdo/Eco-Calc", alt: "Eco-Calc on GitHub" }],
    motif: "leaf",
  },
  {
    slug: "decaf-compiler",
    name: "Decaf Compiler",
    description: "A compiler I built in TypeScript for MIT's compilers class. It translates programs written in Decaf, a small teaching language.",
    tags: ["TypeScript", "Compiler Design"],
    motif: "code",
  },
  {
    slug: "triangle-completion",
    name: "Triangle Completion",
    description: "A VR task for studying how people find their way back to where they started. Built in Unity.",
    badge: "Spatial navigation research",
    tags: ["Unity", "C#", "VR"],
    github: "https://github.com/sabpdo/Unity-Triangle_Completion",
    shots: [{ src: "https://opengraph.githubassets.com/1/sabpdo/Unity-Triangle_Completion", alt: "Triangle Completion on GitHub" }],
    motif: "frame",
  },
  {
    slug: "schill",
    name: "Schill: The Sound of High School",
    description: "A study site with lo-fi school sounds, a Pomodoro timer and sticky notes.",
    badge: "HACKVH · Honorable mention",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/sabpdo/Schill-The-Sound-of-High-School",
    links: [{ label: "Devpost", href: "https://devpost.com/software/schill-the-sound-of-high-school" }],
    shots: [{ src: "https://opengraph.githubassets.com/1/sabpdo/Schill-The-Sound-of-High-School", alt: "Schill on GitHub" }],
    motif: "book",
  },
  {
    slug: "plume",
    name: "Plume",
    description: "HackMIT's platform for project submission, exposition scheduling, judging, and rank aggregation. I built the control page.",
    badge: "HackMIT",
    tags: ["React", "Flask", "TypeScript"],
    github: "https://github.com/techx/plume",
    links: [{ label: "My PR: Control Page", href: "https://github.com/techx/plume/pull/38" }],
    motif: "frame",
  },
  {
    slug: "qstack",
    name: "QStack",
    description: "HackMIT's mentor and help queue. I worked on the admin and tickets pages, auth, sounds, mentor notes, and response-time stats across eight merged PRs.",
    badge: "HackMIT",
    tags: ["React", "Flask", "TypeScript"],
    github: "https://github.com/techx/qstack",
    links: [{ label: "My PRs", href: "https://github.com/techx/qstack/pulls?q=is%3Apr+author%3Asabpdo" }],
    motif: "frame",
  },
  {
    slug: "pigeon",
    name: "Pigeon",
    description: "HackMIT's RAG email assistant, plus a Chrome extension that drafts replies in Gmail and Outlook. I added unread-email handling, Outlook support, and UI work.",
    badge: "HackMIT",
    tags: ["React", "Flask", "RAG", "Chrome Extension"],
    github: "https://github.com/techx/pigeon",
    links: [
      { label: "Extension repo", href: "https://github.com/techx/pigeon-extension" },
      { label: "My PRs", href: "https://github.com/search?q=author%3Asabpdo+org%3Atechx+pigeon&type=pullrequests" },
    ],
    motif: "frame",
  },
  {
    slug: "feather",
    name: "Feather",
    description: "Registration, application, check-in, and team formation for HackMIT and Blueprint. I fixed the admin users view.",
    badge: "HackMIT",
    tags: ["React", "Flask", "PostgreSQL"],
    github: "https://github.com/techx/feather",
    links: [{ label: "My PR", href: "https://github.com/techx/feather/pull/135" }],
    motif: "frame",
  },
  {
    slug: "hackmit-dayof",
    name: "HackMIT DayOf",
    description: "The day-of guide hackers use for schedule, prizes, speakers, and maps. I built the FAQ section for HackMIT 2024 and the schedule for Blueprint 2025.",
    badge: "HackMIT",
    tags: ["React", "Vite"],
    github: "https://github.com/techx/hackmit-2024-dayof",
    links: [
      { label: "HackMIT 2024 PR", href: "https://github.com/techx/hackmit-2024-dayof/pull/9" },
      { label: "Blueprint 2025 PR", href: "https://github.com/techx/blueprint-dayof-2025/pull/1" },
    ],
    motif: "frame",
  },
  {
    slug: "blueprint-splash",
    name: "Blueprint Website",
    description: "MIT Blueprint's site. I built the About page and fixed and extended the navigation bar.",
    badge: "HackMIT",
    tags: ["React"],
    github: "https://github.com/techx/blueprint-2024-splash",
    links: [{ label: "My PRs", href: "https://github.com/techx/blueprint-2024-splash/pulls?q=is%3Apr+author%3Asabpdo" }],
    motif: "frame",
  },
  {
    slug: "women-in-eecs-website",
    name: "Women in EECS Website",
    description: "MIT Women in EECS's primary website. I updated the events.",
    badge: "MIT Women in EECS",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/womenineecs/womenineecs.github.io",
    links: [{ label: "My PR", href: "https://github.com/womenineecs/womenineecs.github.io/pull/5" }],
    motif: "book",
  },
  {
    slug: "palimpzest",
    name: "Palimpzest",
    description: "A system for AI-powered analytics with declarative query processing. I worked on the UI and stratified sampling.",
    badge: "MIT Database Group",
    tags: ["Python", "Databases", "LLMs"],
    github: "https://github.com/mitdbg/palimpzest",
    links: [{ label: "My PR", href: "https://github.com/mitdbg/palimpzest/pull/302" }],
    motif: "frame",
  },
  {
    slug: "godb",
    name: "GoDB",
    description: "A database system built in Go for MIT's 6.5830 database systems labs.",
    badge: "MIT 6.5830",
    tags: ["Go", "Databases"],
    motif: "frame",
  },
  {
    slug: "3d-portfolio",
    gif: "/projects/scroll-room3d.svg",
    name: "3D Portfolio",
    description: "A 3D bedroom you can click around to learn about me.",
    badge: "First portfolio",
    tags: ["Three.js", "WebGL", "JavaScript"],
    live: "https://sabpdo.github.io",
    github: "https://github.com/sabpdo/sabpdo.github.io",
    shots: [{ src: "/projects/room3d-1.svg", alt: "3D room portfolio" }],
    motif: "frame",
  },
];


export const allProjects: Project[] = [...featured, ...earlier];
export const homeProjects: Project[] = [featured[0], featured[2], featured[1], earlier[0]];
export function projectBySlug(slug: string): Project | undefined {
  if (slug === "golden-book-official") slug = "golden-book";
  return allProjects.find((p) => p.slug === slug);
}


// Photos page strip photographs from sabrina-photography.vercel.app (Wix CDN, sized to 1200px; GitHub snapshot push cannot carry binary files)
export type StripPhoto = { src: string; caption: string; location: string; section: string; href: string; w: number; h: number; blur: string };
export const stripPhotos: StripPhoto[] = [
  { src: "https://static.wixstatic.com/media/5add34_83399790f6c84879a36eddf142c579d6~mv2.jpg/v1/fit/w_1200,h_1200,q_88,enc_avif,quality_auto/5add34_83399790f6c84879a36eddf142c579d6~mv2.jpg", caption: "Weathering the Storm", location: "Hawaii", section: "Coastlines", href: "https://sabrina-photography.vercel.app/#/chapter/coastlines/photo/wix-hawaii-1", w: 1200, h: 778, blur: "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADwAQCdASoQAAoAA4BaJQBOgBws9ZriUAAA8pGVI425Q29JGXqqmlFI20uGWf7wY/LJ80p18JQcA0AAAAA=" },
  { src: "https://static.wixstatic.com/media/5add34_31aff16ef5bb4451bff208d9fb9f2daa~mv2.jpeg/v1/fit/w_1200,h_1200,q_88,enc_avif,quality_auto/5add34_31aff16ef5bb4451bff208d9fb9f2daa~mv2.jpeg", caption: "Mystical Mountain", location: "Machu Picchu", section: "Mountains & Altitude", href: "https://sabrina-photography.vercel.app/#/chapter/mountains-altitude/photo/wix-machu-picchu-1", w: 1200, h: 900, blur: "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAAAwAgCdASoQAAwAA4BaJbACdH8AGZB4/SjF4AD88bQvWp0XFfSY0KhiZPW8blQQravyI9sccH3oEROeq2ZI86nOgbVbVs5/0GD1NL6VxivZ2fKAAAA=" },
  { src: "https://static.wixstatic.com/media/5add34_c11a81da8a244f44b5e6c01a4ab0ca5f~mv2.jpg/v1/fit/w_1200,h_1200,q_88,enc_avif,quality_auto/5add34_c11a81da8a244f44b5e6c01a4ab0ca5f~mv2.jpg", caption: "Stagger", location: "Italy", section: "Cities", href: "https://sabrina-photography.vercel.app/#/chapter/cities/photo/wix-italy-19", w: 1200, h: 800, blur: "data:image/webp;base64,UklGRnoAAABXRUJQVlA4IG4AAADwAQCdASoQAAsAA4BaJYgCdAYrw+SgMyAA/oVrl8Uc3STHilckoVkAZ4uL/CRKtcVpJ9jydejNpBuiRjNq32SmNeLE2L7U3PV2IbxOlczPs+r6tDaFsbl0V1W8OCOFjRgWddsQ+n+F2gr3ZQ8AAA==" },
  { src: "https://static.wixstatic.com/media/5add34_28d8eaa746e0493092418019e49cea13~mv2.jpg/v1/fit/w_1200,h_1200,q_88,enc_avif,quality_auto/5add34_28d8eaa746e0493092418019e49cea13~mv2.jpg", caption: "Distance", location: "SoCal", section: "Golden Hour", href: "https://sabrina-photography.vercel.app/#/chapter/golden-hour/photo/wix-socal-2", w: 1200, h: 784, blur: "data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAAAQAgCdASoQAAoAA4BaJQBOmT+AwFtY5pyAAP7f9qCpNCcMeflwsGrMyiXaVVYKWmOY94q59m+MSr7mw5YdMnspjsRWL5ZBgR3jqMNDyAAAAA==" },
  { src: "https://static.wixstatic.com/media/5add34_41ecfbde4fb64104800cacf5774450a5~mv2.jpg/v1/fit/w_1200,h_1200,q_88,enc_avif,quality_auto/5add34_41ecfbde4fb64104800cacf5774450a5~mv2.jpg", caption: "Fatherly Love", location: "SoCal", section: "People & Moments", href: "https://sabrina-photography.vercel.app/#/chapter/people-moments/photo/wix-socal-6", w: 800, h: 1200, blur: "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAgCdASoLABAAA4BaJYgCdH8AGBRrQS0AAP37BQApdZCUcxxsBCuK8ktvOwJBmwKUjel7n0enCVmQHf4YcNsJ4vknxyr43Gfw2hoAAAA=" },
  { src: "https://static.wixstatic.com/media/5add34_a048f939719a4375b5cf48bf182dfd9c~mv2.jpg/v1/fit/w_1200,h_1200,q_88,enc_avif,quality_auto/5add34_a048f939719a4375b5cf48bf182dfd9c~mv2.jpg", caption: "Flight", location: "Belize", section: "Details", href: "https://sabrina-photography.vercel.app/#/chapter/details/photo/wix-belize-1", w: 1200, h: 837, blur: "data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAABQAgCdASoQAAsAA4BaJQBOgMVkxgdYXtCwLQAA/sBQiViL/5I1uhHIlmgh+XXtxTnAjcvVZ/ugmR1v8+YecJfau+l60BmM6I6iyfAtIYfwiustSkkcmrs0TYhgz6nhh/oD2sDWOXKiyQAA" },
  { src: "https://static.wixstatic.com/media/5add34_21400d74d9e54a3f952b140f1347ad91~mv2.jpg/v1/fit/w_1200,h_1200,q_88,enc_avif,quality_auto/5add34_21400d74d9e54a3f952b140f1347ad91~mv2.jpg", caption: "The Arc", location: "SoCal", section: "Coastlines", href: "https://sabrina-photography.vercel.app/#/chapter/coastlines/photo/wix-socal-1", w: 788, h: 1200, blur: "data:image/webp;base64,UklGRl4AAABXRUJQVlA4IFIAAADQAQCdASoLABAAA4BaJYwCdAEOOTEEAAD+6qiV+eVk5IizBb90kTjB63o3NWqbyChNj13W9/OQduJE+f2WyZz5K0FKouwtRMvHoCZv0oA6MmAA" },
  { src: "https://static.wixstatic.com/media/5add34_70a92683ffb4492e8e5d566fa664e54a~mv2.jpeg/v1/fit/w_1200,h_1200,q_88,enc_avif,quality_auto/5add34_70a92683ffb4492e8e5d566fa664e54a~mv2.jpeg", caption: "Light of the Gods", location: "Machu Picchu", section: "Mountains & Altitude", href: "https://sabrina-photography.vercel.app/#/chapter/mountains-altitude/photo/wix-machu-picchu-5", w: 900, h: 1200, blur: "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAAAQAgCdASoMABAAA4BaJagCdAEOvFNA/VoAAP70zCqbJAN41fUdW8uRt/V/ycQnGNR4ZXcV3CEXf/vCfxdx276WrkOMxEMH+AbPXR9XIAA=" },
  { src: "https://static.wixstatic.com/media/5add34_7d227e04268e4a4284a17ec154c0cf11~mv2.jpeg/v1/fit/w_1200,h_1200,q_88,enc_avif,quality_auto/5add34_7d227e04268e4a4284a17ec154c0cf11~mv2.jpeg", caption: "Wonder", location: "France", section: "Cities", href: "https://sabrina-photography.vercel.app/#/chapter/cities/photo/wix-france-5", w: 1200, h: 900, blur: "data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAADwAQCdASoQAAwAA4BaJaQAAjdxFz6ZaugA/vIOdjh4yeH2E00FLkKwqi4mKiupWBpsqm9NqYKrMl+SRfQR+O9gTEmtgDK9jl38NKmsSjpSNquoAAA=" },
  { src: "https://static.wixstatic.com/media/5add34_065f7aedc8134ae4961366a8c6bf1f76~mv2.jpg/v1/fit/w_1200,h_1200,q_88,enc_avif,quality_auto/5add34_065f7aedc8134ae4961366a8c6bf1f76~mv2.jpg", caption: "Sunset Dream", location: "SoCal", section: "Golden Hour", href: "https://sabrina-photography.vercel.app/#/chapter/golden-hour/photo/wix-socal-4", w: 1050, h: 1200, blur: "data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAAAQAgCdASoOABAAA4BaJYwCdAD8FFVRUSkAAP2dSc0aHOTOrN0miwfBW4arZT8NE8qDSiTG1XcAib+CqSXEK92gW3R3BACuTOwHAwvJ9GeRr3lks5pFn95r7hiFHgAA" },
  { src: "https://static.wixstatic.com/media/5add34_aa48c01f62704d6c8537a76dd86ab470~mv2.jpg/v1/fit/w_1200,h_1200,q_88,enc_avif,quality_auto/5add34_aa48c01f62704d6c8537a76dd86ab470~mv2.jpg", caption: "Resplendent", location: "Peru", section: "People & Moments", href: "https://sabrina-photography.vercel.app/#/chapter/people-moments/photo/wix-peru-5", w: 800, h: 1200, blur: "data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAQCdASoLABAAA4BaJbAC7ACmtsYwMAD+dYDIY4w7bvnrGE/Q2gvbSI39SIzSZCdFpXlAWe0GwQwGdjgQHGQP8eQwR+2rAAA=" },
  { src: "https://static.wixstatic.com/media/5add34_48ddc162140a44d6acfa252fad4a8212~mv2.jpg/v1/fit/w_1200,h_1200,q_88,enc_avif,quality_auto/5add34_48ddc162140a44d6acfa252fad4a8212~mv2.jpg", caption: "Ruby", location: "Hawaii", section: "Details", href: "https://sabrina-photography.vercel.app/#/chapter/details/photo/wix-hawaii-4", w: 1063, h: 1200, blur: "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAAAwAgCdASoOABAAA4BaJbACdAECyFCvAfPeAAD+wNgj1sLrTEXNPpd8SCSkeQUVrjcTPdsuFGRqHe0tsyZSlEHP9u6KlCUvwY8YX0mm/zbMNiqW8PZMzBL0AAA=" },
  { src: "https://static.wixstatic.com/media/5add34_4962c8519aa6463d8942ae96e3fcff6d~mv2.jpg/v1/fit/w_1200,h_1200,q_88,enc_avif,quality_auto/5add34_4962c8519aa6463d8942ae96e3fcff6d~mv2.jpg", caption: "Impossibility", location: "Italy", section: "Coastlines", href: "https://sabrina-photography.vercel.app/#/chapter/coastlines/photo/wix-italy-22", w: 1200, h: 677, blur: "data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAAAwAgCdASoQAAkAA4BaJZACdAEesQ1x8o14AAD+wgg5ZRmZCp0S2jS2v/6UEyUEDlyNQziWsQNaONtcB5V/OEhNBwHw6J7lX/8AAA==" },
  { src: "https://static.wixstatic.com/media/5add34_6b158387ba8e4c7fb73384683c3d333e~mv2.jpg/v1/fit/w_1200,h_1200,q_88,enc_avif,quality_auto/5add34_6b158387ba8e4c7fb73384683c3d333e~mv2.jpg", caption: "Adventure", location: "Italy", section: "Mountains & Altitude", href: "https://sabrina-photography.vercel.app/#/chapter/mountains-altitude/photo/wix-italy-8", w: 800, h: 1200, blur: "data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADwAQCdASoLABAAA4BaJYgCdAEOzDUuPUgA/t/0XDYJlCP/nHXHp6Zmly5MIu9TvcY6g1Gw6hzauQmrpztTyrrpQerGu43VKlMQeJI4AAA=" },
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
      company: "Instagram (Meta)",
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
        "Built and shipped a full-stack TypeScript platform (React 18, Vite, Tailwind, Express, Drizzle ORM, PostgreSQL), ~170 TS/Swift modules across client, server, shared, and iOS, personalizing Spotify playback using realtime biometric data from Apple Watch, Oura Ring, and WHOOP.",
        "Built OAuth integrations with 5+ third-party providers (Spotify, Oura, WHOOP, Firebase, Google) using Passport.js and Nango, including token refresh, idempotency middleware, and webhook handlers for real-time updates.",
        "Implemented subscription billing on Stripe — multi-tier plans, Hosted Checkout, Customer Billing Portal, and webhook-driven plan sync — gating dashboard access by subscription state.",
        "Developed a native SwiftUI iOS companion app that pairs to the web app via QR-code auth and drives live Apple Watch sessions through a typed REST API.",
        "Set up GitHub Actions CI, Drizzle schema migrations, and Husky pre-commit / pre-push hooks (ESLint, Prettier, tsc, lint-staged).",
      ],
    },
    {
      company: "Instagram",
      title: "Software Engineering Intern",
      dates: "May – Aug 2025",
      location: "",
      bullets: [
        "Shipped 3 protections against email compromise and hacked accounts impacting 9M+ users (Python, Hack, SQL).",
        "Built an LLM-powered bot used across five teams, reducing on-call triage.",
      ],
    },
    {
      company: "Scale AI",
      title: "Technical Advisor, GenAI",
      dates: "Nov 2024 – Aug 2025",
      location: "",
      bullets: [
        "Guided LLM training by solving Olympiad-level competitive programming and advanced math problems, engineering prompts, and auditing 50+ PRs.",
      ],
    },
    {
      company: "InKeep (YC W23)",
      title: "Software Engineering Intern",
      dates: "Jan – Feb 2025",
      location: "",
      bullets: [
        "Built a RAG search system with over 70% accuracy, using a vector database for embedding retrieval and intent-aware search.",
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
        "Led the project independently; built data/ML pipelines and interfaces with TDD and design docs.",
      ],
    },
    {
      company: "Nasdaq",
      title: "Software Engineering Intern",
      dates: "Jan – Feb 2024",
      location: "",
      bullets: [
        "Built a full-stack application serving 100+ users (React, Flask, Postgres) with 10+ APIs and a database schema.",
        "Built a UI that improved identification of regulatory requirements by 70%.",
      ],
    },
    {
      company: "NASA",
      title: "Software Engineering Intern",
      dates: "May – Jul 2023",
      location: "",
      bullets: [
        "Automated aerospace data processing with TensorFlow, cutting review time by 80%; analyzed Mars organic samples with Python, NumPy, Pandas, and Matplotlib.",
        "Trained CNNs with TensorFlow, Keras, and scikit-learn. Accuracy improved by 11% to 99%.",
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
    "PHP",
    "C#",
    "Node.js",
    "Express",
    "Django",
    "Flask",
    "Vue.js",
    "Unity",
    "MongoDB",
    "MySQL",
    "Docker",
  ],
  research: [
    {
      company: "MIT Computational Cardiovascular Research Group",
      title: "Researcher",
      dates: "Jan – May 2024",
      location: "",
      bullets: ["Built machine learning models to predict ECG abnormalities for earlier detection of cardiac conditions."],
    },
    {
      company: "MIT Mobile Technology Lab",
      title: "Research Intern",
      dates: "Jan – Jun 2023",
      location: "",
      bullets: [
        "1st Author & Presenter at the IEEE MIT Undergraduate Research Technology Conference.",
        "Built the front-end website for visualizing health user data (Django, JavaScript, REST APIs); improved usability by 20%.",
        "Built visualizations of ML model outputs to assist clinical diagnosis.",
      ],
    },
    {
      company: "Spatial Neuroscience Lab, UC Irvine",
      title: "Lead Research Assistant",
      dates: "Sep 2020 – Jun 2022",
      location: "",
      bullets: [
        "Researched the relationship between mental disorders and navigation; led a project on attentional mechanisms of graph learning.",
        "Designed and coded VR programs for neuroscience research with C# and Python in Unity3D.",
      ],
    },
    {
      company: "Loma Linda Medical Center",
      title: "Principal Investigator",
      dates: "2020 – 2023",
      location: "",
      bullets: ["1st author, presented at the ARVO scientific conference and published in the IOVS Journal: prevalence of and barriers to glaucoma medication compliance in a Vietnamese American population."],
    },
  ],
  fellowships: [
    {
      company: "Jane Street",
      title: "Insight Program Fellow — Software Track",
      dates: "Jan 2024",
      location: "",
      bullets: [
        "Designed and implemented algorithms that achieved a 127% profit gain in an electronic trade challenge.",
        "Developed a backend and UI in Python for a simulated stock exchange trading system.",
      ],
    },
    {
      company: "Google",
      title: "CS Research Mentorship Fellow",
      dates: "2023",
      location: "",
      bullets: [] as string[],
    },
    {
      company: "Google",
      title: "Computer Science Summer Institute Fellow",
      dates: "Summer 2022",
      location: "",
      bullets: ["Designed and coded a mental health website with login, journal page, and quizzes in HTML, CSS, and JavaScript; presented to Google employees."],
    },
  ],
  leadership: [
    {
      company: "House of Representatives",
      title: "Health Policy Intern",
      dates: "2022 – 2025",
      location: "",
      bullets: ["Wrote legislation and researched health, children, and disability policy."],
    },
    {
      company: "Orange County Government",
      title: "Health Policy Intern",
      dates: "Summer 2022",
      location: "",
      bullets: ["Interned for the Orange County First District Supervisor on health policy; helped pass county-wide healthcare accessibility policies."],
    },
  ],
};
