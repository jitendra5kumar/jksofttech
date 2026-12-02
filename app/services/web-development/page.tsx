import { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Globe,
  Code2,
  Zap,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Layers,
  Sparkles,
  BarChart,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/sections/CtaBanner";

const Laptop3D = dynamic(() => import("@/components/3d/Laptop3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[450px] sm:h-[550px] flex items-center justify-center">
      <div className="w-24 h-24 rounded-full border-2 border-[#635BFF]/20 border-t-[#635BFF] animate-spin" />
    </div>
  ),
});

export const metadata: Metadata = {
  title: "Website Development – Next.js, React & 3D Web Platforms | SOFT SOLUTION",
  description:
    "Bespoke website development built with Next.js, React.js, and Three.js. Corporate websites, SaaS web portals, landing pages, and headless e-commerce.",
};

const WEB_OFFERINGS = [
  {
    title: "Next.js & React Web Apps",
    desc: "Server-side rendering (SSR), incremental static regeneration (ISR), and sub-second page loads engineered for high conversion.",
    icon: Zap,
  },
  {
    title: "Corporate & Enterprise Portals",
    desc: "Institutional web presences featuring multi-language localization, strict RBAC authorization, and SOC2 compliance.",
    icon: Globe,
  },
  {
    title: "High-Converting Landing Pages",
    desc: "Laser-focused promotional pages with interactive 3D elements, heatmapped UX, and frictionless lead generation forms.",
    icon: Sparkles,
  },
  {
    title: "Headless & Custom E-Commerce",
    desc: "Shopify Plus and Next.js commerce architectures with custom 3D product visualizers and instant 1-click checkouts.",
    icon: Layers,
  },
  {
    title: "Modern WordPress & CMS Solutions",
    desc: "Decoupled headless WordPress and Sanity CMS solutions giving marketing teams effortless visual editing without code bloat.",
    icon: Code2,
  },
  {
    title: "Core Web Vitals Optimization",
    desc: "Deep performance tuning guaranteeing 95+ PageSpeed scores, zero layout shifts, and instantaneous edge caching.",
    icon: BarChart,
  },
];

export default function WebDevelopmentPage() {
  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14] text-white">
      {/* Hero Section with Interactive 3D Laptop */}
      <section className="relative py-12 sm:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#8B5CF6]/10 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#111C2E] border border-[#8B5CF6]/30 text-xs font-mono text-[#A78BFA] shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                <Globe className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>ENTERPRISE WEB ENGINEERING</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-tight">
                High-Speed Websites Built with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
                  Next.js &amp; 3D WebGL.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#A0AEC0] font-sans leading-relaxed">
                We craft custom digital platforms that combine blistering sub-second response times, immersive 3D interactions, and enterprise-grade security.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
                <Link
                  href="/contact?service=web-development"
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] transition-all text-center flex items-center justify-center space-x-2"
                >
                  <span>Build Your Web Platform</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="px-8 py-3.5 rounded-xl bg-[#111C2E] border border-white/10 text-white font-semibold text-sm hover:bg-[#1a283e] hover:border-[#8B5CF6]/40 shadow-sm transition-all text-center"
                >
                  <span>View Web Case Studies</span>
                </Link>
              </div>

              {/* Quick specs */}
              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap gap-4 text-xs font-mono text-gray-400">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Next.js 14 App Router</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>95+ Core Web Vitals</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Three.js Visuals</span>
                </span>
              </div>
            </div>

            {/* Right Column: 3D Laptop */}
            <div className="lg:col-span-6 relative">
              <Laptop3D />
              <div className="text-center -mt-6">
                <span className="text-[11px] font-mono text-gray-400 bg-[#0B1220]/90 px-3 py-1 rounded-full border border-white/10 shadow-sm backdrop-blur-md">
                  Interactive 3D Device &bull; Drag to rotate
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offerings Grid */}
      <section className="py-24 bg-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="WEB DEVELOPMENT SERVICES"
            title="Comprehensive Solutions for"
            highlight="Every Digital Need"
            description="From boutique high-impact product landing pages to complex corporate intranets and SaaS platforms."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {WEB_OFFERINGS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-[#8B5CF6]/50 transition-all duration-300 group shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(139,92,246,0.3)] backdrop-blur-xl"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center text-[#A78BFA] mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-display text-white group-hover:text-[#A78BFA] transition-colors mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A0AEC0] font-sans leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Development Process for Web */}
      <section className="py-24 bg-[#0B1220] border-y border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="OUR WEB ARCHITECTURE PIPELINE"
            title="How We Engineer Your"
            highlight="Web Application"
            description="A rigorous technical pipeline prioritizing speed, maintainability, and clean code standards."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              {
                step: "01",
                name: "Information Architecture",
                desc: "Data models, route hierarchy, sitemaps, and server component planning.",
              },
              {
                step: "02",
                name: "Interactive 3D Prototyping",
                desc: "Figma component systems, Three.js shaders, and responsive UI choreography.",
              },
              {
                step: "03",
                name: "Next.js Full-Stack Build",
                desc: "App Router development, TypeScript types, server actions, and edge API caching.",
              },
              {
                step: "04",
                name: "Vercel Edge Deployment",
                desc: "Global CDN replication, DNS security, automated SSL, and 95+ Core Web Vitals signoff.",
              },
            ].map((p, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#111C2E] border border-white/10 shadow-[0_10px_25px_rgba(0,0,0,0.4)] space-y-3"
              >
                <div className="text-3xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]">
                  {p.step}
                </div>
                <h4 className="text-base font-bold text-white font-sans">{p.name}</h4>
                <p className="text-xs text-[#A0AEC0] leading-relaxed font-sans">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        title="Ready to Launch a World-Class"
        highlight="Next.js Website?"
        subtitle="Partner with SOFT SOLUTION to engineer a web platform that out-performs and out-converts your competition."
        primaryBtnText="Initiate Web Project"
        primaryBtnHref="/contact?service=web-development"
      />
    </div>
  );
}
