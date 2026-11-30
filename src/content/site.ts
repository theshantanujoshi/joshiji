export const site = {
  name: "Shantanu Joshi",
  shortName: "SJ",
  url: "https://www.shantanu.lol",
  description:
    "Shantanu Joshi is an AI and data science undergraduate at IIT Jodhpur building agent systems, developer tools, and interfaces that keep people in control.",
  location: "Lucknow, India",
  timeZone: "Asia/Kolkata",
  email: "shanjoshi39@gmail.com",
  phone: "+91 9936328758",
  phoneHref: "tel:+919936328758",
  resume:
    "https://drive.google.com/file/d/1QVm3ZHktfZwsgoRtkja6K3GVK2eKlz7_/view?usp=sharing",
  calendly: "https://calendly.com/theshantanujoshi",
  socials: [
    {
      label: "GitHub",
      handle: "@theshantanujoshi",
      href: "https://github.com/theshantanujoshi",
    },
    {
      label: "LinkedIn",
      handle: "/in/theshantanujoshi",
      href: "https://www.linkedin.com/in/theshantanujoshi/",
    },
    {
      label: "X",
      handle: "@okayjoshiji",
      href: "https://x.com/okayjoshiji",
    },
    {
      label: "Substack",
      handle: "okayjoshiji.substack.com",
      href: "https://okayjoshiji.substack.com",
    },
    {
      label: "Instagram",
      handle: "@ashanthumain",
      href: "https://instagram.com/ashanthumain",
    },
  ],
  discord: "ashanthumain",
  navigation: [
  { label: "Index", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Notes", href: "/notes" },
  { label: "Contact", href: "/contact" },
  ],
  interests: [
    "English literature",
    "Design",
    "Football",
    "History of computing",
    "Science-fiction",
    "Music",
  ],
  capabilities: [
    "AI and agent systems",
    "Data science and analytics",
    "Python and machine learning",
    "React and Next.js",
    "TypeScript",
    "Quantitative reasoning",
    "Technical writing",
    "Narrative architecture",
  ],
} as const;

export const now = [
  {
    label: "Building",
    value: "Agent tooling and small, self-owned software",
  },
  {
    label: "Leading",
    value: "Social media and technical storytelling at AWS Student Builder Group, IIT Jodhpur",
  },
  {
    label: "Running",
    value: "Ground operations for bits&bytes Foundation",
  },
  {
    label: "Study",
    value: "BS Artificial Intelligence & Data Science, IIT Jodhpur",
  },
] as const;

export type Experience = {
  organization: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  points: string[];
  stack?: string[];
};

export const experience: Experience[] = [
  {
    organization: "AWS Student Builder Group, IIT Jodhpur",
    role: "Social Media Co-Lead",
    period: "Aug 2026 — Present",
    location: "Hybrid",
    summary:
      "Co-leading digital communications and campaign strategy across the group's official platforms.",
    points: [
      "Executing technical storytelling initiatives around community projects, workshops, and technical updates.",
      "Collaborating with design and content teams to keep a cohesive visual and narrative identity across touchpoints.",
      "Directing content planning, campaign coordination, and live event coverage to support a builder-first technical community.",
    ],
    stack: ["Community", "Technical storytelling", "Campaign strategy"],
  },
  {
    organization: "bits&bytes Foundation",
    role: "Head of Ground Operations",
    period: "May 2026 — Present",
    location: "Lucknow, India",
    summary:
      "Leading ground logistics and event operations for a student developer collective.",
    points: [
      "Directed end-to-end logistics for five major events with a cross-functional team of 100+ members.",
      "Translated high-level plans into operational workflows and managed execution across multiple teams.",
      "Stayed accountable for delivery milestones and on-ground requirements.",
    ],
    stack: ["Operations", "Event logistics", "Cross-functional leadership"],
  },
  {
    organization: "bits&bytes Foundation",
    role: "Creative Contributor & Content Writer",
    period: "Apr 2026 — May 2026",
    location: "Lucknow, India",
    summary:
      "Worked on the narrative and communication architecture for a 1,500+ student developer collective.",
    points: [
      "Translated complex AI and technical concepts into clear, high-impact content.",
      "Wrote for a community that values builders over spectators.",
    ],
    stack: ["Writing", "Brand strategy", "Technical communication"],
  },
  {
    organization: "XFRUS AI",
    role: "Web Engineer",
    period: "Jul 2025 — Nov 2025",
    summary:
      "Led product management and frontend engineering for a post-incident cybercrime support system.",
    points: [
      "Built secure interfaces for recovery workflows and helped take the MVP to production.",
      "Ran user acceptance testing for high-pressure recovery scenarios.",
    ],
    stack: ["Frontend engineering", "Product management", "UAT"],
  },
  {
    organization: "Tata Group",
    role: "Generative AI Engineer Intern",
    period: "Jul 2025 — Aug 2025",
    summary:
      "Worked on risk analytics and agentic collections strategy in a financial-services simulation.",
    points: [
      "Performed exploratory data analysis and built delinquency predictive frameworks.",
      "Designed an automated collections strategy with attention to operational and ethical constraints.",
    ],
    stack: ["Generative AI", "EDA", "Risk analytics"],
  },
];

export const education = [
  {
    institution: "Indian Institute of Technology, Jodhpur",
    qualification: "BS, Artificial Intelligence & Data Science",
    period: "Aug 2024 — Aug 2028",
    detail:
      "Coursework includes foundations of data science, linear algebra and calculus, probability and statistics, programming and data structures, fundamentals of AI and ML, and ethics and governance in AI.",
  },
  {
    institution: "RLBMSSC, Lucknow",
    qualification: "High School and Intermediate",
    period: "Apr 2020 — May 2024",
    detail: "Completed school education in Lucknow.",
  },
] as const;

export const certifications = [
  { name: "Notion Essentials Badge", issuer: "Notion", date: "Jun 2026" },
  { name: "Prompt Design in Vertex AI", issuer: "Google", date: "Jun 2026" },
  { name: "Introduction to Responsible AI", issuer: "Google", date: "May 2026" },
  { name: "Introduction to Large Language Models", issuer: "Google", date: "May 2026" },
  { name: "Introduction to Generative AI", issuer: "Google", date: "May 2026" },
  { name: "Pandas", issuer: "Kaggle", date: "Dec 2025" },
  { name: "Python", issuer: "Kaggle", date: "Dec 2025" },
  { name: "Analytics", issuer: "Google", date: "Jul 2025" },
  { name: "Campaign Manager 360", issuer: "Google", date: "Jul 2025" },
] as const;
