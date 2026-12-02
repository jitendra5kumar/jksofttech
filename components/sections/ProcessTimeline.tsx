"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const TIMELINE_STEPS = [
  {
    number: "01",
    phase: "Discover",
    title: "Discovery & Blueprint",
    description: "We dissect your business model, target audience, competitive landscape, and technical requirements into an actionable roadmap.",
    deliverables: ["Technical Architecture Spec", "User Journey Maps", "Target KPI Benchmarks"],
    duration: "Week 1 - 2",
    color: "#8B5CF6",
  },
  {
    number: "02",
    phase: "Plan",
    title: "Sprint Planning & Strategy",
    description: "Structuring milestone timelines, modular component hierarchy, and database schemas for maximum engineering velocity.",
    deliverables: ["Product Requirements Document", "Sprint Milestones", "API Interface Contracts"],
    duration: "Week 2 - 3",
    color: "#3B82F6",
  },
  {
    number: "03",
    phase: "Design",
    title: "UI/UX & 3D Prototyping",
    description: "Crafting bespoke design systems, 3D WebGL assets, and clickable Figma prototypes to validate flow and aesthetics.",
    deliverables: ["Figma Design Tokens", "Interactive 3D Shaders", "User Testing Feedback"],
    duration: "Week 3 - 5",
    color: "#E879F9",
  },
  {
    number: "04",
    phase: "Develop",
    title: "Agile Development & QA",
    description: "Clean, modular code written in Next.js, React, and TypeScript with continuous automated builds and weekly sprint demos.",
    deliverables: ["Modular Frontend Code", "Secure Microservice APIs", "Automated Test Suites"],
    duration: "Week 5 - 8",
    color: "#06B6D4",
  },
  {
    number: "05",
    phase: "Launch",
    title: "Global Edge Launch & Scale",
    description: "Zero-downtime deployment on global edge cloud infrastructure, CDN distribution, DNS setup, and live telemetry monitoring.",
    deliverables: ["Production Edge Deployment", "95+ Core Web Vitals Signoff", "Live Analytics Telemetry"],
    duration: "Week 9+",
    color: "#10B981",
  },
];

export default function ProcessTimeline() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#0B1220] border-y border-white/[0.08]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[600px] h-[350px] bg-[#8B5CF6]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="OUR METHODOLOGY"
          title="From Concept to Launch:"
          highlight="Our 5-Stage Process"
          description="A transparent, agile, and battle-tested execution framework designed to deliver high-quality digital products on time and on budget."
        />

        {/* Workflow Breadcrumb Indicator */}
        <div className="hidden lg:flex items-center justify-center space-x-4 mb-16">
          {["Discover", "Plan", "Design", "Develop", "Launch"].map((phase, idx) => (
            <React.Fragment key={phase}>
              <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-[#111C2E] border border-white/10 shadow-md">
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] shadow-[0_0_8px_#8B5CF6]" />
                <span className="text-xs font-mono font-bold text-white uppercase">{phase}</span>
              </div>
              {idx < 4 && <div className="w-8 h-0.5 bg-gradient-to-r from-[#8B5CF6]/50 to-[#06B6D4]/50 shadow-[0_0_6px_rgba(139,92,246,0.3)]" />}
            </React.Fragment>
          ))}
        </div>

        {/* 5-Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TIMELINE_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="p-8 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-[#8B5CF6]/50 transition-all flex flex-col justify-between group shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(139,92,246,0.3)] backdrop-blur-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className="text-4xl font-black font-display"
                    style={{ color: step.color }}
                  >
                    {step.number}
                  </div>
                  <span className="flex items-center space-x-1 text-xs font-mono text-[#A0AEC0] px-3 py-1 rounded-full bg-[#070B14] border border-white/10">
                    <Clock className="w-3.5 h-3.5 text-[#8B5CF6]" />
                    <span>{step.duration}</span>
                  </span>
                </div>

                <div className="text-xs font-mono uppercase tracking-wider font-bold mb-1" style={{ color: step.color }}>
                  Phase: {step.phase}
                </div>

                <h3 className="text-xl font-bold font-display text-white mb-3 group-hover:text-[#8B5CF6] transition-colors">
                  {step.title}
                </h3>

                <p className="text-sm text-[#A0AEC0] font-sans leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-2.5">
                  Key Deliverables:
                </div>
                <div className="space-y-2">
                  {step.deliverables.map((deliv, dIdx) => (
                    <div
                      key={dIdx}
                      className="text-xs text-gray-300 flex items-center space-x-2"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0" />
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
