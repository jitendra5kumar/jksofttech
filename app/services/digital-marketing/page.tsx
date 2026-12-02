import { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  TrendingUp,
  Target,
  BarChart3,
  DollarSign,
  Share2,
  Mail,
  Zap,
  ArrowRight,
  CheckCircle2,
  PieChart,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/sections/CtaBanner";

const MarketingDashboard3D = dynamic(
  () => import("@/components/3d/MarketingDashboard3D"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[450px] sm:h-[550px] flex items-center justify-center">
        <div className="w-24 h-24 rounded-full border-2 border-[#00B8D9]/20 border-t-[#00B8D9] animate-spin" />
      </div>
    ),
  }
);

export const metadata: Metadata = {
  title: "Digital Marketing – Performance Media, Google Ads & Growth Funnels | SOFT SOLUTION",
  description:
    "Data-driven digital marketing: paid acquisition across Google Ads, Meta, LinkedIn, conversion rate optimization (CRO), automated email flows, and predictive attribution.",
};

const MARKETING_SERVICES = [
  {
    title: "Algorithmic Paid Search (Google Ads)",
    desc: "Target high-intent transactional search queries with automated smart bidding and negative keyword sculpting to maximize ROAS.",
    icon: DollarSign,
  },
  {
    title: "Paid Social Growth (Meta, TikTok, LinkedIn)",
    desc: "High-impact kinetic video creatives and predictive lookalike audience modeling designed to lower customer acquisition costs.",
    icon: Share2,
  },
  {
    title: "Conversion Rate Optimization (CRO)",
    desc: "Rigorous split A/B testing, user behavior heatmapping, and checkout funnel optimization that turns existing traffic into paying clients.",
    icon: Target,
  },
  {
    title: "Automated Lifecycle & Email Marketing",
    desc: "Klaviyo and HubSpot marketing automation flows delivering behavioral drip series, cart abandonment recovery, and recurring upsells.",
    icon: Mail,
  },
  {
    title: "B2B Account-Based Marketing (ABM)",
    desc: "Multi-touch hyper-targeted campaigns engaging key decision-makers across enterprise prospect lists.",
    icon: Zap,
  },
  {
    title: "Unified Analytics & Attribution Modeling",
    desc: "Server-side tracking, Google Analytics 4 event schemas, and custom executive reporting dashboards eliminating guesswork.",
    icon: BarChart3,
  },
];

export default function DigitalMarketingPage() {
  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14] text-white">
      {/* Hero with 3D Marketing Dashboard */}
      <section className="relative py-12 sm:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#06B6D4]/10 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#111C2E] border border-[#06B6D4]/30 text-xs font-mono text-[#22D3EE] shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                <TrendingUp className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>PERFORMANCE MARKETING &amp; PIPELINE ENGINES</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-tight">
                Data-Driven Marketing Engineered for{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
                  Exponential ROI.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#A0AEC0] font-sans leading-relaxed">
                We combine algorithmic media buying, behavioural psychology, and conversion-engineered landing pages to generate high-intent enterprise pipeline.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
                <Link
                  href="/contact?service=digital-marketing"
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] transition-all text-center flex items-center justify-center space-x-2"
                >
                  <span>Scale Your Marketing</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="px-8 py-3.5 rounded-xl bg-[#111C2E] border border-white/10 text-white font-semibold text-sm hover:bg-[#1a283e] hover:border-[#06B6D4]/40 shadow-sm transition-all text-center"
                >
                  <span>View Campaign Case Studies</span>
                </Link>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap gap-4 text-xs font-mono text-gray-400">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>4.8x Average Client ROAS</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Server-Side CAPI Tracking</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Zero Ad Spend Waste</span>
                </span>
              </div>
            </div>

            {/* Right 3D Dashboard */}
            <div className="lg:col-span-6 relative">
              <MarketingDashboard3D />
              <div className="text-center -mt-6">
                <span className="text-[11px] font-mono text-gray-400 bg-[#0B1220]/90 px-3 py-1 rounded-full border border-white/10 shadow-sm backdrop-blur-md">
                  Interactive 3D Telemetry &bull; Drag to rotate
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
            badge="MULTI-CHANNEL MEDIA STRATEGY"
            title="Complete Growth Marketing"
            highlight="Arsenal"
            description="We build full-funnel systems that capture attention, nurture intent, and convert prospects into high-LTV customers."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {MARKETING_SERVICES.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-[#06B6D4]/50 transition-all duration-300 shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(6,182,212,0.3)] backdrop-blur-xl group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#06B6D4]/15 border border-[#06B6D4]/30 flex items-center justify-center text-[#22D3EE] mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-display text-white group-hover:text-[#22D3EE] transition-colors mb-2">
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
        title="Ready to Supercharge Your"
        highlight="Customer Acquisition?"
        subtitle="Get a complimentary audit of your paid ad accounts, conversion funnels, and tracking setup."
        primaryBtnText="Request Free Marketing Audit"
        primaryBtnHref="/contact?service=digital-marketing"
      />
    </div>
  );
}
