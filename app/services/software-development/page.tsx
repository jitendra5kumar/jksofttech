import { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Code2,
  Terminal,
  Cpu,
  Layers,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ArrowRight,
  GitBranch,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/sections/CtaBanner";

const CloudServer3D = dynamic(() => import("@/components/3d/CloudServer3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[450px] sm:h-[550px] flex items-center justify-center">
      <div className="w-24 h-24 rounded-full border-2 border-[#635BFF]/20 border-t-[#635BFF] animate-spin" />
    </div>
  ),
});

export const metadata: Metadata = {
  title: "Custom Software Development – Enterprise Microservices & APIs | SOFT SOLUTION",
  description:
    "Tailored enterprise software engineering: bespoke backend services, REST & GraphQL API gateways, legacy modernization, and high-throughput automation engines.",
};

const SOFTWARE_SERVICES = [
  {
    title: "Bespoke Enterprise Systems",
    desc: "Custom operational software designed specifically around your unique internal business logic, eliminating manual bottlenecks.",
    icon: Terminal,
  },
  {
    title: "High-Throughput API Gateways",
    desc: "Ultra-fast RESTful and GraphQL APIs built in Go and Node.js with rate limiting, JWT validation, and automated OpenAPI documentation.",
    icon: Zap,
  },
  {
    title: "Legacy Modernization & Migration",
    desc: "Refactor legacy monolithic codebases into modern cloud-native microservices with zero operational downtime.",
    icon: GitBranch,
  },
  {
    title: "Event-Driven Distributed Architectures",
    desc: "Asynchronous messaging pipelines using Kafka, RabbitMQ, and AWS SQS for resilient decoupled processing.",
    icon: Layers,
  },
  {
    title: "Stringent Data Security & Compliance",
    desc: "Full compliance with GDPR, HIPAA, and SOC2 standards including encrypted database fields and automated audit logs.",
    icon: ShieldCheck,
  },
  {
    title: "Automated QA & Test Suites",
    desc: "Comprehensive integration, end-to-end, and unit testing pipelines guaranteeing regression-free continuous delivery.",
    icon: CheckCircle2,
  },
];

export default function SoftwareDevelopmentPage() {
  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14] text-white">
      {/* Hero */}
      <section className="relative py-12 sm:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#111C2E] border border-[#8B5CF6]/30 text-xs font-mono text-[#A78BFA] shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                <Code2 className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>CUSTOM ENTERPRISE SOFTWARE DEVELOPMENT</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-tight">
                Tailored Software Built for{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
                  Complex Business Logic.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#A0AEC0] font-sans leading-relaxed">
                When commercial off-the-shelf software falls short, we engineer custom solutions built around your exact operational workflows, integrating disparate databases into unified high-speed systems.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
                <Link
                  href="/contact?service=software-development"
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] transition-all text-center flex items-center justify-center space-x-2"
                >
                  <span>Commission Custom Software</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="px-8 py-3.5 rounded-xl bg-[#111C2E] border border-white/10 text-white font-semibold text-sm hover:bg-[#1a283e] hover:border-[#8B5CF6]/40 shadow-sm transition-all text-center"
                >
                  <span>View Software Case Studies</span>
                </Link>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap gap-4 text-xs font-mono text-gray-400">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>100% IP Codebase Ownership</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Strict TypeScript &amp; Go</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Zero Vendor Lock-In</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <CloudServer3D />
              <div className="text-center -mt-6">
                <span className="text-[11px] font-mono text-gray-400 bg-[#0B1220]/90 px-3 py-1 rounded-full border border-white/10 shadow-sm backdrop-blur-md">
                  Interactive 3D Microservice Backend &bull; Drag to rotate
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
            badge="ENGINEERING CAPABILITIES"
            title="Custom Software"
            highlight="Engineering Modules"
            description="Built to power mission-critical operations with sub-second API speeds and zero-downtime rollouts."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {SOFTWARE_SERVICES.map((srv, idx) => {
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
        title="Ready to Build Your Custom"
        highlight="Enterprise Software?"
        subtitle="Schedule an engineering discovery session to discuss architectural specifications and milestones."
        primaryBtnText="Initiate Engineering Scope"
        primaryBtnHref="/contact?service=software-development"
      />
    </div>
  );
}
