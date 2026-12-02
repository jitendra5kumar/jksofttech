"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Zap,
  Box,
  TrendingUp,
  ShieldCheck,
  Clock,
  Award,
  Sparkles,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const ADVANTAGES = [
  {
    icon: Box,
    title: "Cinematic 3D & WebGL Experiences",
    desc: "We push browser boundaries with procedural Three.js shaders and smooth 60fps animations that make your product unforgettable.",
    color: "#8B5CF6",
    bg: "rgba(139, 92, 246, 0.15)",
  },
  {
    icon: Zap,
    title: "Sub-Second Performance & Speed",
    desc: "Optimized Next.js App Router codebases scoring 95+ on Google Lighthouse and Core Web Vitals to maximize conversions.",
    color: "#3B82F6",
    bg: "rgba(59, 130, 246, 0.15)",
  },
  {
    icon: TrendingUp,
    title: "Relentless Focus on Revenue & ROI",
    desc: "We don't build tech for tech's sake. Every interface, flow, and SEO cluster is engineered to drive revenue and qualified pipeline.",
    color: "#06B6D4",
    bg: "rgba(6, 182, 212, 0.15)",
  },
  {
    icon: ShieldCheck,
    title: "Bank-Grade Cloud Security",
    desc: "Enterprise SSO, OAuth 2.0, SSL encryption, and strict GDPR/HIPAA-compliant architectural frameworks.",
    color: "#10B981",
    bg: "rgba(16, 185, 129, 0.15)",
  },
  {
    icon: Clock,
    title: "Agile Sprints & Rapid Time-to-Market",
    desc: "Weekly sprint demos, real-time staging previews, and automated CI/CD deployments that cut development cycles in half.",
    color: "#F59E0B",
    bg: "rgba(245, 158, 11, 0.15)",
  },
  {
    icon: Award,
    title: "Senior Engineering Leadership",
    desc: "No junior outsourcing. Your project is led directly by veteran software architects and senior design leads.",
    color: "#E879F9",
    bg: "rgba(232, 121, 249, 0.15)",
  },
];

const ACHIEVEMENTS = [
  { value: "150+", label: "Digital Products Shipped", desc: "Across 14 industries" },
  { value: "99.4%", label: "On-Time Sprint Completion", desc: "SLA Guaranteed" },
  { value: "4.8x", label: "Average Client ROAS", desc: "Data verified" },
  { value: "4.9/5", label: "Client NPS Satisfaction", desc: "From 80+ enterprise reviews" },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#070B14]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="THE SOFT SOLUTION ADVANTAGE"
          title="Why the World's Leading Companies"
          highlight="Choose Soft Solution"
          description="We bridge the gap between high-concept visual design and enterprise-level engineering resilience."
        />

        {/* Animated Achievement Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-6 rounded-3xl bg-[#111C2E]/80 border border-white/10 text-center shadow-lg backdrop-blur-md hover:border-[#8B5CF6]/40 transition-all"
            >
              <div className="text-3xl sm:text-4xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
                {item.value}
              </div>
              <div className="text-sm font-bold text-white mt-1 font-sans">
                {item.label}
              </div>
              <div className="text-xs text-[#A0AEC0] font-mono mt-0.5">
                {item.desc}
              </div>
            </motion.div>
          ))}
        </div>

        {/* 6 Advantage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ADVANTAGES.map((adv, idx) => {
            const Icon = adv.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-[#8B5CF6]/50 transition-all duration-300 relative group overflow-hidden shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(139,92,246,0.3)] backdrop-blur-xl"
              >
                {/* Glow accent */}
                <div
                  className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"
                  style={{ backgroundColor: adv.color }}
                />

                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border transition-transform group-hover:scale-110 shadow-md"
                  style={{
                    backgroundColor: adv.bg,
                    borderColor: `${adv.color}40`,
                    color: adv.color,
                  }}
                >
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="text-xl font-bold font-display text-white mb-3 group-hover:text-[#8B5CF6] transition-colors">
                  {adv.title}
                </h3>

                <p className="text-sm text-[#A0AEC0] font-sans leading-relaxed">
                  {adv.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
