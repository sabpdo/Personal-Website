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
  // description: short, one sentence, shown on the main/list views
  // (homepage cards, /projects top cards and More rows).
  // longDescription: the full text shown on the project page (click).
  // When absent, the project page falls back to description.
  description: string;
  longDescription?: string;
  // highlights: shown only on the project page (click), below the
  // long description. complexity: only for projects with genuinely
  // deep technical work; omit it otherwise and the section is hidden.
  highlights?: string[];
  complexity?: string;
  badge?: string;
  // hidden: kept in this file so it can return, but excluded from
  // every listing and from project pages (Dec 29: hide Feather).
  hidden?: boolean;
  tags: string[];
  live?: string;
  github?: string;
  links?: { label: string; href: string }[];
  why?: string;
  detail?: { heading: string; body: string }[];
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
    highlights: ["Recipes from Instagram and the web in one place", "Save favorites and make a cookbook", "Step-by-step baking with built-in timers", "Checks each recipe against my pantry"],
    complexity: "Under the hood, the real work is normalizing those messy imports into something structured and trustworthy. Each step has to be matched to the right part of the recipe, so the sugar for the mochi, the sugar for the dough, and the cornstarch for dusting stay separate instead of collapsing into one ingredient. On top of that, the pantry check compares what a recipe needs against what I already have. I built it with Next.js and TypeScript, with Neon as the database.",
    description:
      "Turns recipes from Reels and the web into clear steps you can bake from.",
    longDescription: "If you have ever found a great recipe on Reels and then had to keep pausing the video while your hands were covered in flour, you know the problem I built Baking Hub to solve. It pulls recipes from Instagram and the web into one place and turns them into clear ingredients and steps you can actually bake from. You can save your favorites, gather them into a cookbook, and work through a recipe step by step with timers built in. It also checks a recipe against what is already in my pantry, so I can tell at a glance what I can make now and what I still need to buy.",
    tags: ["Next.js", "TypeScript", "Neon"],
    live: "https://baking-inspiration-board.vercel.app",
    github: "https://github.com/sabpdo/baking-inspiration-board",
    shots: [
      { src: "/projects/baking-1.svg", alt: "Baking Hub recipe grid" },
      { src: "/projects/baking-2.svg", alt: "Baking Hub recipe with grocery list and reviews" },
    ],
    motif: "whisk",
    why: "My saved recipes used to live everywhere at once: Instagram saves, screenshots, and a pile of open tabs. None of that is much help when you are standing in the kitchen trying to cook. I wanted one place that held the recipes I love in a form I could follow without scrubbing through a video, and I wanted it to know what was in my pantry so deciding what to bake did not start with a guessing game about ingredients.",
    hardest: "The tricky part is that imported recipes are messy in ways a human reader quietly fixes without noticing. Ingredients arrive out of order, and a step might just say 'the sugar' in a recipe that uses three different sugars in three different places. Getting that wrong means the recipe falls apart, so I spent a lot of effort making sure each step points at the right part of the recipe.",
  },
  {
    slug: "photography",
    gif: "/projects/scroll-photography.svg",
    name: "Photography Portfolio",
    highlights: ["Chapters that open full screen", "Travel, landscape and portrait photos", "An admin I control"],
    description:
      "My travel, landscape and portrait photos, on a site I built to replace my Wix template.",
    longDescription: "This is where my travel, landscape, and portrait photos live. I built the site myself to replace my old Wix template, organizing the work into chapters that open full screen so the photos get the whole page instead of sitting inside someone else's layout. Behind it is an admin I control, so adding and arranging photos works the way I want it to.",
    tags: ["Next.js", "TypeScript", "Neon", "Blob"],
    live: "https://sabrina-photography.vercel.app",
    github: "https://github.com/sabpdo/sabrina-photography",
    motif: "camera",
    why: "My photos were on Wix, and no matter how I arranged them, the site always felt like a template. I wanted chapters that open full screen and an admin that I control, so the site could feel like my photography instead of a stock theme.",
    hardest: "Speed was the hard part. My first version asked the database for every photo and sent large images to phones, which made the site feel slow exactly where it should feel effortless. I moved to server rendering with a short cache and responsive image sizes, so pages load quickly while my edits still show up live.",
    next: "Next I want to add titles and locations to more of the photos, and then just keep shooting.",
  },
  {
    slug: "darkroom",
    gif: "/projects/scroll-darkroom.svg",
    name: "Darkroom",
    highlights: ["Sort, edit and publish from the browser", "Publishes straight to my photography site", "Virtual copies that cannot undo past their copied settings"],
    complexity: "The technical challenge is keeping state and rendering in agreement everywhere at once. One render function drives the grid, the filmstrip, print, and export, so what you see in any view is what you get in all of them. The undo history is just as deliberate: one slider change is one step, and a virtual copy has a floor it cannot undo past. Segmentation masks and Canon CR2 files now run in the browser too. It is built with Next.js, TypeScript, and Canvas, with Neon behind it.",
    description:
      "A browser photo editor I use to sort, edit and publish photos to my photography site.",
    longDescription: "Darkroom is a photo editor that runs entirely in the browser, and it is the tool I actually use for my own photography. I sort through a shoot, make my edits, and publish the finished photos straight to my photography site, all without opening a desktop app in between. Segmentation masks and Canon CR2 support are in now too, so more of my real workflow happens here.",
    tags: ["Next.js", "TypeScript", "Canvas", "Neon"],
    live: "https://sabrina-lightroom.vercel.app",
    github: "https://github.com/sabpdo/photo-editor",
    shots: [
      { src: "/projects/lightroom-1.svg", alt: "Darkroom photo editor with Weathering the Storm, a Hawaii photograph by Sabrina Do" },
    ],
    motif: "sliders",
    why: "I wanted the whole path from a fresh shoot to a published photo to live in my browser. Culling, editing, and publishing used to mean moving between tools, and I wanted to cut out the desktop app in the middle and go straight from editing to my photography site.",
    hardest: "The hardest part was making edits feel predictable. When you are deep in an edit, you need to trust that undo does exactly what you expect, so each slider change is a single undo step, and a virtual copy cannot undo its way back past the settings it was copied with. Every view also has to agree, from the grid to the filmstrip to print and export, or the photo you think you made is not the photo you get.",
    next: "Segmentation masks and Canon CR2 support are in. From here I mostly keep editing my own photos in it and fix whatever gets in my way.",
  },
];

