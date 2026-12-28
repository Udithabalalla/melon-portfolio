// ─────────────────────────────────────────────────────────────
//  Single source of truth for all site content.
//  Update copy, links, and images here — no component edits needed.
//  A NEW project or job also needs a place in the home page drawing:
//  see "Adding a case study" and "Adding a job" in README.md.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Uditha Balalla",
  owner: "Uditha Balalla",
  role: "AI Product Designer",
  email: "balallauditha@gmail.com", // TODO: confirm — inferred from CV (@ was missing)
  location: "Sri Lanka · Available worldwide",
  available: true,
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  // rendered word-by-word for the staggered reveal…
  headline: ["Designing", "AI", "products", "people", "actually"],
  // …followed by a serif accent word that cycles through these.
  rotating: ["understand.", "trust.", "enjoy."],
  intro:
    "I'm an AI Product Designer blending UX research, interface design, and front-end engineering to turn complex enterprise problems into experiences that feel effortless.",
};

export const about = {
  label: "About",
  body: "I'm an AI Product Designer and research engineer with 5+ years of experience turning complex problems into usable digital products. I currently design AI-driven experiences at IFS, an industry-leading enterprise software company, and hold a First Class BSc (Hons) in Software Engineering. My work lives where user research, interface design, and front-end engineering meet.",
  capabilities: [
    "UX Research",
    "AI Product Design",
    "Interface Design",
    "Prototyping",
    "Front-End Development",
    "Design Systems",
  ],
  stats: [
    { value: "5+", label: "Years of experience" },
    { value: "1st", label: "Class BSc (Hons)" },
    { value: "4+", label: "R&D projects shipped" },
  ],
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "AI",
    items: [
      "Prompt Engineering",
      "AI-Assisted UI/UX Design",
      "Generative AI & LLMs",
      "NLP & ML Fundamentals",
      "AI API & MCP Integration",
    ],
  },
  {
    category: "Design",
    items: [
      "User Experience (UX) Design",
      "Visual Design",
      "Information Architecture",
      "Accessibility",
      "Prototyping",
    ],
  },
  {
    category: "Research",
    items: [
      "User Research",
      "Journey Mapping",
      "Proto Personas",
      "Workshop Synthesis",
      "FullStory",
    ],
  },
  {
    category: "Development",
    items: ["JavaScript", "HTML", "CSS", "React", "Front-End Development"],
  },
  {
    category: "Tools",
    items: ["Figma", "FigJam", "Behance", "PowerPoint", "Canva"],
  },
  {
    category: "Soft Skills",
    items: [
      "Leadership",
      "Communication",
      "Collaboration",
      "Adaptability",
      "Attention to Detail",
    ],
  },
];

export type ExperienceEntry = {
  role: string;
  org: string;
  period?: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "AI Product Designer",
    org: "IFS R&D International (Pvt) Ltd",
    period: "2026 – Present",
    bullets: [
      "Design AI-driven product experiences for enterprise software",
      "Lead UX research and turn it into directions a product team can act on",
      "Integrate generative AI and LLM capabilities into product workflows",
      "Prototype and validate concepts in Figma with product and engineering teams",
    ],
  },
  {
    role: "UI/UX Designer (Intern)",
    org: "IFS R&D International (Pvt) Ltd",
    period: "2025 – 2026",
    bullets: [
      "Supported research and design across enterprise products",
      "Produced wireframes, prototypes, and journey maps from requirements and workshops",
      "Contributed to the design system and accessibility improvements",
    ],
  },
  {
    role: "Senior UI/UX Designer",
    org: "Mooverly · Anuradhapura",
    period: "2023 – 2024",
    bullets: [
      "Owned product design end-to-end across web and mobile experiences",
      "Ran user research and translated findings into interface improvements",
      "Built and maintained reusable UI components and style guides",
    ],
  },
  {
    role: "Freelance UI/UX Designer",
    org: "Upwork & Freelancer",
    period: "2022 – 2024",
    bullets: [
      "Delivered UI/UX design and front-end work for international clients",
      "Handled the full cycle from discovery and wireframing to high-fidelity prototypes",
      "Managed client communication, scope, and delivery independently",
    ],
  },
];

