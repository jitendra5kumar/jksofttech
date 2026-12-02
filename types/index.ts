export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  shortDesc: string;
  category: "development" | "marketing" | "design" | "innovation";
  iconName: string;
  features: string[];
  technologies: string[];
  benefits: string[];
  color: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: "Websites" | "Web Applications" | "Mobile Applications" | "E-commerce" | "Branding";
  client: string;
  year: string;
  description: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  image: string;
  demoUrl?: string;
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  projectType: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  duration: string;
}

export interface TeamMember {
  name: string;
  role: string;
  specialty: string;
  bio: string;
  avatar: string;
}

export interface QuoteFormData {
  service: string;
  projectType: string;
  budget: string;
  timeline: string;
  projectName: string;
  projectDescription: string;
  featuresNeeded: string[];
  fullName: string;
  email: string;
  phone: string;
  company: string;
}
