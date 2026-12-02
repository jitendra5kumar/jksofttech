export interface NavItem {
  name: string;
  href: string;
  hasDropdown?: boolean;
}

export const NAV_LINKS: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Contact", href: "/contact" },
];

export const SERVICE_CATEGORIES = [
  {
    category: "Engineering & Development",
    items: [
      {
        title: "Website Development",
        href: "/services/web-development",
        desc: "Custom high-speed websites, Next.js corporate portals, and landing pages.",
        icon: "Globe",
      },
      {
        title: "Mobile App Development",
        href: "/services/mobile-app-development",
        desc: "Native iOS, Android & cross-platform React Native apps.",
        icon: "Smartphone",
      },
      {
        title: "Web Applications",
        href: "/services#web-app",
        desc: "Scalable cloud SaaS architectures and enterprise web systems.",
        icon: "Layers",
      },
      {
        title: "Software Development",
        href: "/services#software-dev",
        desc: "Custom backend microservices, robust APIs, and distributed logic.",
        icon: "Code2",
      },
      {
        title: "E-Commerce Solutions",
        href: "/services#ecommerce",
        desc: "High-converting online stores, headless Shopify, and payment gateways.",
        icon: "ShoppingCart",
      },
      {
        title: "Website Maintenance & Support",
        href: "/services#maintenance",
        desc: "24/7 uptime monitoring, security patching, and ongoing performance tuning.",
        icon: "ShieldCheck",
      },
    ],
  },
  {
    category: "Design, Growth & Innovation",
    items: [
      {
        title: "UI/UX Design",
        href: "/services/ui-ux-design",
        desc: "User research, Figma interactive prototypes, and design systems.",
        icon: "Figma",
      },
      {
        title: "Digital Marketing",
        href: "/services/digital-marketing",
        desc: "Performance marketing, Google & Meta Ads, and automated funnels.",
        icon: "TrendingUp",
      },
      {
        title: "SEO Services",
        href: "/services/seo",
        desc: "Technical SEO audits, keyword rankings, and authority link acquisition.",
        icon: "Search",
      },
      {
        title: "Social Media Marketing",
        href: "/services#social-media",
        desc: "Brand presence, viral content strategies, and audience engagement.",
        icon: "Share2",
      },
      {
        title: "Branding & Identity",
        href: "/services#branding",
        desc: "Brand guidelines, logos, visual language, and 3D motion assets.",
        icon: "Sparkles",
      },
      {
        title: "AI Integration & Automation",
        href: "/services#ai-integration",
        desc: "Custom LLM integrations, intelligent workflow bots, and smart analytics.",
        icon: "Cpu",
      },
    ],
  },
];