export type EducationEntry = {
  title: string;
  subtitle?: string;
};

export const education: EducationEntry[] = [
  {
    title: "BSc (Hons) Software Engineering — First Class",
    subtitle: "University of Bedfordshire · 2025–2026",
  },
  {
    title: "Higher National Diploma in Software Engineering",
    subtitle: "National Institute of Business Management · 2023–2024",
  },
  {
    title: "Diploma in Software Engineering",
    subtitle: "National Institute of Business Management · 2023–2024",
  },
  {
    title: "Enterprise Design Thinking Practitioner",
    subtitle: "IBM · Certification",
  },
  {
    title: "UI/UX Specialization",
    subtitle: "California Institute of the Arts · Certification",
  },
  {
    title: "Foundations of User Experience (UX) Design",
    subtitle: "Google · Certification",
  },
  {
    title: "UX Design Process: Empathize, Define & Ideate",
    subtitle: "Google · Certification",
  },
  {
    title: "Build Wireframes & Low-Fidelity Prototypes",
    subtitle: "Google · Certification",
  },
];

export const careerInterests = [
  "AI Product Design",
  "UX Research",
  "Human-AI Interaction",
  "Design Systems",
  "Enterprise UX",
];

export type ProjectSection = {
  heading: string;
  body: string;
  // Optional illustration for this section (path under /public, e.g. "/work/.../x.png").
  image?: string;
  imageAlt?: string;
};

export type Project = {
  slug: string;
  /** Work that is not public: the case study says that names and details were changed or left out. */
  confidential?: boolean;
  title: string;
  category: string;
  year: string;
  description: string;
  role: string;
  tools: string[];
  // Placeholder gradient used until a real cover image is added.
  cover: { from: string; to: string; text: string };
  // Optional real cover image (path under /public). Overrides the gradient when set.
  coverImage?: string;

  // ── Case-study page fields (see /work/:slug) ──────────────
  tags: string[];
  client: string;
  timeline: string;
  overview: string;
  challenge: string;
  approach: string;
  results: string;
  sections: ProjectSection[];
};

