import { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Sparkles,
  Palette,
  Compass,
  Layers,
  Award,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Shapes,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/sections/CtaBanner";

const BrandingGeometry3D = dynamic(
  () => import("@/components/3d/BrandingGeometry3D"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[450px] sm:h-[550px] flex items-center justify-center">
        <div className="w-24 h-24 rounded-full border-2 border-[#635BFF]/20 border-t-[#635BFF] animate-spin" />
      </div>
    ),
  }
);

export const metadata: Metadata = {
  title: "Branding & Graphic Design – Visual Identity & Brand Systems | SOFT SOLUTION",
  description:
    "End-to-end brand identity engineering: bespoke logos, comprehensive brand guidelines, typography systems, 3D brand assets, and collateral packaging.",
};

const BRANDING_SERVICES = [
  {
    title: "Comprehensive Visual Identity",
    desc: "Memorable logo systems, responsive mark variants, geometric lockups, and favicon families that establish instant brand recognition.",
    icon: Shapes,
  },
  {
    title: "Brand Strategy & Positioning",
    desc: "Market landscape auditing, audience persona development, tone-of-voice frameworks, and core messaging pillars.",
    icon: Compass,
  },
  {
    title: "Modular Typography & Color Systems",
    desc: "Curated type scales, cross-platform font licenses, accessible color palettes, and contrast-verified digital tokens.",
    icon: Palette,
  },
  {
    title: "Production Brand Guidelines Book",
    desc: "Comprehensive 80+ page brand specification books covering logo usage, spacing rules, photography direction, and bad practices.",
    icon: Layers,
  },
  {
    title: "3D Brand Assets & Motion Language",
    desc: "Three-dimensional brand emblems, animated logo reveals, kinetic typography loops, and UI micro-asset libraries.",
    icon: Sparkles,
  },
  {
    title: "Packaging & Collateral Design",
    desc: "Physical and digital collateral design: premium business cards, pitch deck templates, social media kits, and merchandise styling.",
    icon: Award,
  },
];

export default function BrandingPage() {
  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14] text-white">
      {/* Hero with 3D Branding Geometry */}
      <section className="relative py-12 sm:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#111C2E] border border-[#8B5CF6]/30 text-xs font-mono text-[#A78BFA] shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                <Palette className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>STRATEGIC BRAND IDENTITY &amp; GRAPHIC SYSTEMS</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-tight">
                Iconic Brand Identities Built for{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
                  Lasting Resonance.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#A0AEC0] font-sans leading-relaxed">
                A brand is more than just a logo—it is the unspoken emotional signature of your company. We sculpt distinctive visual identities, typography systems, and motion guidelines that command enterprise authority.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
                <Link
                  href="/contact?service=branding"
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] transition-all text-center flex items-center justify-center space-x-2"
                >
                  <span>Build Your Brand Identity</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="px-8 py-3.5 rounded-xl bg-[#111C2E] border border-white/10 text-white font-semibold text-sm hover:bg-[#1a283e] hover:border-[#8B5CF6]/40 shadow-sm transition-all text-center"
                >
                  <span>View Identity Case Studies</span>
                </Link>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap gap-4 text-xs font-mono text-gray-400">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Full Vector &amp; 3D Source Files</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>80+ Page Guidelines Manual</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Complete Trademark Handover</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <BrandingGeometry3D />
              <div className="text-center -mt-6">
                <span className="text-[11px] font-mono text-gray-400 bg-[#0B1220]/90 px-3 py-1 rounded-full border border-white/10 shadow-sm backdrop-blur-md">
                  Interactive 3D Identity Sculpture &bull; Drag to rotate
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 bg-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="BRANDING CAPABILITIES"
            title="Complete Visual &"
            highlight="Strategic Architecture"
            description="We build comprehensive brand ecosystems designed to stand out across all physical and digital touchpoints."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {BRANDING_SERVICES.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-[#8B5CF6]/50 transition-all duration-300 shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(139,92,246,0.3)] backdrop-blur-xl group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center text-[#A78BFA] mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-display text-white group-hover:text-[#A78BFA] transition-colors mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-[#A0AEC0] font-sans leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        title="Ready to Build an Unforgettable"
        highlight="Brand Presence?"
        subtitle="Schedule a brand discovery session with our Design Director."
        primaryBtnText="Initiate Brand Discovery"
        primaryBtnHref="/contact?service=branding"
      />
    </div>
  );
}
