import { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Search,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Compass,
  FileCode,
  Link2,
  BarChart2,
  Award,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/sections/CtaBanner";

const SeoAnalytics3D = dynamic(() => import("@/components/3d/SeoAnalytics3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[450px] sm:h-[550px] flex items-center justify-center">
      <div className="w-24 h-24 rounded-full border-2 border-emerald-500/20 border-t-emerald-500 animate-spin" />
    </div>
  ),
});

export const metadata: Metadata = {
  title: "SEO Services – Technical SEO, Authority Links & Organic Dominance | SOFT SOLUTION",
  description:
    "Data-backed search engine optimization: technical audits, programmatic schema architecture, high-intent keyword clustering, and high-authority editorial backlink acquisition.",
};

const SEO_SERVICES = [
  {
    title: "Deep Technical SEO Auditing",
    desc: "Crawl budget optimization, rendering fixes, schema markup, Core Web Vitals acceleration, and XML sitemap structuring.",
    icon: FileCode,
  },
  {
    title: "Transactional Keyword Clustering",
    desc: "Targeting high-intent commercial keywords that buyers search when ready to purchase, capturing qualified organic pipeline.",
    icon: Search,
  },
  {
    title: "High-Authority Editorial Backlinks",
    desc: "White-hat PR link acquisition from DR 70+ industry publications to elevate your domain authority and organic rankings.",
    icon: Link2,
  },
  {
    title: "On-Page Semantic Optimization",
    desc: "Natural Language Processing (NLP) content optimization, heading structure refinement, and internal linking graph architecture.",
    icon: Compass,
  },
  {
    title: "Local & Regional SEO Domination",
    desc: "Google Business Profile optimization, local citation building, and geo-targeted landing pages capturing local markets.",
    icon: Award,
  },
  {
    title: "Transparent Executive Reporting",
    desc: "Live Google Search Console and rank tracking dashboards with weekly keyword movements and revenue attribution.",
    icon: BarChart2,
  },
];

export default function SeoPage() {
  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14] text-white">
      {/* Hero with 3D SEO Analytics */}
      <section className="relative py-12 sm:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#111C2E] border border-emerald-500/30 text-xs font-mono text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                <Search className="w-3.5 h-3.5" />
                <span>ORGANIC SEARCH AUTHORITY &amp; SEO ARCHITECTURE</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-tight">
                Dominate Google Rankings with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-[#8B5CF6] to-[#06B6D4]">
                  Mathematical SEO.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#A0AEC0] font-sans leading-relaxed">
                Organic search is the highest compounding asset your business can own. We execute technical site fixes, programmatic schema, and tier-one authority link acquisition to place you #1 on Google.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
                <Link
                  href="/contact?service=seo"
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] transition-all text-center flex items-center justify-center space-x-2"
                >
                  <span>Request Free SEO Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="px-8 py-3.5 rounded-xl bg-[#111C2E] border border-white/10 text-white font-semibold text-sm hover:bg-[#1a283e] hover:border-emerald-500/40 shadow-sm transition-all text-center"
                >
                  <span>View SEO Case Studies</span>
                </Link>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap gap-4 text-xs font-mono text-gray-400">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>White-Hat Only Guarantee</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Core Web Vitals Pass</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>No Spam Links</span>
                </span>
              </div>
            </div>

            {/* Right 3D SEO Curve */}
            <div className="lg:col-span-6 relative">
              <SeoAnalytics3D />
              <div className="text-center -mt-6">
                <span className="text-[11px] font-mono text-gray-400 bg-[#0B1220]/90 px-3 py-1 rounded-full border border-white/10 shadow-sm backdrop-blur-md">
                  Interactive 3D Organic Curve &bull; Drag to rotate
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="END-TO-END SEARCH OPTIMIZATION"
            title="Engineered for"
            highlight="Lasting Search Dominance"
            description="We avoid superficial keyword stuffing and focus on deep technical foundations, crawl efficiency, and authority building."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {SEO_SERVICES.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-emerald-500/50 transition-all duration-300 shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(16,185,129,0.3)] backdrop-blur-xl group"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-display text-white group-hover:text-emerald-400 transition-colors mb-2">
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
        title="Ready to Capture High-Intent"
        highlight="Organic Search Traffic?"
        subtitle="Claim your comprehensive technical SEO audit and competitive keyword gap analysis."
        primaryBtnText="Get Free SEO Audit"
        primaryBtnHref="/contact?service=seo"
      />
    </div>
  );
}
