import { ProcessStep } from "@/types";

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Blueprint",
    description: "We dissect your business model, target audience, competitive landscape, and technical requirements into an actionable product roadmap.",
    deliverables: ["Product Requirements Document", "Technical Architecture Spec", "User Journey Maps", "Project Timeline & Milestones"],
    duration: "Week 1 - 2",
  },
  {
    number: "02",
    title: "UI/UX & 3D Prototyping",
    description: "Crafting wireframes, bespoke design systems, 3D asset mockups, and interactive clickable prototypes to validate flow and aesthetics.",
    deliverables: ["Figma Design System", "Interactive Prototype", "Custom 3D Shaders & Assets", "User Testing Feedback"],
    duration: "Week 3 - 4",
  },
  {
    number: "03",
    title: "Agile Development",
    description: "Clean, modular code written in Next.js, React, and TypeScript with continuous integration, automated builds, and weekly sprint demos.",
    deliverables: ["Modular Frontend Code", "Secure Backend APIs", "Database Migrations", "Sprint Demo Reviews"],
    duration: "Week 5 - 8",
  },
  {
    number: "04",
    title: "Testing, QA & Core Web Vitals",
    description: "Exhaustive automated testing, cross-browser verification, accessibility compliance checks, and performance optimizations.",
    deliverables: ["95+ PageSpeed Audit", "Cross-Device QA Signoff", "Security Penetration Report", "Zero Defect Acceptance"],
    duration: "Week 9",
  },
  {
    number: "05",
    title: "Deployment & Scaling",
    description: "Zero-downtime deployment on global edge cloud infrastructure, CDN distribution, DNS setup, and live telemetry monitoring.",
    deliverables: ["Production Edge Deployment", "SSL & CDN Hardening", "Live Analytics Setup", "Staff Training & Documentation"],
    duration: "Week 10",
  },
  {
    number: "06",
    title: "Growth & Continuous Optimization",
    description: "Post-launch SEO tracking, conversion rate optimization, feature iterations, and 24/7 technical infrastructure support.",
    deliverables: ["Monthly Growth Analytics", "A/B Testing Experiments", "Continuous Security Patches", "Priority SLA Support"],
    duration: "Ongoing",
  },
];

export const TECH_STACK = [
  { name: "Next.js", category: "Frontend Framework", logo: "⚡" },
  { name: "React.js", category: "UI Library", logo: "⚛️" },
  { name: "TypeScript", category: "Language", logo: "📘" },
  { name: "Tailwind CSS", category: "Styling", logo: "🎨" },
  { name: "Three.js / R3F", category: "3D & WebGL", logo: "🌐" },
  { name: "GSAP", category: "Animation Engine", logo: "🎬" },
  { name: "Framer Motion", category: "Motion Library", logo: "✨" },
  { name: "Node.js", category: "Backend Runtime", logo: "🟢" },
  { name: "PostgreSQL", category: "Database", logo: "🐘" },
  { name: "Docker", category: "Containerization", logo: "🐳" },
  { name: "AWS Cloud", category: "Infrastructure", logo: "☁️" },
  { name: "GraphQL", category: "API Querying", logo: "📡" },
];
