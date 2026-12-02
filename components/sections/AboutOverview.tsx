"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Zap, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

export default function AboutOverview() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#070B14]">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="ABOUT SOFT SOLUTION"
          title="Architects of Modern"
          highlight="Digital Experiences"
          description="We are a multidisciplinary team of senior software engineers, 3D technical artists, and growth strategists dedicated to turning visionary concepts into market-dominating software products."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-12">
          {/* Left Column: Story & Philosophy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-[#111C2E]/80 border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.6)] space-y-6 relative overflow-hidden backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#8B5CF6]/10 rounded-full blur-3xl pointer-events-none" />

              <h3 className="text-2xl font-display font-bold text-white">
                Engineered for Performance. Designed for Emotion.
              </h3>

              <p className="text-[#A0AEC0] text-sm sm:text-base leading-relaxed font-sans">
                At SOFT SOLUTION, we believe standard templates no longer suffice in an era where user attention is fleeting. High-growth enterprises require digital platforms that perform with sub-second responsiveness while immersing users in bespoke 3D interactive journeys.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-[#0B1220] border border-[#8B5CF6]/20 space-y-1">
                  <div className="flex items-center space-x-2 text-[#8B5CF6] text-xs font-mono font-bold">
                    <Zap className="w-4 h-4" />
                    <span>Extreme Speed</span>
                  </div>
                  <p className="text-xs text-[#A0AEC0]">95+ PageSpeed &amp; sub-50ms edge rendering.</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#0B1220] border border-[#06B6D4]/20 space-y-1">
                  <div className="flex items-center space-x-2 text-[#06B6D4] text-xs font-mono font-bold">
                    <Sparkles className="w-4 h-4" />
                    <span>Interactive 3D</span>
                  </div>
                  <p className="text-xs text-[#A0AEC0]">WebGL &amp; Three.js procedural real-time visuals.</p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <Link
                  href="/about"
                  className="text-sm font-semibold text-[#8B5CF6] hover:text-[#A78BFA] flex items-center space-x-2 group"
                >
                  <span>Read Our Full Story &amp; Leadership</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Key Pillars */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-4"
          >
            {[
              {
                title: "Full-Lifecycle Engineering",
                desc: "From initial architecture blueprints and interactive prototypes to cloud orchestration and ongoing scaling.",
                accent: "border-[#8B5CF6]/30 bg-[#111C2E]/70",
                numberColor: "text-[#8B5CF6]",
              },
              {
                title: "Data-Driven Growth Engines",
                desc: "Every design choice is aligned with real user telemetry, high-intent SEO authority, and customer conversion funnels.",
                accent: "border-[#3B82F6]/30 bg-[#111C2E]/70",
                numberColor: "text-[#3B82F6]",
              },
              {
                title: "Zero Technical Debt Commitment",
                desc: "Strict TypeScript types, automated CI/CD test pipelines, and clean modular Next.js App Router codebases.",
                accent: "border-[#06B6D4]/30 bg-[#111C2E]/70",
                numberColor: "text-[#06B6D4]",
              },
            ].map((pillar, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl border ${pillar.accent} backdrop-blur-md hover:border-[#8B5CF6]/50 transition-all shadow-lg`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-9 h-9 rounded-xl bg-[#0B1220] border border-white/10 flex items-center justify-center font-mono font-bold text-xs shrink-0 mt-0.5 shadow-md ${pillar.numberColor}`}>
                    0{idx + 1}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white font-sans">{pillar.title}</h4>
                    <p className="text-xs sm:text-sm text-[#A0AEC0] mt-1 leading-relaxed">{pillar.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
