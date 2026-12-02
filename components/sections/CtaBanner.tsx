"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

const CtaSphere3D = dynamic(() => import("@/components/3d/CtaSphere3D"), {
  ssr: false,
});

interface CtaBannerProps {
  title?: string;
  highlight?: string;
  subtitle?: string;
  primaryBtnText?: string;
  primaryBtnHref?: string;
  secondaryBtnText?: string;
  secondaryBtnHref?: string;
}

export default function CtaBanner({
  title = "LET'S BUILD SOMETHING",
  highlight = "AMAZING TOGETHER.",
  subtitle = "Have an idea? Let's turn it into a powerful digital product.",
  primaryBtnText = "Get a Free Consultation",
  primaryBtnHref = "/contact",
  secondaryBtnText = "Calculate Project Cost",
  secondaryBtnHref = "/get-a-quote",
}: CtaBannerProps) {
  return (
    <section className="py-24 relative overflow-hidden bg-[#070B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-[#111C2E] via-[#0B1220] to-[#070B14] border border-white/10 p-8 sm:p-14 lg:p-16 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8),0_0_30px_rgba(139,92,246,0.15)] backdrop-blur-2xl">
          {/* Ambient 3D Glowing Sphere */}
          <CtaSphere3D />

          {/* Neon color orbs */}
          <div className="absolute -top-32 -right-32 w-80 h-80 bg-[#8B5CF6]/20 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-[#06B6D4]/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#111C2E] border border-[#8B5CF6]/30 text-xs font-mono font-bold text-[#A78BFA] mb-6 shadow-[0_0_15px_rgba(139,92,246,0.25)]">
              <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
              <span>Let&apos;s Accelerate Your Digital Transformation</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
              {title}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
                {highlight}
              </span>
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#A0AEC0] leading-relaxed font-sans max-w-2xl mx-auto">
              {subtitle}
            </p>

            {/* Check marks */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-gray-300 font-mono font-medium">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#06B6D4]" />
                <span>Fixed-scope or sprint pricing</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#06B6D4]" />
                <span>NDA &amp; 100% IP ownership</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#06B6D4]" />
                <span>Guaranteed SLA response</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={primaryBtnHref}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_40px_rgba(139,92,246,0.6)] transition-all flex items-center justify-center space-x-2 group"
              >
                <span>{primaryBtnText}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href={secondaryBtnHref}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#111C2E] border border-white/10 text-white font-semibold text-sm hover:border-[#8B5CF6]/50 hover:bg-[#111C2E]/80 transition-all flex items-center justify-center shadow-md"
              >
                <span>{secondaryBtnText}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
