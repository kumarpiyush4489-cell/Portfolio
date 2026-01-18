import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  name: "PIYUSH KUMAR",
  location: "Mahoba, Uttar Pradesh",
  contact: "+91-9120825870",
  email: "kumarpiyush11218@gmail.com",
  education: {
    degree: "B.Com",
    institution: "Bundelkhand University, Jhansi",
    year: "2026 (Exp)",
    performance: "5th Sem"
  },
  experience: [
    {
      role: "Client Advisory Associate (Freelance)",
      company: "Remote",
      period: "Mar 2019 - Dec 2021",
      points: [
        "Coordinated with 100+ clients to capture requirements.",
        "Maintained Excel-based trackers and MIS reports.",
        "Assisted in documentation and data validation.",
        "Resolved routine issues and escalated exceptions."
      ]
    },
    {
      role: "Market Research Analyst",
      company: "Self-Employed",
      period: "Jan 2022 - Nov 2024",
      points: [
        "Analyzed large datasets for operational decision-making.",
        "Prepared structured reports using Excel.",
        "Ensured data accuracy and validation.",
        "Supported process improvement initiatives."
      ]
    }
  ],
  projects: [
    {
      title: "AI Customer Review Decision Analyzer",
      subtitle: "B2B SaaS Product Case Study",
      description: [
        "Designed AI-powered SaaS to convert unstructured reviews into priorities.",
        "Developed 'Decision Confidence' metric using clustering & severity data.",
        "Reduced analysis time and increased roadmap accuracy."
      ]
    },
    {
      title: "AI Feature Prioritization Copilot",
      subtitle: "Internal Tool & SaaS Strategy",
      description: [
        "Built AI copilot to assist product teams in prioritizing features.",
        "Implemented RICE-based framework enhanced by AI reasoning."
      ]
    }
  ],
  skills: {
    product: "Procurement Ops, SOP Adherence, Compliance Support",
    data: "Advanced Excel (MIS, Trackers), Data Validation, Metrics",
    technical: "Stakeholder Coordination, Problem Solving"
  },
  certifications: [
    "Product Management & AI PM (IBM, In Progress)",
    "Generative AI for Data-Driven Decision Making (IIM Mumbai)",
    "Google Data Analytics Professional Certificate",
    "Excel Skills for Business (Macquarie University)"
  ]
};

// Colors matching a sunset/synthwave vibe similar to the video
export const COLORS = {
  primary: "#ff6b6b", // Coral/Red
  secondary: "#4ecdc4", // Teal/Cyan
  accent: "#ffe66d", // Yellow
  background: "#1a1a2e", // Deep Blue
  text: "#ffffff"
};