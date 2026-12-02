import { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Figma,
  Layers,
  Sparkles,
  Users,
  Eye,
  CheckCircle2,
  ArrowRight,
  Palette,
  Laptop,
  Smartphone,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/sections/CtaBanner";

const UiUxCanvas3D = dynamic(() => import("@/components/3d/UiUxCanvas3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[450px] sm:h-[550px] flex items-center justify-center">
      <div className="w-24 h-24 rounded-full border-2 border-[#635BFF]/20 border-t-[#635BFF] animate-spin" />
    </div>
  ),
});

export const metadata: Metadata = {
  title: "UI/UX Design – Design Systems, Figma Prototypes & Product UX | SOFT SOLUTION",
  description:
    "Human-centric UI/UX design: scalable design systems, interactive Figma prototypes, cognitive user research, and accessible WCAG 2.1 AA interfaces.",
};

const DESIGN_CAPABILITIES = [
  {
    title: "Design Systems & Token Architecture",
    desc: "Modular component libraries, atomic tokens, and dark/light mode variants that accelerate developer handoff by 3x.",
    icon: Layers,
  },
  {
    title: "Interactive High-Fidelity Prototypes",
    desc: "Clickable, animated prototypes built in Figma that test user flows and validate assumptions prior to writing code.",
    icon: Figma,
  },
  {
    title: "SaaS & Web App Product Design",
    desc: "Complex data dashboards, telemetry interfaces, and multi-tenant workflows simplified into intuitive visual hierarchies.",
    icon: Laptop,
  },
  {
    title: "Mobile App UI/UX (iOS & Android)",
    desc: "Native Apple Human Interface and Google Material 3 guidelines combined with bespoke micro-interactions and tactile delight.",
    icon: Smartphone,
  },
  {
    title: "User Research & Cognitive Usability",
    desc: "User interviews, heatmapping audits, heuristic evaluations, and usability testing that eliminate friction and drop-offs.",
    icon: Users,
  },
  {
    title: "WCAG 2.1 AA Accessibility Standards",
    desc: "Color contrast testing, screen reader aria attributes, and keyboard navigation compliance ensuring universal inclusivity.",
    icon: Eye,
  },
];

export default function UiUxDesignPage() {
  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14] text-white">
      {/* Hero with 3D UI/UX Canvas */}
      <section className="relative py-12 sm:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#8B5CF6]/10 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#111C2E] border border-[#8B5CF6]/30 text-xs font-mono text-[#A78BFA] shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                <Palette className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>HUMAN-CENTRIC PRODUCT &amp; UI/UX DESIGN</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-tight">
                Design Systems That Captivate,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
                  Delight &amp; Convert.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#A0AEC0] font-sans leading-relaxed">
                Great design is not just visual decoration—it is the psychology of user action. We craft emotionally engaging digital experiences grounded in cognitive research and flawless execution.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
                <Link
                  href="/contact?service=ui-ux-design"
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] transition-all text-center flex items-center justify-center space-x-2"
                >
                  <span>Commission a Design Sprint</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="px-8 py-3.5 rounded-xl bg-[#111C2E] border border-white/10 text-white font-semibold text-sm hover:bg-[#1a283e] hover:border-[#8B5CF6]/40 shadow-sm transition-all text-center"
                >
                  <span>View Design Case Studies</span>
                </Link>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap gap-4 text-xs font-mono text-gray-400">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Figma Auto-Layout &amp; Tokens</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>WCAG 2.1 AA Compliant</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Interactive Micro-Interactions</span>
                </span>
              </div>
            </div>

            {/* Right 3D Design Canvas */}
            <div className="lg:col-span-6 relative">
              <UiUxCanvas3D />
              <div className="text-center -mt-6">
                <span className="text-[11px] font-mono text-gray-400 bg-[#0B1220]/90 px-3 py-1 rounded-full border border-white/10 shadow-sm backdrop-blur-md">
                  Interactive 3D Figma Canvas &bull; Drag to rotate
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
            badge="OUR DESIGN DISCIPLINE"
            title="Full-Spectrum Product"
            highlight="Design Capabilities"
            description="From initial empathy sketches and user interviews to comprehensive production Figma component libraries."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {DESIGN_CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-[#8B5CF6]/50 transition-all duration-300 shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(139,92,246,0.3)] backdrop-blur-xl group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center text-[#A78BFA] mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-display text-white group-hover:text-[#A78BFA] transition-colors mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-[#A0AEC0] font-sans leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        title="Ready to Transform Your"
        highlight="Product Experience?"
        subtitle="Book a design consultation with our Creative Director to review your current interface and identify conversion friction."
        primaryBtnText="Book Design Consultation"
        primaryBtnHref="/contact?service=ui-ux-design"
      />
    </div>
  );
}
