import { Metadata } from "next";
import Link from "next/link";
import {
  Globe,
  Smartphone,
  Layers,
  Code2,
  ShoppingCart,
  ShieldCheck,
  Figma,
  TrendingUp,
  Search,
  Share2,
  Sparkles,
  Cpu,
  ArrowRight,
  CheckCircle2,
  Zap,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/sections/CtaBanner";
import { SERVICES_DATA } from "@/data/services";

export const metadata: Metadata = {
  title: "Services – Comprehensive Digital & Engineering Capabilities | SOFT SOLUTION",
  description:
    "Explore our 12 end-to-end capabilities: Next.js website development, mobile apps, WebGL 3D, custom software, digital marketing, SEO, and AI automation.",
};

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Smartphone,
  Layers,
  Code2,
  ShoppingCart,
  ShieldCheck,
  Figma,
  TrendingUp,
  Search,
  Share2,
  Sparkles,
  Cpu,
};

export default function ServicesPage() {
  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14]">
      {/* Header */}
      <section className="relative py-16 sm:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#8B5CF6]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#111C2E] border border-[#8B5CF6]/30 text-xs font-mono font-bold text-[#A78BFA] mb-6 shadow-[0_0_15px_rgba(139,92,246,0.25)]">
            <Zap className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span>FULL-SPECTRUM AGENCY SERVICES</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight max-w-4xl mx-auto leading-tight">
            Tailored Engineering &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
              Algorithmic Growth
            </span>{" "}
            Solutions.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#A0AEC0] max-w-2xl mx-auto leading-relaxed font-sans">
            Whether you need an enterprise WebGL web application, a native iOS &amp; Android app, high-converting digital advertising, or authority SEO rankings, we deliver measurable results.
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              href="/get-a-quote"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_35px_rgba(139,92,246,0.6)] transition-all flex items-center space-x-2"
            >
              <span>Get a Custom Scope &amp; Estimate</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Detailed Services Listing */}
      <section className="py-20 bg-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {SERVICES_DATA.map((service, idx) => {
            const Icon = iconMap[service.iconName] || Globe;
            const detailLink = `/services/${service.slug}`;

            return (
              <div
                key={service.id}
                id={service.slug}
                className="p-8 sm:p-12 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-[#8B5CF6]/50 transition-all duration-300 relative overflow-hidden shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(139,92,246,0.25)] group scroll-mt-28 backdrop-blur-xl"
              >
                {/* Glow accent */}
                <div
                  className="absolute -top-16 -right-16 w-56 h-56 rounded-full blur-3xl opacity-15 pointer-events-none group-hover:opacity-25 transition-opacity"
                  style={{ backgroundColor: service.color }}
                />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Column: Title, Icon, Description */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center space-x-4">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center border shadow-lg"
                        style={{
                          backgroundColor: `${service.color}20`,
                          borderColor: `${service.color}45`,
                          color: service.color,
                        }}
                      >
                        <Icon className="w-7 h-7" />
                      </div>
                      <div>
                        <span className="text-xs font-mono uppercase tracking-widest text-gray-500 font-bold">
                          Capability 0{idx + 1}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-display font-bold text-white group-hover:text-[#8B5CF6] transition-colors">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-sm font-mono text-[#A78BFA] font-semibold">
                      {service.tagline}
                    </p>

                    <p className="text-sm sm:text-base text-[#A0AEC0] leading-relaxed font-sans">
                      {service.description}
                    </p>

                    {/* Features list */}
                    <div className="pt-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-3">
                        What We Deliver:
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.features.map((feat, fIdx) => (
                          <div
                            key={fIdx}
                            className="flex items-center space-x-2 text-xs sm:text-sm text-gray-300"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Key Benefits & Technologies */}
                  <div className="lg:col-span-5 bg-[#0B1220] p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#8B5CF6] font-bold mb-3">
                        Measurable Business Benefits
                      </h4>
                      <div className="space-y-2">
                        {service.benefits.map((benefit, bIdx) => (
                          <div
                            key={bIdx}
                            className="p-3 rounded-xl bg-[#111C2E] border border-white/10 text-xs text-gray-200 flex items-start space-x-2 shadow-sm"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5 shadow-[0_0_6px_#10B981]" />
                            <span className="font-medium">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#A0AEC0] font-bold mb-2">
                        Technologies &amp; Frameworks
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md bg-[#070B14] border border-white/10 text-[11px] font-mono text-gray-300 font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2">
                      <Link
                        href={detailLink}
                        className="w-full py-3.5 rounded-xl bg-[#111C2E] border border-white/10 hover:border-[#8B5CF6]/50 text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all hover:bg-[#8B5CF6] hover:text-white shadow-md group/btn"
                      >
                        <span>
                          Explore Dedicated Service Specification &amp; 3D Demo
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <CtaBanner
        title="Need a Multi-Disciplinary"
        highlight="Project Scope?"
        subtitle="We frequently combine custom web development, mobile apps, and automated growth funnels into unified agency retainers."
      />
    </div>
  );
}
