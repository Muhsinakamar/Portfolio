export type Project = {
  title: string;
  category: string;
  description: string;
  initials: string;
  image?: string;        // swap in a real screenshot: put it in public/projects/ and use "/projects/name.png"
  overview?: string;
  highlights?: string[];
  stack?: string[];
  tags?: string[];
  github?: string;       // add a real URL here to show the GitHub button
};

export const nav = ["Home", "About", "Skills", "Projects", "Education", "Achievements", "Contact"] as const;

export const roles = ["Full Stack Developer", "Python Developer", "AI Enthusiast", "Creative Problem Solver"];

export const heroChips = ["Python", "React.js", "PostgreSQL", "ASP.NET", "IoT"];

export const stats = [
  { value: 78, suffix: "%", label: "B.Sc. Computer Science" },
  { value: 81, suffix: "%", label: "M.Sc. Computer Science" },
  { value: 4, suffix: "", label: "Featured projects" },
];

export const skillGroups = [
  { title: "Programming & Development", items: ["Python", "ASP.NET", "HTML", "CSS", "React.js"] },
  { title: "Database", items: ["MySQL", "PostgreSQL"] },
  { title: "Other technologies", items: ["Internet of Things (IoT)"] },
  { title: "Tools", items: ["Adobe Photoshop", "Visual Studio", "Power BI", "Tableau", "GitHub", "Canva"] },
];

export const projects: Project[] = [
  { title: "Food Recommendation System", category: "Full Stack Development", initials: "FR", image: "/projects/food-recommendation.svg",
    description: "Recommends meals based on user preferences, dietary needs, and nutritional data.",
    overview: "A full stack application that suggests meals tailored to each person. It combines what a user likes, any dietary needs they have, and nutritional data to decide what to recommend.",
    highlights: ["Recommendations shaped by user preferences", "Takes dietary needs into account", "Uses nutritional data to guide each suggestion"] },
  { title: "Non-Invasive Anemia Screening", category: "Embedded System", initials: "AN", image: "/projects/anemia-screening.svg",
    description: "Detects anemia through physiological signal analysis without blood sampling.",
    overview: "An embedded system that screens for anemia by analysing physiological signals, so no blood sample is needed.",
    highlights: ["Detection through physiological signal analysis", "No blood sampling required", "Built as an embedded system"] },
  { title: "Medical Multi-Agent System", category: "AI / Containerized", initials: "MA", image: "/projects/medical-multi-agent.svg",
    description: "Containerized multi-agent architecture for medical triage and education.",
    overview: "An AI system where several cooperating agents work together, packaged in containers, to support medical triage and medical education.",
    highlights: ["Multi-agent architecture", "Containerized for consistent deployment", "Supports both triage and education use cases"] },
  { title: "CRM & Invoicing System", category: ".NET / React / PostgreSQL", initials: "CR", image: "/projects/crm-invoicing.svg",
    description: "A browser-based platform designed to manage customer relationships, centralize customer data, automate invoice generation, and reduce manual invoice preparation.",
    overview: "A browser-based platform that brings customer relationship management and invoicing into one place, so customer data lives centrally and invoices no longer have to be prepared by hand.",
    highlights: ["Manage customer relationships", "Centralize customer data", "Automate invoice generation", "Reduce manual invoice preparation"],
    stack: ["React.js", "ASP.NET Core (MVC / Web API)", "PostgreSQL", "ADO.NET with Npgsql"],
    tags: [".NET", "React", "PostgreSQL"] },
];

export const education = [
  { degree: "M.Sc. Computer Science", place: "Avinashilingam Institute, Coimbatore", period: "July 2025 – Present", score: "Percentage: 81%" },
  { degree: "B.Sc. Computer Science", place: "TBAK College for Women, Kilakarai", period: "August 2022 – April 2025", score: "Percentage: 78%" },
];

export const achievements = [
  { icon: "💡", title: "Internship in Prompt Engineering", org: "Thirumoolar IT Solution Pvt. Ltd." },
  { icon: "🧩", title: "Internship in Full Stack Development", org: "BigPrime" },
  { icon: "📜", title: "HTML & Java Training Certificates", org: "Spoken Tutorial" },
  { icon: "🏆", title: "Creatathon", org: "“Pulsher-Based Timing Enhanced Healthcare Precision”" },
];

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "Tamil", level: "Fluent" },
];

export const contact = {
  email: "kamarkamar1705@gmail.com",
  phone: "+91 8098000974",
  phoneHref: "tel:+918098000974",
  linkedin: "https://linkedin.com/in/muhsina-kamar-2-6046b28",
  github: "https://github.com/Muhsinakamar",
};