export const earlier: Project[] = [
  {
    slug: "fitz",
    gif: "/projects/scroll-fitz.svg",
    name: "Fitz",
    highlights: ["AI style ideas from your own closet", "See what your friends are wearing", "Built at TreeHacks"],
    description: "Post your outfit, get AI style ideas from your own closet, and see what your friends are wearing.",
    longDescription: "Fitz is an AI fashion social platform I built at TreeHacks. You post your outfit, get AI style ideas drawn from your own closet rather than a generic feed of things to buy, and see what your friends are wearing. The whole point was to make getting outfit feedback feel social, like asking a friend, instead of filling out a form.",
    badge: "TreeHacks",
    tags: ["React", "TypeScript", "Vite", "Supabase", "OpenAI"],
    live: "https://fitzz-ai.vercel.app",
    github: "https://github.com/sabpdo/Treehacks-Fitz",
    shots: [{ src: "/projects/fitz-1.svg", alt: "Fitz home page" }],
    motif: "leaf",
    why: "I built Fitz at TreeHacks because I wanted outfit feedback to feel social. Asking friends what they think of an outfit is fun; answering a questionnaire about your style is not. So the app starts from posting your outfit and seeing your friends, with AI style ideas from your own closet woven into that loop.",
    hardest: "At a hackathon, time is the real constraint. I had to get the main loop finished before judging: post an outfit, get AI feedback, and see what your friends are wearing. Anything that did not serve that loop got cut, however nice it would have been to have.",
  },
  {
    slug: "golden-book",
    gif: "/projects/scroll-golden.svg",
    name: "Golden Book",
    highlights: ["Messaging and a community board", "Privacy settings that are easy to understand", "Made for older adults"],
    description:
      "A social app made for older adults, with messaging, a community board, and privacy settings that are easy to understand.",
    longDescription: "Most social apps quietly assume you grew up with them. Golden Book is a social app made for older adults instead, with messaging, a community board, and privacy settings that are easy to understand. Community comes first, and the controls are designed so you can tell who can see what without digging through layers of settings.",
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
    why: "Most social media is designed for young users who are already comfortable with technology, and everyone else is expected to keep up. I designed Golden Book for older adults, putting community first and making the privacy controls something you can actually understand rather than tolerate.",
    hardest: "Permissions were the hard part. Messaging and a community board only work if an older user can confidently tell who can see what, and that understanding cannot live in a settings maze. I had to design the privacy controls so they could be reasoned about directly.",
    next: "I want to test it with older adults. That is the only honest way to know whether the privacy model is as clear as I think it is.",
  },
  {
    slug: "glasses-inventory",
    gif: "/projects/scroll-glasses.svg",
    name: "Glasses Inventory",
    highlights: ["Scan glasses to track what is in stock", "Built for Pacific Eye Care"],
    description: "Staff scan glasses to keep track of what's in stock.",
    longDescription: "Glasses Inventory is a stock tool I built for Pacific Eye Care. Instead of editing records by hand, staff scan the glasses and the inventory updates, so keeping track of what is in stock fits into how the shop already handles frames.",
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
    highlights: ["Photo guidance in English and Arabic", "Progress over time from home photos", "Built in Abu Dhabi with Khalifa University and MIT"],
    complexity: "The technical core is ML guidance at the moment of capture. Real-time TensorFlow.js detection runs in the browser and helps the patient frame a usable wound photo, covering position, distance, and light, with guidance in English and Arabic. Those guided photos then become the progress timeline a clinician can review. I built it with Next.js and TypeScript, with Supabase behind it.",
    description: "Helps people with diabetic foot ulcers track healing from home.",
    longDescription: "PodiGuard helps people with diabetic foot ulcers track their healing from home. It guides them to take a clear photo of the wound, in English or Arabic, and then shows their progress over time, so a series of home photos becomes a record a clinician can actually review. I built it in Abu Dhabi during the two week Khalifa University and MIT Healthcare Innovation Program over IAP.",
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
    why: "Diabetic foot ulcers need steady photo records to track healing, but at home there is no clinician standing by to frame each shot. I built PodiGuard in Abu Dhabi during the two week Khalifa University and MIT Healthcare Innovation Program over IAP, to give patients that guidance themselves.",
    hardest: "The hard part is helping someone take a usable wound photo on their own. Position, distance, and light all matter, and a photo that misses on any of them is not much use for tracking healing. The guidance also had to work in both English and Arabic, and the photos had to add up to a progress timeline a clinician could review.",
    next: "Before any real patient uses it, a clinician should review the wound analysis. That review step matters more than any feature I could add next.",
  },
  {
    slug: "wi-eecs-invoice",
    gif: "/projects/scroll-wieecs.svg",
    name: "WiEECS Invoice",
    highlights: ["Sponsor invoices for MIT Women in EECS", "Price and benefits filled in from the tier"],
    description: "Creates sponsor invoices: pick a tier and it fills in the price and benefits.",
    longDescription: "This is a small tool for creating sponsor invoices for MIT Women in EECS. You pick a sponsorship tier and it fills in the price and benefits for you, so whoever is sending the invoice does not have to look them up or retype them for each sponsor.",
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
    highlights: ["Food sharing instead of throwing food out", "Built for Software Design 6.1040"],
    description: "A food-sharing app that helps people give extra food to each other instead of throwing it out.",
    longDescription: "Leftover Love is a food-sharing app I built for Software Design 6.1040. The idea is simple: when you have extra food, you offer it to other people instead of throwing it out, and the app keeps track of what is available so it can find its way to someone who will use it.",
    badge: "Software Design 6.1040",
    tags: ["Vue.js", "Express", "MongoDB"],
    live: "https://leftover-love.vercel.app/welcome",
    github: "https://github.com/emilymchen/leftover-love",
    shots: [
      { src: "https://raw.githubusercontent.com/sabpdo/portfolio-sabpdo/main/docs/assets/images/Assignments/P5/available_food.png", alt: "Leftover Love available food donations, sample data" },
    ],
    motif: "leaf",
  },
  {
    slug: "eco-calc",
    name: "Eco-Calc",
    highlights: ["Carbon footprint estimate", "Water use estimate", "Best Web App with Qoom at HackTable"],
    description: "Estimates your carbon footprint and water use.",
    longDescription: "Eco-Calc is a small tool that estimates your carbon footprint and your water use, putting both numbers in one place so you can see the footprint of your everyday choices. I built it with plain HTML, CSS, and JavaScript, and it won Best Web App with Qoom at HackTable.",
    badge: "HackTable · Best Web App with Qoom",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/sabpdo/Eco-Calc",
    links: [{ label: "Devpost", href: "https://devpost.com/software/eco-calc" }],
    videos: [
      { title: "Demo", embed: "https://www.youtube.com/embed/bdru0v1pXVs" },
    ],
    motif: "leaf",
  },
  {
    slug: "decaf-compiler",
    name: "Decaf Compiler",
    highlights: ["Built for MIT's compilers class", "Written in TypeScript"],
    complexity: "A compiler lives or dies on correctness. Decaf is small enough to teach with, but the compiler still has to translate every program faithfully, every time, with no room for mostly right. Writing it in TypeScript for MIT's compilers class meant thinking carefully about what each program means and making sure the translation preserved that meaning exactly.",
    description: "A TypeScript compiler for Decaf, a small teaching language, built for MIT's compilers class.",
    longDescription: "This is a compiler I built in TypeScript for MIT's compilers class. It translates programs written in Decaf, a small teaching language, and building it was my way of learning how a language actually gets turned into something a machine can run, end to end.",
    tags: ["TypeScript", "Compiler Design"],
    motif: "code",
  },
  {
    slug: "echo-of-the-dead",
    name: "Echo of the Dead",
    highlights: ["Navigate by echolocation spells", "Spell-driven combat against waves of zombies", "Final project for Creating Video Games"],
    description: "A survival platformer where you navigate by echolocation spells in a dim world overrun by the undead.",
    longDescription: "Echo of the Dead is a survival platformer I made as my final project for Creating Video Games. The world is dim and overrun by the undead, and you cannot rely on sight to get through it. Instead you navigate by echolocation spells, using sound to perceive the rooms around you, fighting waves of zombies with spell-driven combat to unlock gates on your way to shutting down the central generator powering the horde.",
    badge: "CMS.611 · Creating Video Games",
    tags: ["Godot 4.5", "GDScript"],
    github: "https://github.com/sabpdo/Echo-of-the-Dead",
    detail: [
      {
        heading: "How it plays",
        body: "Sound is the main sense in this game. Visibility is limited on purpose, so atmospheric audio and your echolocation spells carry the information sight usually would, and survival comes from listening carefully and choosing when to fight. Your greatest weapon is your ability to listen.",
      },
      {
        heading: "Credits",
        body: "Artwork by Es Lee. Music, sound effects, and some artwork (torches, fireball, door, gates) from opengameart.org under CC license.",
      },
    ],
    motif: "frame",
  },
  {
    slug: "triangle-completion",
    name: "Triangle Completion",
    highlights: ["Spatial navigation research", "Built in Unity for VR"],
    description: "A VR task in Unity for studying how people find their way back to where they started.",
    longDescription: "Triangle Completion is a VR task built in Unity for spatial navigation research. It studies how people find their way back to where they started, so the environment itself is the experiment: how you move through it and return is the data.",
    badge: "Spatial navigation research",
    tags: ["Unity", "C#", "VR"],
    github: "https://github.com/sabpdo/Unity-Triangle_Completion",
    motif: "frame",
  },
  {
    slug: "schill",
    name: "Schill: The Sound of High School",
    highlights: ["Pomodoro timer and sticky notes", "Honorable mention at HACKVH"],
    description: "A study site with lo-fi school sounds, a Pomodoro timer and sticky notes.",
    longDescription: "Schill: The Sound of High School is a study site that brings the background sounds of school to your desk, with lo-fi school sounds alongside a Pomodoro timer and sticky notes. It is a small, cozy page for studying, and it got an honorable mention at HACKVH.",
    badge: "HACKVH · Honorable mention",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/sabpdo/Schill-The-Sound-of-High-School",
    links: [{ label: "Devpost", href: "https://devpost.com/software/schill-the-sound-of-high-school" }],
    motif: "book",
  },
  {
    slug: "pigeon",
    name: "Pigeon",
    highlights: ["Drafts replies to participant questions", "Confidence score for organizer review", "Web app and Chrome extension for Gmail and Outlook"],
    complexity: "The interesting problem here is trust. An AI draft is only useful if an organizer can tell when to rely on it, so Pigeon grounds each reply in retrieved event documents through RAG and attaches a confidence score that routes the draft to an organizer for review before it sends. I helped build the web app and the Chrome extension for Gmail and Outlook, across React and TypeScript on the front end and Flask, Redis, PostgreSQL, and AWS behind it.",
    description: "An AI email assistant that helps HackMIT organizers answer participant questions.",
    longDescription: "Pigeon is an AI email assistant that helps HackMIT organizers answer participant questions. When a question comes in, it finds the relevant event documents, drafts a reply grounded in them using RAG, and scores its own confidence so an organizer can review the draft before anything is sent. I helped build both the web app and its Chrome extension for Gmail and Outlook.",
    badge: "HackMIT",
    tags: ["React", "TypeScript", "Flask", "Redis", "PostgreSQL", "AWS", "RAG"],
    live: "https://pigeon.hackmit.org",
    github: "https://github.com/techx/pigeon",
    shots: [{ src: "/projects/pigeon-1.svg", alt: "Pigeon, HackMIT's AI-powered email assistant" }],
    motif: "frame",
  },
  {
    slug: "qstack",
    name: "QStack",
    highlights: ["Meet at a table or on Zoom", "Mentor leaderboard from hacker ratings", "Frontend and backend work"],
    description: "HackMIT's live help desk, where hackers open a tagged ticket and a mentor claims it.",
    longDescription: "QStack is HackMIT's live help desk. When a hacker gets stuck, they open a ticket tagged with what they need, a mentor claims it, and a live chat opens so the two of them can meet at a table or on Zoom. Afterwards, hackers rate the help they got, and those ratings feed a mentor leaderboard. I worked on it across both the frontend and the backend.",
    badge: "HackMIT",
    tags: ["React", "TypeScript", "Flask"],
    live: "https://help.hackmit.org",
    github: "https://github.com/techx/qstack",
    shots: [
      { src: "/projects/qstack-1.svg", alt: "QStack mentor queue with a claimable help ticket" },
      { src: "/projects/qstack-2.svg", alt: "QStack home page" },
      { src: "/projects/qstack-3.svg", alt: "QStack profile page" },
      { src: "/projects/qstack-4.svg", alt: "HackMIT sign-in for QStack" },
    ],
    motif: "frame",
  },
  {
    slug: "plume",
    name: "Plume",
    highlights: ["The platform HackMIT runs on", "Organizer tools for running the event", "Sign-in for HackMIT's other tools"],
    description: "The platform HackMIT runs on, from applications to project submission, expo scheduling, judging and ranking.",
    longDescription: "Plume is the platform HackMIT runs on. It carries the event from applications through project submission, expo scheduling, judging, and ranking, and it also handles sign-in for HackMIT's other tools. I helped build the organizer tools that the team uses to run the event.",
    badge: "HackMIT",
    tags: ["React", "TypeScript", "Flask"],
    live: "https://plume.hackmit.org",
    shots: [{ src: "/projects/plume-1.svg", alt: "Plume, HackMIT's application and judging platform" }],
    motif: "frame",
  },
  {
    slug: "feather",
    name: "Feather",
    highlights: ["Serves HackMIT and Blueprint", "Organizer tools"],
    description: "A registration platform for HackMIT and Blueprint that takes participants from application to team formation to check-in.",
    longDescription: "Feather is a registration platform for HackMIT and Blueprint that takes participants from application to team formation to check-in. I helped develop the organizer tools behind it.",
    hidden: true,
    badge: "HackMIT",
    tags: ["React", "Flask", "PostgreSQL"],
    motif: "frame",
  },
  {
    slug: "hackmit-dayof",
    name: "HackMIT DayOf",
    highlights: ["Guides for HackMIT and Blueprint", "1,000+ students at HackMIT", "2024 and 2025 editions"],
    description: "Event-weekend guides for HackMIT, which brings 1,000+ students to MIT, and Blueprint, its high school hackathon.",
    longDescription: "These are the event-weekend guides for HackMIT, which brings 1,000+ students to MIT, and for Blueprint, its high school hackathon. During the event they put schedules, prizes, speakers, and maps in one place so participants can find what they need quickly. I helped develop the 2024 and 2025 editions.",
    badge: "HackMIT",
    tags: ["React", "Vite"],
    links: [
      { label: "HackMIT 2024", href: "https://archive.hackmit.org/2024/" },
      { label: "Blueprint 2025", href: "https://bparchive.hackmit.org/2025/" },
    ],
    shots: [{ src: "/projects/hackmit-2024.svg", alt: "HackMIT 2024 site" }],
    motif: "frame",
  },
  {
    slug: "blueprint-splash",
    name: "Blueprint Website",
    highlights: ["Illustrated and animated", "For high school students", "Built with the HackMIT team"],
    description: "The illustrated, animated site for Blueprint 2024, MIT's weekend learnathon and hackathon for high school students.",
    longDescription: "This is the illustrated, animated site for Blueprint 2024, MIT's weekend learnathon and hackathon for high school students. It introduces the event to students who may never have been to a hackathon before, and I helped develop it with the HackMIT team.",
    badge: "HackMIT",
    tags: ["React"],
    live: "https://bparchive.hackmit.org/2024/",
    shots: [{ src: "/projects/blueprint-2024.svg", alt: "Blueprint 2024 website" }],
    motif: "frame",
  },
  {
    slug: "women-in-eecs-website",
    name: "Women in EECS Website",
    highlights: ["Events, sponsors and a career board", "The board can update events without code", "I help develop and maintain it"],
    description: "The home of MIT's undergraduate Women in EECS community, with events, sponsors and a career board.",
    longDescription: "This is the home of MIT's undergraduate Women in EECS community, with events, sponsors, and a career board. Events load from a Google Sheet, so the board can update them without touching code, which keeps the site current without waiting on a developer. I help develop and maintain it.",
    badge: "MIT Women in EECS",
    tags: ["HTML", "Sass", "JavaScript", "Google Sheets"],
    live: "https://womenineecs.mit.edu",
    github: "https://github.com/womenineecs/womenineecs.github.io",
    shots: [{ src: "/projects/women-in-eecs.svg", alt: "Women in EECS at MIT home page" }],
    motif: "book",
  },
  {
    slug: "palimpzest",
    name: "Palimpzest",
    highlights: ["AI queries over text, images, audio and tables", "Sampling methods and interface work", "Cut optimization cost 60 to 65% in the budget sweep"],
    complexity: "The hard problem is sample efficiency. To choose a plan, the optimizer estimates cost and quality from a sample of only 5 to 20 documents, and every sampled document costs an LLM call, so the sample has to be tiny. But real collections are heterogeneous, and random sampling can over-sample the easy, short documents and bias the very estimates the optimizer decides from. Our feature-aware stratified sampling fixes that as a drop-in ordering layer with no changes to the optimizer itself, and in the budget sweep it cut optimization cost by 60 to 65%.",
    description: "A research system from MIT's Data Systems Group for running AI queries over text, images, audio and tables.",
    longDescription: "Palimpzest is a research system from MIT's Data Systems Group for running AI queries over messy, real-world collections: text, images, audio, and tables. Because there are many ways to run a query pipeline, its optimizer picks the best plan for each one, and my work focused on how it samples documents while making that choice, along with the interface for running our experiments.",
    badge: "MIT Data Systems Group",
    tags: ["Python", "LLMs", "Query optimization"],
    live: "https://palimpzest.org",
    github: "https://github.com/mitdbg/palimpzest",
    links: [
      { label: "Slides", href: "https://docs.google.com/presentation/d/1_BK_OU9Pt2JVL1wcQdGvTBfjyl8y-LtXxKr5_ylyndU/edit?usp=sharing" },
    ],
    presentation: {
      title: "Sampling for Robust Query Optimization in Heterogeneous Document Collections",
      embed: "https://docs.google.com/presentation/d/1_BK_OU9Pt2JVL1wcQdGvTBfjyl8y-LtXxKr5_ylyndU/embed?start=false&loop=false&delayms=3000",
      href: "https://docs.google.com/presentation/d/1_BK_OU9Pt2JVL1wcQdGvTBfjyl8y-LtXxKr5_ylyndU/edit?usp=sharing",
    },
    detail: [
      {
        heading: "Sampling for robust query optimization",
        body: "With Jenny Yu and Katherine Li, I worked on how Palimpzest samples documents while it optimizes a query. The optimizer runs candidate plans on a small sample of documents to estimate cost and quality before picking one. That sample is tiny, about 5 to 20 documents, and every sampled document costs an LLM call. Real collections are heterogeneous: long and short papers, different domains, different complexity. Random sampling can over-sample the easy, short documents, which biases the cost and quality estimates the optimizer decides from.",
      },
      {
        heading: "What we built",
        body: "We built feature-aware stratified sampling as a drop-in ordering layer, with no changes to the optimizer internals. Documents are stratified by observable features: word count, section count, complexity score, figure count, table count, sentence length and domain. In Cartesian mode each combination, like domain by length bucket, becomes its own stratum, and round-robin interleaving across strata means even the first few sampled documents cover the full feature space. We also built a UI to run the experiments.",
      },
      {
        heading: "How we tested it",
        body: "We used a corpus of 400 scientific research papers across four domains (bio, CS, math and physics), with seven features extracted per paper. The task needed real semantic judgment, with four queries per paper covering contribution, methodology, domain and use of experiments. We ran four paired experiments where only the sampling differed: a budget sweep (5, 10, 15 and 20 samples), stress-pool sweeps with controlled skew, a harder-task pilot, and a feature ablation to see which features helped on their own.",
      },
      {
        heading: "Results",
        body: "Stratified sampling was consistently cheaper at every budget, cutting optimization cost by 60 to 65% in the budget sweep, with lower quality error at tight budgets. On the harder-task pilot it won on cost in 19 of 20 runs (p = 4×10⁻⁵), with a directional runtime advantage. The gains were feature-dependent: figure count and complexity score helped most, while table count hurt, adding cost instead of saving it. On easier tasks quality saturated, with 24 of 24 ties in the stress and ablation experiments, so there was no room to separate the methods.",
      },
      {
        heading: "Takeaway",
        body: "Stratified sampling is a sample-efficiency and robustness tool, not a quality guarantee. It helps most when the budget is tight, the corpus is heterogeneous, and the stratification features line up with what makes the task hard. Next steps are adaptive feature selection, so the best axis is picked automatically per corpus, and richer judging signals beyond a single quality score.",
      },
    ],
    shots: [
      { src: "/projects/palimpzest-1.svg", alt: "Sampling for Robust Query Optimization in Heterogeneous Document Collections, by Sabrina Do, Jenny Yu, and Katherine Li" },
      { src: "/projects/palimpzest-2.svg", alt: "Feature-aware stratified sampling approach slide" },
      { src: "/projects/palimpzest-3.svg", alt: "Results slide: 60-65% optimization cost reduction" },
    ],
    motif: "frame",
  },
  {
    slug: "3d-portfolio",
    gif: "/projects/scroll-room3d.svg",
    name: "3D Portfolio",
    highlights: ["Click around to learn about me", "My first portfolio"],
    description: "A 3D bedroom you can click around to learn about me.",
    longDescription: "This was my first portfolio: a 3D bedroom you can click around to learn about me, where the objects in the room are how you explore. It is where my love of building playful, personal corners of the web started.",
    badge: "First portfolio",
    tags: ["Three.js", "WebGL", "JavaScript"],
    live: "https://sabpdo.github.io",
    github: "https://github.com/sabpdo/sabpdo.github.io",
    shots: [{ src: "/projects/room3d-1.svg", alt: "3D room portfolio" }],
    motif: "frame",
  },
];


export const allProjects: Project[] = [...featured, ...earlier].filter((p) => !p.hidden);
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
