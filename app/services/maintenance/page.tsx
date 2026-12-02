import { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ShieldCheck,
  Clock,
  Zap,
  Activity,
  CheckCircle2,
  ArrowRight,
  Database,
  Flame,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/sections/CtaBanner";

const SecurityShield3D = dynamic(() => import("@/components/3d/SecurityShield3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[450px] sm:h-[550px] flex items-center justify-center">
      <div className="w-24 h-24 rounded-full border-2 border-emerald-500/20 border-t-emerald-500 animate-spin" />
    </div>
  ),
});

export const metadata: Metadata = {
  title: "Website Maintenance & Support – 24/7 SLA Uptime & Security Defenses | SOFT SOLUTION",
  description:
    "Mission-critical website maintenance and ongoing SLA support: 24/7 uptime monitoring, daily encrypted cloud backups, security patching, and continuous performance tuning.",
};

const MAINTENANCE_FEATURES = [
  {
    title: "24/7/365 Automated Uptime Telemetry",
    desc: "Heartbeat health checks every 60 seconds from 20 global nodes with instant engineer escalation if response times exceed threshold.",
    icon: Activity,
  },
  {
    title: "Daily Encrypted Cloud Backups",
    desc: "Automated daily snapshots of databases and static media stored in isolated encrypted cloud vaults with 1-click disaster recovery.",
    icon: Database,
  },
  {
    title: "Proactive Security & Patch Management",
    desc: "Weekly dependency audits, zero-day CVE vulnerability patching, SSL renewal automation, and firewall rule tuning.",
    icon: ShieldCheck,
  },
  {
    title: "Monthly Core Web Vitals Audits",
    desc: "Continuous performance audits ensuring your platform maintains 95+ PageSpeed scores, zero layout shifts, and fast edge caching.",
    icon: Zap,
  },
  {
    title: "Dedicated Monthly Developer Hours",
    desc: "Use your allocated monthly engineering hours for new feature requests, design tweaks, and conversion rate A/B experiments.",
    icon: Clock,
  },
  {
    title: "Emergency 15-Minute SLA Incident Response",
    desc: "Direct Slack/Teams hotline to senior DevOps and software architects for immediate crisis resolution.",
    icon: Flame,
  },
];

export default function MaintenancePage() {
  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14] text-white">
      {/* Hero with 3D Security Shield */}
      <section className="relative py-12 sm:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#111C2E] border border-emerald-500/30 text-xs font-mono text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>MISSION-CRITICAL INFRASTRUCTURE DEFENSE</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-tight">
                Continuous Uptime &amp; SLA Support Built for{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-[#8B5CF6] to-[#06B6D4]">
                  Zero Downtime.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#A0AEC0] font-sans leading-relaxed">
                Your web platform is a living revenue asset that requires dedicated nurturing. Our senior DevOps engineers provide 24/7 uptime monitoring, proactive security updates, and instant emergency resolution.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
                <Link
                  href="/contact?service=maintenance"
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] transition-all text-center flex items-center justify-center space-x-2"
                >
                  <span>Select Maintenance Plan</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-3.5 rounded-xl bg-[#111C2E] border border-white/10 text-white font-semibold text-sm hover:bg-[#1a283e] hover:border-emerald-500/40 shadow-sm transition-all text-center"
                >
                  <span>Request Emergency Support</span>
                </Link>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap gap-4 text-xs font-mono text-gray-400">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>99.99% Uptime Guarantee</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>15-Minute Emergency SLA</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Automated Encrypted Backups</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <SecurityShield3D />
              <div className="text-center -mt-6">
                <span className="text-[11px] font-mono text-gray-400 bg-[#0B1220]/90 px-3 py-1 rounded-full border border-white/10 shadow-sm backdrop-blur-md">
                  Interactive 3D Security Shield &bull; Drag to rotate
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
            badge="MAINTENANCE CAPABILITIES"
            title="Complete Platform"
            highlight="Protection & Tuning"
            description="We ensure your website never goes offline, stays secure from vulnerabilities, and consistently runs at peak speed."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {MAINTENANCE_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-emerald-500/50 transition-all duration-300 shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(16,185,129,0.3)] backdrop-blur-xl group"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-display text-white group-hover:text-emerald-400 transition-colors mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-[#A0AEC0] font-sans leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        title="Ready to Secure 24/7 Priority"
        highlight="Maintenance & Peace of Mind?"
        subtitle="Protect your core digital revenue channels with our dedicated SLA engineering retainers."
        primaryBtnText="Initiate Maintenance Retainer"
        primaryBtnHref="/contact?service=maintenance"
      />
    </div>
  );
}
