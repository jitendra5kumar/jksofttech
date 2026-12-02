import { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  Target,
  Eye,
  Gem,
  Zap,
  CheckCircle2,
  Users,
  Award,
  ArrowRight,
  Shield,
  Layers,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/sections/CtaBanner";
import { COMPANY_STATS, COMPANY_VALUES, TEAM_MEMBERS } from "@/data/about";

export const metadata: Metadata = {
  title: "About Us – Elite Digital Agency & 3D Engineering | SOFT SOLUTION",
  description:
    "Learn about SOFT SOLUTION: our story, mission, engineering values, and our multidisciplinary team crafting high-growth 3D web platforms and software.",
};

const iconMap: Record<string, React.ElementType> = {
  Gem,
  Target,
  Eye,
  Zap,
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14]">
      {/* Hero Header */}
      <section className="relative py-16 sm:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#8B5CF6]/15 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#111C2E] border border-[#8B5CF6]/30 text-xs font-mono font-bold text-[#A78BFA] mb-6 shadow-[0_0_15px_rgba(139,92,246,0.25)]">
            <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span>WHO WE ARE</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight max-w-4xl mx-auto leading-tight">
            Pioneering the Future of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
              Interactive Digital
            </span>{" "}
            Products.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#A0AEC0] max-w-2xl mx-auto leading-relaxed font-sans">
            Founded with a conviction that digital products should not only be mathematically reliable but visually breathtaking, SOFT SOLUTION combines enterprise software architecture with real-time 3D graphics.
          </p>
        </div>
      </section>

      {/* Animated Statistics */}
      <section className="py-16 bg-[#0B1220] border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPANY_STATS.map((stat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-[#111C2E]/80 border border-white/10 text-center relative overflow-hidden group hover:border-[#8B5CF6]/40 transition-colors shadow-lg backdrop-blur-md"
              >
                <div className="text-3xl sm:text-4xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] group-hover:scale-105 transition-transform duration-200">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-white mt-1 font-sans">
                  {stat.label}
                </div>
                <div className="text-xs text-[#06B6D4] font-mono mt-1 font-medium">
                  {stat.change}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story & Philosophy */}
      <section className="py-24 relative bg-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-[#8B5CF6] font-bold">
                <span>OUR STORY</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
                From a Boutique Lab to a Global Growth Agency
              </h2>
              <p className="text-[#A0AEC0] text-sm sm:text-base leading-relaxed">
                SOFT SOLUTION began as an experimental creative technology lab exploring procedural WebGL math, shader optimization, and reactive Next.js architectures. We noticed a recurring flaw in the industry: agencies either delivered pretty design templates with sluggish backends, or fast technical systems that looked sterile and boring.
              </p>
              <p className="text-[#A0AEC0] text-sm sm:text-base leading-relaxed">
                We formed SOFT SOLUTION to destroy that compromise. Today, our international team builds immersive digital products, 3D web engines, and scalable SaaS applications for ambitious startups and global enterprises.
              </p>

              <div className="pt-4 flex items-center space-x-6 text-sm text-gray-300 font-mono">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8B5CF6]" />
                  <span>100% Remote-First Global Team</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-[#06B6D4]" />
                  <span>Zero Vendor Lock-in</span>
                </div>
              </div>
            </div>

            {/* Mission & Vision Cards */}
            <div className="space-y-6">
              <div className="p-8 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-[#8B5CF6]/40 transition-colors shadow-lg relative overflow-hidden backdrop-blur-xl">
                <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center text-[#A78BFA] mb-4 shadow-md">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-display text-white mb-2">Our Mission</h3>
                <p className="text-sm text-[#A0AEC0] leading-relaxed">
                  To empower visionary organizations with digital platforms that capture human imagination, convert visitors into loyal clients, and scale frictionlessly to millions of concurrent users.
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-[#06B6D4]/40 transition-colors shadow-lg relative overflow-hidden backdrop-blur-xl">
                <div className="w-12 h-12 rounded-xl bg-[#06B6D4]/15 border border-[#06B6D4]/30 flex items-center justify-center text-[#22D3EE] mb-4 shadow-md">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-display text-white mb-2">Our Vision</h3>
                <p className="text-sm text-[#A0AEC0] leading-relaxed">
                  To redefine the standard of the internet by establishing interactive 3D computing, micro-interactions, and AI intelligence as the expected norm for every consumer and enterprise experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-[#0B1220] border-y border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="OUR OPERATING PRINCIPLES"
            title="The Values That Guide"
            highlight="Every Decision"
            description="Our engineering culture is rooted in rigorous craft, intellectual honesty, and an obsession with client success."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {COMPANY_VALUES.map((val, idx) => {
              const Icon = iconMap[val.icon] || Gem;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-[#8B5CF6]/40 transition-all flex flex-col justify-between shadow-lg backdrop-blur-xl hover:shadow-[0_0_25px_rgba(139,92,246,0.25)]"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center text-[#A78BFA] mb-6 shadow-md">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white font-display mb-2">
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A0AEC0] leading-relaxed font-sans">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership & Team Section */}
      <section className="py-24 bg-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="ENGINEERING & CREATIVE MINDS"
            title="Meet Our Core"
            highlight="Leadership Team"
            description="Our leadership combines decades of experience across high-performance web systems, 3D graphics development, and algorithmic marketing."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {TEAM_MEMBERS.map((member, idx) => (
              <div
                key={idx}
                className="rounded-3xl bg-[#111C2E]/80 border border-white/10 overflow-hidden hover:border-[#8B5CF6]/40 transition-all group flex flex-col justify-between shadow-lg backdrop-blur-xl hover:shadow-[0_0_30px_rgba(139,92,246,0.25)]"
              >
                <div>
                  <div className="relative h-64 w-full bg-[#070B14] overflow-hidden">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111C2E] via-transparent to-transparent" />
                  </div>
                  <div className="p-6">
                    <h4 className="text-lg font-bold text-white font-display">
                      {member.name}
                    </h4>
                    <p className="text-xs text-[#8B5CF6] font-mono mt-0.5 font-bold">
                      {member.role}
                    </p>
                    <p className="text-[11px] text-[#06B6D4] font-mono mt-1 font-medium">
                      {member.specialty}
                    </p>
                    <p className="text-xs text-[#A0AEC0] mt-3 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center text-xs text-gray-500 font-mono">
            * Team profiles shown represent core practice leads with editable demo placeholders.
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        title="Ready to Partner with"
        highlight="Our Engineering Team?"
        subtitle="Schedule an initial discovery workshop with our senior architects to blueprint your next digital product."
        primaryBtnText="Start Discovery Session"
        primaryBtnHref="/contact"
      />
    </div>
  );
}
