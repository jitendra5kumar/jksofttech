"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

// Dynamically import the 3D globe with no SSR to guarantee zero hydration discrepancy
const HeroGlobe = dynamic(() => import("@/components/3d/HeroGlobe"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[520px] sm:h-[620px] lg:h-[720px] flex items-center justify-center">
      <div className="w-32 h-32 rounded-full border-2 border-[#8B5CF6]/20 border-t-[#8B5CF6] animate-spin" />
    </div>
  ),
});

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center pt-28 pb-16 overflow-hidden bg-[#070B14]">
      {/* Background radial gradient mesh (Futuristic Neon Glow) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-gradient-to-tr from-[#8B5CF6]/20 via-[#3B82F6]/15 to-[#06B6D4]/20 rounded-full blur-[160px] pointer-events-none" />

      {/* Cyber Grid background lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            {/* Top pill badge */}
            <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-[#111C2E] border border-[#8B5CF6]/30 shadow-[0_0_15px_rgba(139,92,246,0.25)]">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8B5CF6] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8B5CF6]"></span>
              </span>
              <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] font-bold">
                Premium Digital &amp; 3D Agency
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-[1.08]">
              WE BUILD DIGITAL EXPERIENCES THAT{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
                GROW YOUR BUSINESS.
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-[#A0AEC0] font-sans leading-relaxed max-w-xl">
              From powerful websites and mobile applications to digital marketing and SEO, we transform your ideas into scalable digital solutions.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <Link
                href="/contact"
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_40px_rgba(139,92,246,0.6)] transition-all flex items-center justify-center space-x-2 group"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className="px-8 py-4 rounded-xl bg-[#111C2E] border border-white/10 text-white font-semibold text-sm hover:border-[#8B5CF6]/50 hover:bg-[#111C2E]/80 shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <span>Explore Our Services</span>
              </Link>
            </div>

            {/* Micro stats counter bar */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4">
              <div className="p-3.5 rounded-2xl bg-[#111C2E]/80 border border-white/10 shadow-lg backdrop-blur-md">
                <div className="text-2xl sm:text-3xl font-black text-white font-display">150+</div>
                <div className="text-xs text-[#A0AEC0] font-mono mt-0.5">Shipped Projects</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#111C2E]/80 border border-[#8B5CF6]/30 shadow-lg backdrop-blur-md">
                <div className="text-2xl sm:text-3xl font-black text-[#8B5CF6] font-display">99.4%</div>
                <div className="text-xs text-[#A0AEC0] font-mono mt-0.5">Client Satisfaction</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#111C2E]/80 border border-[#06B6D4]/30 shadow-lg backdrop-blur-md">
                <div className="text-2xl sm:text-3xl font-black text-[#06B6D4] font-display">4.8x</div>
                <div className="text-xs text-[#A0AEC0] font-mono mt-0.5">Average Client ROI</div>
              </div>
            </div>
          </motion.div>

          {/* Right 3D Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            {/* Interactive 3D Canvas */}
            <HeroGlobe />

            {/* Interactive hint tag */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#111C2E]/90 border border-white/10 backdrop-blur-md text-[11px] font-mono text-gray-300 pointer-events-none flex items-center space-x-2 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-[#06B6D4] animate-pulse" />
              <span>Interactive 3D Universe &bull; Drag to rotate</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
