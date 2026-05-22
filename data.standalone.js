// All portfolio content lives here. Exposed on window for cross-script use.

const NAV = [
  { href: "#work", label: "Work" },
  { href: "#how", label: "How I work" },
  { href: "#track", label: "Track record" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

const METRICS = [
  { value: 250000, suffix: "+", label: "STUDENTS IMPACTED", caption: "Across Microsoft-backed initiatives at Al-Azhar & Al-Galala universities.", trend: "Microsoft Egypt HQ recognition" },
  { value: 250, suffix: "+", label: "PEOPLE LED", caption: "Cross-functional volunteers across 15 shipped initiatives.", trend: "90% retention, voluntary org" },
  { value: 50, suffix: "%", label: "REVENUE GENERATED", caption: "Of total team revenue at ERTC — among 5 sellers, in 4 months.", trend: "Founder/exec sales motion" },
  { value: 15, suffix: "+", label: "USER INTERVIEWS", caption: "Legacy ops operators for CIMMS — field-grounded UX research.", trend: "End-to-end Figma prototype" },
];

const CASES = [
  {
    id: "runants",
    org: "RunAnts",
    period: "Aug 2025 – Now",
    role: "Product Manager",
    title: "Driving an agentic-AI product from segmentation to PMF",
    impactLine: "Lead the product through PMF — segmentation, validation, scalable shipping. Built the analytics, GTM, and AI-agent loops powering early growth.",
    stats: [
      { num: "0→1", lbl: "PMF MOTION" },
      { num: "5+", lbl: "PROD SURFACES" },
      { num: "AARRR", lbl: "METRICS LIVE" },
    ],
    featured: true,
    deepDive: {
      tagline: "Agentic-AI · 0→1 · Remote",
      stack: ["Linear", "Notion", "PostHog", "Figma", "Claude"],
      problem: "RunAnts needed to move beyond a working prototype into a product with a defensible position, repeatable acquisition, and reliable AI behavior — without bloating the team or roadmap.",
      actions: [
        "Owned discovery: segmented the market, validated problems with target users, narrowed the wedge.",
        "Ran agile execution end-to-end in Linear — sprints, prioritized backlog, kept design/eng/AI unblocked.",
        "Stood up AARRR analytics in PostHog from scratch; turned dashboards into weekly product decisions.",
        "Re-architected agent context structures and system prompts, cutting inconsistencies in agent output.",
        "Used Claude + Figma to prototype ideas in hours, not weeks — concept-to-validation velocity 3–5×.",
        "Shaped GTM positioning and onboarding for early users; ran acquisition experiments with the founder.",
      ],
      impact: [
        { num: "↑↑", lbl: "AGENT RELIABILITY" },
        { num: "3–5×", lbl: "PROTOTYPING SPEED" },
        { num: "live", lbl: "AARRR DASHBOARDS" },
      ],
      learnings: "When you're 0→1 with AI, your roadmap is a discovery instrument, not a delivery plan. The right move is to shorten the loop between hypothesis and signal — not to predict the path.",
    },
  },
  {
    id: "cimms",
    org: "Future of Egypt · CIMMS",
    period: "Jan 2025 – Feb 2026",
    role: "UI/UX Designer (Military Service)",
    title: "Designing an enterprise maintenance platform for a national project",
    impactLine: "Designed CIMMS end-to-end — an enterprise maintenance-tracking platform managing thousands of irrigation and water-well assets across the Future of Egypt project.",
    photo: "assets/future-of-egypt.png",
    photoAlt: "Future of Egypt national project event",
    stats: [
      { num: "1,000s", lbl: "ASSETS TRACKED" },
      { num: "15+", lbl: "USER INTERVIEWS" },
      { num: "E2E", lbl: "FIGMA PROTOTYPE" },
    ],
    deepDive: {
      tagline: "Enterprise · Field Ops · Government",
      stack: ["Figma", "User Research", "Stakeholder Mgmt"],
      problem: "Legacy maintenance workflows were paper- and Excel-based across geographically dispersed irrigation sites — operators were losing context, asset history, and accountability.",
      actions: [
        "Conducted 15+ field interviews with legacy operators to map real workflows, not assumed ones.",
        "Took the platform from rough conception → information architecture → mid-fi → polished Figma prototype.",
        "Designed for a high-friction context: gloves on, intermittent connectivity, low literacy assumptions.",
        "Aligned multiple stakeholders (operations, IT, leadership) on a single visual + interaction system.",
      ],
      impact: [
        { num: "1", lbl: "UNIFIED PLATFORM" },
        { num: "1,000s", lbl: "ASSETS" },
        { num: "0", lbl: "DESIGN DEBT" },
      ],
      learnings: "Designing for enterprise field ops means earning trust before pixels. The 15th interview taught me more about the product than the first ten combined.",
    },
  },
  {
    id: "microsoft",
    org: "Microsoft Students Program",
    period: "Oct 2022 – Nov 2023",
    role: "President",
    title: "Leading 250+ volunteers to deliver 15 initiatives — recognized at Microsoft Egypt HQ",
    impactLine: "Ran a 250-person, multi-team org that delivered 15 shipped initiatives — including a smart-campus partnership with the Microsoft Egypt Education team impacting 90,000+ students.",
    photo: "assets/alaa-workshop-audience.jpeg",
    photoAlt: "Alaa presenting workshops at Microsoft Egypt",
    stats: [
      { num: "250+", lbl: "LED" },
      { num: "90K+", lbl: "STUDENTS" },
      { num: "300", lbl: "WORKSHOPS" },
    ],
    deepDive: {
      tagline: "Leadership · Programs · Recognition",
      stack: ["Operations", "Comms", "Partnerships"],
      problem: "A volunteer-led tech program with high member churn risk, fragmented teams, and an ambition to ship at university scale alongside Microsoft.",
      actions: [
        "Built and led a cross-functional structure across 250+ volunteers — operations, content, partnerships, media.",
        "Ran the Smart Campus partnership with the Microsoft Egypt Education team across Al-Azhar & Al-Galala.",
        "Launched the 'Tri Era Series' — 300 workshops across multiple tech tracks.",
        "Grew brand reach ~50% via 'Pod.exe' podcast (6 episodes), TV interviews, and 80+ articles.",
      ],
      impact: [
        { num: "90%+", lbl: "MEMBER RETENTION" },
        { num: "100%", lbl: "HIGH-BOARD RETENTION" },
        { num: "1 of 1", lbl: "MS EGYPT HQ HONOR" },
      ],
      learnings: "Voluntary orgs are the purest test of product leadership: nobody is paid to stay. Clarity, recognition, and momentum compound — or it all falls apart.",
    },
  },
  {
    id: "ertc",
    org: "ERTC Academy",
    period: "Aug 2024 – Dec 2024",
    role: "Business Development Specialist",
    title: "Generated 50%+ of total revenue across 5 sellers in 4 months",
    impactLine: "Led founder-level sales motion and program launches; generated over half the team's total revenue while owning end-to-end launch, marketing, and sales for two programs.",
    photo: "assets/alaa-ertc-presentation.jpg",
    photoAlt: "Alaa presenting at ERTC Academy",
    stats: [
      { num: "50%+", lbl: "OF REVENUE" },
      { num: "2", lbl: "PROGRAMS LAUNCHED" },
      { num: "Exec", lbl: "BUYER LEVEL" },
    ],
    deepDive: {
      tagline: "Sales · GTM · Programs",
      stack: ["Sales", "Marketing", "GTM"],
      problem: "Two new training programs targeting founders/exec-level buyers needed launch, positioning, and direct sales motion — fast.",
      actions: [
        "Led sales conversations with founder and management-level customers; built relationships into repeat business.",
        "Owned end-to-end launch + marketing of 2 training programs.",
        "Generated over 50% of total revenue among 5 sellers — driven by qualification, narrative, and follow-through.",
      ],
      impact: [
        { num: "50%+", lbl: "REVENUE SHARE" },
        { num: "2/2", lbl: "PROGRAMS LAUNCHED" },
        { num: "Repeat", lbl: "BUSINESS WON" },
      ],
      learnings: "Selling to founders is a product role in disguise — the deals you win are the ones where you understand their roadmap better than they do.",
    },
  },
];

const TIMELINE = [
  { year: "2025–26", period: "Aug 2025 – Present", role: "Product Manager", org: "RunAnts", desc: "Leading an agentic-AI product through PMF — discovery, sprint execution, analytics, GTM, and agent reliability." },
  { year: "2025–26", period: "Jan 2025 – Feb 2026", role: "UI/UX Designer (Mandatory Service)", org: "Future of Egypt · CIMMS", desc: "Designed CIMMS end-to-end — enterprise maintenance tracking for thousands of irrigation assets, grounded in 15+ field interviews." },
  { year: "2024", period: "Sep 2024 – Dec 2024", role: "Associate Product Manager", org: "Dayrh (Part-time, Remote)", desc: "Defined MVP, business model, and positioning. Ran competitive analysis of Egypt's e-learning landscape; refined onboarding via tutor interviews." },
  { year: "2024", period: "Aug 2024 – Dec 2024", role: "Business Development Specialist", org: "ERTC Academy", desc: "Generated 50%+ of team revenue. Led launch, marketing, and sales of 2 founder/exec-level training programs." },
  { year: "2022–23", period: "Oct 2022 – Nov 2023", role: "President", org: "Microsoft Students Program", desc: "Led 250+ volunteers across 15 initiatives. Recognized at Microsoft Egypt HQ. 90,000+ students impacted via the Smart Campus partnership." },
  { year: "2020–24", period: "2020 – 2024", role: "Electrical Systems & Computer Engineering, B.Sc.", org: "Al-Azhar University, Cairo", desc: "Computer engineering foundation: OOP, data structures, algorithms, systems thinking. Bridge from engineering to product." },
];

const STACK = [
  { cat: "PRODUCT", items: ["Discovery", "PRD Writing", "User Research", "Interviews", "MVP Definition", "Roadmap Prioritization", "Usability Testing", "Stakeholder Mgmt"] },
  { cat: "EXECUTION", items: ["Linear", "Notion", "Agile · Scrum · Kanban", "Figma", "Wireframing", "Prototyping"] },
  { cat: "ANALYTICS", items: ["PostHog", "AARRR Metrics", "Experimentation", "Funnel Analysis"] },
  { cat: "AI · ENG", items: ["Claude Code", "Claude Design", "Prompt Engineering", "React / JS", "Tailwind", "Java · OOP · DS&A"] },
];

const COURSES = [
  "AI Product Management Fundamentals · HelloPM · 2026",
  "Claude Code 101: From Prompt to Product · LinkedIn · 2026",
  "Claude Cowork Everyday Productivity · LinkedIn · 2026",
  "Aha! PM Professional Certificate · Aha! · 2026",
  "Explore A Career in Product Mgmt · LinkedIn · 2026",
  "Product Discovery · Product School · 2025",
  "Project Management Pathway · LinkedIn · 2024",
  "Entrepreneurship Foundations · LinkedIn · 2023",
  "Become A Software Developer · LinkedIn · 2023",
  "AI Foundations Program · IBM Skills Build · 2021",
];

// Agent script — branching guided tour
const AGENT_SCRIPT = {
  intro: [
    "Hey 👋 I'm a tiny agent Alaa built to walk you through his portfolio.",
    "What kind of recruiter / founder are you?",
  ],
  options: [
    { id: "ai", label: "AI-first startup", reply: "Nice. Alaa's been shipping agentic-AI at RunAnts for the past 10 months — owning the full PMF motion. Want the 30-second version, or the deep-dive?", next: "drill_ai" },
    { id: "bigtech", label: "Big-tech recruiter", reply: "Got it. The fastest read on Alaa: Microsoft Egypt HQ recognized him for leading 250+ people on 15 initiatives — at the same time, he's been running modern PM craft at RunAnts (Linear, PostHog, AARRR, prompt engineering).", next: "drill_bigtech" },
    { id: "founder", label: "Founder hiring early PM", reply: "You're in luck — Alaa is precisely a 0→1 PM. At RunAnts he's the one driving discovery, sprint execution, analytics, agent reliability, and GTM input. Engineering background means he prototypes himself.", next: "drill_founder" },
    { id: "tour", label: "Just give me a tour", reply: "Cool. Scroll down for: the live metrics → 4 case studies → a Linear/PRD mock that shows how he actually works → his stack and timeline. Most useful single section?", next: "tour" },
  ],
  drill_ai: [
    { id: "agent", label: "Agent reliability work", reply: "He re-architected context structures and system prompts at RunAnts — reducing agent inconsistencies. Open the RunAnts card for the breakdown." },
    { id: "analytics", label: "Analytics & AARRR", reply: "Stood up PostHog from zero, defined AARRR end-to-end, and uses the dashboards to drive weekly product decisions." },
    { id: "speed", label: "Prototyping speed", reply: "Uses Claude + Figma to compress concept → validation by 3–5×. (Yes, the portfolio you're looking at was built this way.)" },
  ],
  drill_bigtech: [
    { id: "lead", label: "How he leads", reply: "Led 250+ volunteers with 90%+ retention and 100% high-board retention. Recognized by Microsoft Egypt's education sector lead at the HQ." },
    { id: "scale", label: "What scale he's worked at", reply: "Microsoft Students Program impacted 250K+ students; CIMMS designs cover thousands of irrigation assets nationally; ERTC generated 50%+ of team revenue." },
  ],
  drill_founder: [
    { id: "stack", label: "What's his stack?", reply: "Linear · Notion · PostHog · Figma · Claude. Engineering: React, JS, Tailwind, Java/OOP/DS&A. So he ships, not just specs." },
    { id: "gtm", label: "Can he do GTM?", reply: "Yes — at ERTC he generated 50%+ of team revenue at founder/exec-level. At RunAnts he shapes positioning + onboarding for acquisition experiments." },
  ],
  tour: [
    { id: "work", label: "Case studies", reply: "Top of the page. Click any card for the deep-dive with metrics + learnings." },
    { id: "how", label: "How I work", reply: "Section 'How I work' — Linear board + PRD mock, both pulled from his actual style." },
    { id: "track", label: "Track record", reply: "Section 'Track record' has the full timeline 2020 → today." },
  ],
};

Object.assign(window, { NAV, METRICS, CASES, TIMELINE, STACK, COURSES, AGENT_SCRIPT });
