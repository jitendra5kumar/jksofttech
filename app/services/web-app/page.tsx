import { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Layers,
  Cpu,
  Database,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ArrowRight,
  Server,
  Cloud,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/sections/CtaBanner";

const CloudServer3D = dynamic(() => import("@/components/3d/CloudServer3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[450px] sm:h-[550px] flex items-center justify-center">
      <div className="w-24 h-24 rounded-full border-2 border-[#00B8D9]/20 border-t-[#00B8D9] animate-spin" />
    </div>
  ),
});

export const metadata: Metadata = {
  title: "Web Application Development – Scalable SaaS & Cloud Systems | SOFT SOLUTION",
  description:
    "Engineering high-concurrency cloud web applications and SaaS platforms with distributed microservices, real-time WebSockets, and resilient database architectures.",
};

const WEBAPP_FEATURES = [
  {
    title: "Multi-Tenant SaaS Architectures",
    desc: "Strict tenant data isolation, custom subscription billing tiers, and automated provisioning pipelines.",
    icon: Cloud,
  },
  {
    title: "Real-Time Collaboration & WebSockets",
    desc: "Sub-10ms state synchronization, collaborative canvas editors, and live streaming data telemetry.",
    icon: Zap,
  },
  {
    title: "Enterprise SSO & Role-Based Access (RBAC)",
    desc: "SAML 2.0, OAuth 2.0, Google Workspace, and Azure AD authentication with granular permission matrices.",
    icon: ShieldCheck,
  },
  {
    title: "Elastic Databases & Redis Caching",
    desc: "Partitioned PostgreSQL, Prisma ORM, and distributed Redis caches capable of handling millions of queries per second.",
    icon: Database,
  },
  {
    title: "Automated CI/CD & Infrastructure as Code",
    desc: "Terraform, Docker containers, and GitHub Actions pipelines ensuring zero-downtime rolling deployments.",
    icon: Server,
  },
  {
    title: "Resilient Microservices & GraphQL",
    desc: "Decoupled domain services written in Node.js and Go communicating over high-throughput event buses (Kafka/RabbitMQ).",
    icon: Cpu,
  },
];

export default function WebAppPage() {
  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14] text-white">
      {/* Hero with 3D Cloud Server */}
      <section className="relative py-12 sm:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#111C2E] border border-[#06B6D4]/30 text-xs font-mono text-[#22D3EE] shadow-[0_0_20px_rgba(6,182,212,0.2)]">
                <Layers className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>ENTERPRISE CLOUD ARCHITECTURE</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-tight">
                Scalable Web Applications Built for{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
                  Millions of Users.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#A0AEC0] font-sans leading-relaxed">
                From real-time SaaS dashboards to high-concurrency cloud computing platforms, we engineer resilient web applications designed for zero downtime and infinite horizontal scaling.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
                <Link
                  href="/contact?service=web-app"
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] transition-all text-center flex items-center justify-center space-x-2"
                >
                  <span>Build Your Web Application</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="px-8 py-3.5 rounded-xl bg-[#111C2E] border border-white/10 text-white font-semibold text-sm hover:bg-[#1a283e] hover:border-[#06B6D4]/40 shadow-sm transition-all text-center"
                >
                  <span>View SaaS Case Studies</span>
                </Link>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap gap-4 text-xs font-mono text-gray-400">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>99.99% Uptime SLA</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>SOC2 &amp; GDPR Compliant</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Sub-15ms Edge API Latency</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <CloudServer3D />
              <div className="text-center -mt-6">
                <span className="text-[11px] font-mono text-gray-400 bg-[#0B1220]/90 px-3 py-1 rounded-full border border-white/10 shadow-sm backdrop-blur-md">
                  Interactive 3D Cloud Cluster &bull; Drag to rotate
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
            badge="WEB APPLICATION DISCIPLINES"
            title="Enterprise-Ready"
            highlight="Engineering Stack"
            description="We build distributed web backends and modern reactive frontends capable of scaling with your organization."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {WEBAPP_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-[#06B6D4]/50 transition-all duration-300 shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(6,182,212,0.3)] backdrop-blur-xl group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#06B6D4]/15 border border-[#06B6D4]/30 flex items-center justify-center text-[#22D3EE] mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-display text-white group-hover:text-[#22D3EE] transition-colors mb-2">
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
        title="Ready to Architect an Enterprise"
        highlight="SaaS Web Application?"
        subtitle="Book a technical architecture roadmap session with our lead cloud architects."
        primaryBtnText="Initiate SaaS Discovery"
        primaryBtnHref="/contact?service=web-app"
      />
    </div>
  );
}