export const projects: Project[] = [
  {
    slug: "operations-console",
    confidential: true,
    title: "Calm Control for a Live Operations Console",
    category: "Product Design · Discovery to Prototype",
    year: "Confidential",
    description:
      "Led discovery and design for the settings, filters and map of a live operations console. I took the work from a framing workshop to detailed designs and a coded prototype.",
    role: "Product Designer, Discovery Lead",
    tools: ["Figma", "FigJam", "Workshop Facilitation", "React (AI-assisted)", "Claude Code", "Playwright MCP"],
    cover: { from: "#0f2a44", to: "#2fb5a3", text: "Operations Console" },
    tags: ["PRODUCT DESIGN", "DISCOVERY", "MAP UX", "AI PROTOTYPING"],
    client: "Confidential",
    timeline: "Discovery → Design → Prototype",
    overview:
      "An operations console is where a team watches live work and decides what happens next. When things go wrong it has to stay readable, even while everything changes at once. I owned two parts that shape what each person sees: the settings and filters, and the map.",
    challenge:
      "People who run live operations want very flexible views, and no two of them want the same one. But every extra option adds weight: more to learn, more to load, and more ways to miss what matters. The challenge was to give experienced users real control without overwhelming everyone else.",
    approach:
      "I started with discovery, not screens. I wrote a short pre-read so everyone arrived with the same vocabulary, then ran a framing workshop with product, engineering and design. We separated what we knew from what we assumed, and turned the open points into 'How might we' questions. From there I designed in Figma, refined the work through regular feedback, and built the main flows as a working prototype with AI-assisted development.",
    results:
      "The team left with a shared language, a clear first scope and a prototype people could click through. Discussions moved from opinions about screens to decisions about behaviour.",
    sections: [
      {
        heading: "A PRE-READ BEFORE THE WORKSHOP",
        body: "Settings is a topic where everyone has a different mental model. The pre-read defined the terms, explained why the area mattered, and listed what the workshop would and would not decide. It proposed no solutions, so the session stayed a place to frame the problem together.",
      },
      {
        heading: "FRAMING THE PROBLEM TOGETHER",
        body: "I facilitated a cross-functional session. People wrote down what they knew to be true, then what they were assuming, and finally the questions worth answering. Voting on those questions gave us a starting point that everyone had chosen.",
      },
      {
        heading: "SETTINGS THAT STAY OUT OF THE WAY",
        body: "Instead of one large settings dialog, I split the choices into small surfaces that sit next to the thing they change. Nothing applies until the user says so, which means they can experiment safely while live work carries on.",
      },
      {
        heading: "A MAP THAT READS AT A GLANCE",
        body: "On a busy map, everything competes for attention. I gave each kind of object its own shape, grouped nearby items, and kept strong colour for what is urgent. When the team worried that one of the signals could mislead, we agreed to test it on a crowded map instead of defending it.",
      },
      {
        heading: "PROTOTYPING IN CODE",
        body: "I built the main flows as a coded prototype with AI-assisted development. Engineers and product managers could click through real behaviour and give feedback on how it worked, not only how it looked. I also used an AI agent to document how the prototype's map behaved, which gave us a shared reference for the next round.",
      },
      {
        heading: "WHAT I LEARNED",
        body: "A large part of good design is deciding what not to build yet, and being clear about which choices still need testing with the people who will use them.",
      },
    ],
  },
  {
    slug: "job-bundles",
    confidential: true,
    title: "Between a Quick Request and a Full Project",
    category: "Product Design · Business Software",
    year: "Confidential",
    description:
      "Helped design a lightweight way to group related jobs into one plan, shaped through research, regular feedback and iteration.",
    role: "UX Designer",
    tools: ["Figma", "FigJam", "Feedback Sessions", "User Journey Mapping"],
    cover: { from: "#2b1d5c", to: "#e0607e", text: "Job Bundles" },
    tags: ["PRODUCT DESIGN", "VALIDATION", "WORKFLOW DESIGN"],
    client: "Confidential",
    timeline: "Research → Validation → Design",
    overview:
      "Some work is too big for a single request but too small for a full project. Think of several related jobs in the same place, done by different people. I was part of a design team working on a middle way: one bundle that groups the jobs and plans them together.",
    challenge:
      "When every request is handled on its own, nobody sees the whole. Full project tools exist, but they take too long to set up for everyday work. We needed something in between that stayed light and matched how people already talked about their work.",
    approach:
      "We worked in a loop: map the flow, sketch, show it to people who do the work, and adjust. I designed key parts of the experience, including the flow for putting a bundle together. I made it one reusable flow that works from more than one starting point, so people only have to learn it once.",
    results:
      "The team agreed on one concept, with clear names and one consistent flow. Related jobs could be planned, followed and explained as a single piece of work.",
    sections: [
      {
        heading: "FINDING THE GAP",
        body: "We began by describing where the idea should sit: bigger than a single request, lighter than a project. Putting that difference into plain words early made later decisions much easier.",
      },
      {
        heading: "MAPPING THE WHOLE FLOW",
        body: "We mapped the path from the first request to finished work. The map showed where steps were unclear, and where long-term planning and day-to-day work were being mixed up.",
      },
      {
        heading: "LEARNING FROM REGULAR FEEDBACK",
        body: "We held regular sessions with people who do this kind of work. Each one tested our assumptions about how jobs are grouped and planned, and the feedback went straight into the next round of design.",
      },
      {
        heading: "ONE FLOW, SEVERAL WAYS IN",
        body: "I compared several options for creating a bundle. We chose a single flow that works wherever you start, instead of a separate one for each place. It kept the experience consistent and gave the team a pattern to reuse.",
      },
      {
        heading: "NAMES PEOPLE ALREADY USE",
        body: "Clear names mattered as much as the screens. Early reviews showed the idea could be confused with existing ones, so we chose words people were already using.",
      },
      {
        heading: "WHAT I LEARNED",
        body: "Regular contact with the people who will use a product either confirms a direction or saves you from building the wrong thing.",
      },
    ],
  },
  {
    slug: "planning-research",
    confidential: true,
    title: "How Teams Really Plan Their Work",
    category: "UX Research & Service Design",
    year: "Confidential",
    description:
      "Led research synthesis on how large teams plan and schedule their work, turning workshop transcripts into personas and journey maps.",
    role: "UX Designer, Research & Synthesis",
    tools: ["FigJam", "Figma", "Workshop Synthesis", "AI-Assisted Analysis", "Journey Mapping"],
    cover: { from: "#1e3a5f", to: "#3fa7d6", text: "Planning Research" },
    tags: ["UX RESEARCH", "PERSONAS", "JOURNEY MAPPING", "SERVICE DESIGN"],
    client: "Confidential",
    timeline: "Discovery",
    overview:
      "Plans are made at very different distances: the year, the quarter, the week, the day. Often a different person owns each one. I was part of a UX team asked to understand how that works in practice before anything new was designed. My part was turning hours of workshop transcripts into something a team could act on.",
    challenge:
      "Knowledge about planning was spread across people, documents and habits. Nobody had a shared picture of who was involved, where work was handed over, or why good plans changed on the way to the day itself.",
    approach:
      "I used AI-assisted analysis to find recurring roles, decisions and pain points in the transcripts, then checked every insight against what people had said. From that I built proto personas and matching journey maps. We reviewed them with an expert, refined them after each round, and used them to prepare interviews.",
    results:
      "The team had one shared picture of how planning works, and a solid starting point for interviews. The personas and journeys became the common reference for the research that followed.",
    sections: [
      {
        heading: "MAKING SENSE OF A COMPLEX SUBJECT",
        body: "Before designing anything, I mapped how work moves between long-term plans and the day itself, and where it gets reshaped along the way.",
      },
      {
        heading: "FROM TRANSCRIPTS TO PROTO PERSONAS",
        body: "I started from a long list of possible roles and narrowed it down to the few who carry real decisions. Each persona states goals, frustrations, and who they hand work to.",
      },
      {
        heading: "JOURNEYS AT THE MOMENTS THAT MATTER",
        body: "Instead of mapping everything from start to finish, we focused on the moments where decisions are made. Every journey used the same grid of goals, actions, pain points and emotions, so they could be read side by side.",
      },
      {
        heading: "THE TROUBLE IS IN THE HANDOVERS",
        body: "Each plan made sense on its own. Most of the pain came from the handovers between them, when a change in one place reached the next without warning. That shifted the question from better single screens to keeping the whole connected.",
      },
      {
        heading: "AI-ASSISTED, HUMAN-CHECKED",
        body: "AI tools helped me work through a large amount of text. Every persona trait and journey step was traced back to its source and checked with an expert before anyone else saw it.",
      },
      {
        heading: "WHAT IT LEFT BEHIND",
        body: "The work left the team with interview scripts, a way to organise findings, and a persona and journey template they could use again.",
      },
    ],
  },
  {
    slug: "lumora-caregiver-companion",
    title: "Lumora Caregiver Companion",
    category: "AI Research & Product",
    year: "2024",
    description:
      "An NLP-powered caregiver companion that ranks and recommends the right caregiver for each family based on needs, preferences, and context.",
    role: "Research & Development — NLP & UX",
    tools: ["NLP", "Machine Learning", "Python", "UX Design", "Figma"],
    cover: { from: "#6d28d9", to: "#ec4899", text: "Lumora" },
    tags: ["AI", "NLP", "HEALTHCARE", "R&D"],
    client: "Research & development project",
    timeline: "2024",
    overview:
      "Lumora set out to make finding the right caregiver less of a guessing game. Families describe what they need in their own words, and the system reads that free text to surface the caregivers who actually fit — not just the ones who match a checkbox. I worked across the research, the NLP ranking model, and the experience that wraps around it.",
    challenge:
      "Matching caregivers to families is rarely a clean filter. The things that matter most — tone, temperament, the specific kind of care a loved one needs — live in messy, natural-language descriptions, not tidy dropdowns. A rules-based match kept returning technically-eligible but poorly-fitting caregivers, and families had no way to tell why anyone was recommended.",
    approach:
      "I built an NLP pipeline that reads both the family's description and each caregiver's profile, extracts the needs and attributes that matter, and ranks caregivers by how well they fit rather than by keyword overlap. On the experience side, I designed a flow that lets families describe their situation conversationally and shows, in plain language, why each recommended caregiver surfaced — so the ranking felt trustworthy instead of opaque.",
    results:
      "The NLP ranking produced noticeably better-fitting shortlists than the original rules-based match, and the explain-why layer gave families a reason to trust the results. The project became a working demonstration of how language models can turn soft, human requirements into a usable ranking without hiding the reasoning behind it.",
    sections: [
      {
        heading: "READING NEEDS, NOT JUST KEYWORDS",
        body: "The core of Lumora is an NLP model that interprets what families actually write — the type of care, the hours, the personality fit — and compares it against caregiver profiles. Instead of matching on shared keywords, it scores how well each caregiver meets the described need, which surfaces good fits that a keyword filter would have missed.",
      },
      {
        heading: "RANKING YOU CAN TRUST",
        body: "A recommendation nobody understands gets ignored. I designed the results so each caregiver comes with a plain-language reason for why they ranked where they did, turning a black-box score into something a family can actually weigh.",
      },
      {
        heading: "FROM RESEARCH TO EXPERIENCE",
        body: "The model only mattered if people could use it, so I designed the flow around it — a conversational intake that gathers the right signal without feeling like a form, and a results view that makes the ranking legible. Research, model, and interface were developed together rather than handed off in sequence.",
      },
    ],
  },
  {
    slug: "cse-analyzer",
    title: "CSE Analyzer",
    category: "AI Research & Fintech",
    year: "2024",
    description:
      "An AI-driven analysis tool that builds market indices and generates stock predictions for the Colombo Stock Exchange.",
    role: "Research & Development — AI / ML",
    tools: ["Machine Learning", "Python", "Data Analysis", "Predictive Modelling"],
    cover: { from: "#065f46", to: "#34d399", text: "CSE Analyzer" },
    tags: ["AI", "FINTECH", "PREDICTION", "R&D"],
    client: "Research & development project",
    timeline: "2024",
    overview:
      "CSE Analyzer applies machine learning to Colombo Stock Exchange data to compute custom market indices and forecast stock movement. The goal was to give an individual investor the kind of analytical signal that usually sits behind institutional tooling.",
    challenge:
      "Market data for the CSE is noisy, uneven, and hard to reason about by eye. Raw price history alone tells you little about momentum or relative strength, and off-the-shelf indices don't always reflect the local market's behaviour — so an investor is left making decisions on incomplete signal.",
    approach:
      "I built a pipeline that ingests historical market data, engineers features from it, and trains predictive models to forecast movement, alongside custom indices that summarise the market's state at a glance. The work covered the full research loop — cleaning and framing the data, modelling, and evaluating predictions against real outcomes to see where the models held up and where they didn't.",
    results:
      "The tool produced indices and predictions from live CSE data and became a practical study in applying ML to a thin, volatile market — surfacing both the promise and the hard limits of forecasting in that setting, and sharpening how I frame data problems before reaching for a model.",
    sections: [
      {
        heading: "TAMING NOISY MARKET DATA",
        body: "Before any prediction, the data had to be made trustworthy — cleaned, aligned, and turned into features that actually carry signal. A large share of the work lived here, because the quality of everything downstream depends on it.",
      },
      {
        heading: "INDICES & PREDICTIONS",
        body: "I built custom indices to summarise market state and trained models to forecast stock movement, then evaluated them against real outcomes rather than trusting training-set accuracy — which is where the honest limits of forecasting a thin market showed up.",
      },
      {
        heading: "WHAT IT TAUGHT",
        body: "CSE Analyzer was as much about judgement as code: knowing when a model's confidence is real and when it's an artifact of the data. That framing — interrogate the data before trusting the output — carries straight into how I approach AI product work now.",
      },
    ],
  },
  {
    slug: "vision-optical-erp",
    title: "Vision Optical — Eye Care ERP",
    category: "Enterprise / ERP",
    year: "2023",
    description:
      "A full ERP system for an eye-care institute covering appointments, patient records, inventory, and billing — my diploma final project.",
    role: "Full-Stack Developer & Designer",
    tools: ["ERP Design", "Full-Stack Development", "Database Design", "UI/UX"],
    cover: { from: "#0ea5e9", to: "#6366f1", text: "Vision Optical" },
    tags: ["ERP", "FULL-STACK", "HEALTHCARE"],
    client: "Diploma final project · eye-care institute",
    timeline: "2023 (Oct)",
    overview:
      "Vision Optical is an end-to-end ERP built for an eye-care institute, bringing appointments, patient records, optical inventory, and billing into one system. As the final project of my diploma, I owned it from data model to interface.",
    challenge:
      "The institute's operations were split across disconnected tools and paper — appointments in one place, patient history in another, stock and billing somewhere else. Nothing talked to each other, so staff re-keyed the same information repeatedly and had no single view of a patient or the business.",
    approach:
      "I designed a relational data model that tied patients, appointments, prescriptions, inventory, and invoices together, then built the application on top of it with role-appropriate screens for each part of the clinic's workflow. I paid particular attention to the flows staff use every day — booking, consultation, and checkout — so the system fit how the clinic actually runs rather than forcing a new process.",
    results:
      "The result was a single system covering the clinic's core operations, removing duplicate data entry and giving staff one place to manage patients and stock. As a final project it tied together everything from the diploma — database design, full-stack development, and UX — into one working product.",
    sections: [
      {
        heading: "ONE DATA MODEL, MANY WORKFLOWS",
        body: "The foundation was a relational schema connecting patients, appointments, prescriptions, inventory, and billing, so a single piece of information entered once flowed everywhere it was needed instead of being re-typed per module.",
      },
      {
        heading: "DESIGNED AROUND THE CLINIC DAY",
        body: "I built the screens around the clinic's real workflow — booking an appointment, running the consultation and prescription, then billing and dispensing — so each role saw exactly what it needed at each step.",
      },
      {
        heading: "FULL-STACK OWNERSHIP",
        body: "From database to interface, I built the whole system, which meant making every layer agree — data design, application logic, and UX — and seeing first-hand how decisions at the schema level shape what the experience can be.",
      },
    ],
  },
];

export const contact = {
  label: "Contact",
  heading: "Let's design something people love to use.",
  body: "Open to AI Product Design, UX Research, and Product Design roles — and always up for a conversation about human-AI interaction.",
  quote:
    "Great design turns complex technology into experiences that feel effortless.",
  socials: [
    { label: "Email", href: "mailto:balallauditha@gmail.com", handle: "balallauditha@gmail.com" }, // TODO: confirm email
    { label: "LinkedIn", href: "#", handle: "linkedin.com/in/uditha-balalla" }, // TODO: real URL
    { label: "Behance", href: "#", handle: "behance.net/udithabalalla" }, // TODO: real URL
    { label: "GitHub", href: "#", handle: "github.com/udithabalalla" }, // TODO: real URL
  ],
};
