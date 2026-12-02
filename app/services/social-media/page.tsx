import { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Share2,
  Video,
  Users,
  Flame,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/sections/CtaBanner";

const SocialNetwork3D = dynamic(() => import("@/components/3d/SocialNetwork3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[450px] sm:h-[550px] flex items-center justify-center">
      <div className="w-24 h-24 rounded-full border-2 border-[#00B8D9]/20 border-t-[#00B8D9] animate-spin" />
    </div>
  ),
});

export const metadata: Metadata = {
  title: "Social Media Marketing – Viral Content, Community & Inbound Leads | SOFT SOLUTION",
  description:
    "Organic and amplified social media growth: short-form video production, viral narrative funnels, influencer syndication, and community lead generation.",
};

const SOCIAL_SERVICES = [
  {
    title: "Viral Short-Form Content (Reels, TikTok, Shorts)",
    desc: "Scripting, motion graphics, and high-retention video editing that generate millions of organic impressions each month.",
    icon: Video,
  },
  {
    title: "Executive Personal Branding (LinkedIn & X)",
    desc: "Position your C-suite as definitive thought leaders in your industry through high-engagement analytical carousels and essays.",
    icon: Users,
  },
  {
    title: "Influencer Co-Marketing & Amplification",
    desc: "Vetted creator partnerships with contractual ROI deliverables and white-labeled paid ad amplification rights.",
    icon: Flame,
  },
  {
    title: "Direct-Message Lead Funnels",
    desc: "Turn passive social comments and profile visits into qualified sales opportunities with automated conversational routing.",
    icon: MessageCircle,
  },
  {
    title: "Community Moderation & Sentiment Tracking",
    desc: "24/7 engagement, comment moderation, brand defense, and real-time social sentiment reporting.",
    icon: Share2,
  },
  {
    title: "Multi-Platform Growth Telemetry",
    desc: "Cross-platform analytics dashboards tracking follower velocity, engagement ratios, and attribution to pipeline revenue.",
    icon: TrendingUp,
  },
];

export default function SocialMediaPage() {
  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14] text-white">
      {/* Hero with 3D Social Network */}
      <section className="relative py-12 sm:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#111C2E] border border-[#06B6D4]/30 text-xs font-mono text-[#22D3EE] shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                <Share2 className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>VIRAL SOCIAL STRATEGY &amp; INBOUND PIPELINE</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-tight">
                Turn Attention into Customers with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
                  Magnetic Social Media.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#A0AEC0] font-sans leading-relaxed">
                We craft captivating visual narratives and high-velocity short-form content that captures attention where your buyers spend their time, converting impressions into brand advocates and sales inquiries.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
                <Link
                  href="/contact?service=social-media"
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] transition-all text-center flex items-center justify-center space-x-2"
                >
                  <span>Accelerate Social Growth</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="px-8 py-3.5 rounded-xl bg-[#111C2E] border border-white/10 text-white font-semibold text-sm hover:bg-[#1a283e] hover:border-[#06B6D4]/40 shadow-sm transition-all text-center"
                >
                  <span>View Social Campaigns</span>
                </Link>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap gap-4 text-xs font-mono text-gray-400">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>3.2M+ Monthly Reach</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Shorts, Reels &amp; TikTok</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Direct Inbound Funnels</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <SocialNetwork3D />
              <div className="text-center -mt-6">
                <span className="text-[11px] font-mono text-gray-400 bg-[#0B1220]/90 px-3 py-1 rounded-full border border-white/10 shadow-sm backdrop-blur-md">
                  Interactive 3D Social Cluster &bull; Drag to rotate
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
            badge="SOCIAL MEDIA SERVICES"
            title="Complete Growth"
            highlight="Campaign Arsenal"
            description="We build consistent organic reach and conversation engines that turn followers into high-intent buyers."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {SOCIAL_SERVICES.map((srv, idx) => {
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
        title="Ready to Explode Your Brand's"
        highlight="Organic Social Reach?"
        subtitle="Book a social media strategy audit with our content directors."
        primaryBtnText="Initiate Social Campaign"
        primaryBtnHref="/contact?service=social-media"
      />
    </div>
  );
}
