"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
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
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES_DATA } from "@/data/services";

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

// Distinctive color palettes for each of the core service cards (Dark Neon Aesthetic)
const serviceColorMap: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  "web-development": {
    bg: "rgba(139, 92, 246, 0.15)",
    border: "rgba(139, 92, 246, 0.4)",
    text: "#A78BFA",
    glow: "rgba(139, 92, 246, 0.25)",
  },
  "mobile-app-development": {
    bg: "rgba(59, 130, 246, 0.15)",
    border: "rgba(59, 130, 246, 0.4)",
    text: "#60A5FA",
    glow: "rgba(59, 130, 246, 0.25)",
  },
  "ui-ux-design": {
    bg: "rgba(217, 70, 239, 0.15)",
    border: "rgba(217, 70, 239, 0.4)",
    text: "#E879F9",
    glow: "rgba(217, 70, 239, 0.25)",
  },
  "digital-marketing": {
    bg: "rgba(6, 182, 212, 0.15)",
    border: "rgba(6, 182, 212, 0.4)",
    text: "#22D3EE",
    glow: "rgba(6, 182, 212, 0.25)",
  },
  seo: {
    bg: "rgba(16, 185, 129, 0.15)",
    border: "rgba(16, 185, 129, 0.4)",
    text: "#34D399",
    glow: "rgba(16, 185, 129, 0.25)",
  },
  "software-development": {
    bg: "rgba(244, 63, 94, 0.15)",
    border: "rgba(244, 63, 94, 0.4)",
    text: "#FB7185",
    glow: "rgba(244, 63, 94, 0.25)",
  },
};

export default function ServicesOverview() {
  const [filter, setFilter] = useState<string>("featured");

  const categories = [
    { label: "Core 6 Services", value: "featured" },
    { label: "All 12 Capabilities", value: "all" },
    { label: "Engineering", value: "development" },
    { label: "Marketing & Growth", value: "marketing" },
    { label: "Design & AI", value: "design" },
  ];

  const featuredSlugs = [
    "web-development",
    "mobile-app-development",
    "ui-ux-design",
    "digital-marketing",
    "seo",
    "software-development",
  ];

  const filteredServices = SERVICES_DATA.filter((item) => {
    if (filter === "featured") return featuredSlugs.includes(item.slug);
    if (filter === "all") return true;
    if (filter === "design") return item.category === "design" || item.category === "innovation";
    return item.category === filter;
  });

  return (
    <section className="py-24 relative overflow-hidden bg-[#0B1220] border-y border-white/[0.08]" id="services">
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#8B5CF6]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="OUR CORE DISCIPLINES"
          title="World-Class Services for"
          highlight="Unstoppable Business Growth"
          description="Comprehensive engineering, design, and algorithmic marketing services engineered to give your business an unfair competitive advantage."
        />

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setFilter(cat.value)}
              className={`px-5 py-2.5 rounded-full text-xs font-mono transition-all duration-200 ${
                filter === cat.value
                  ? "bg-[#8B5CF6] text-white font-bold shadow-[0_0_20px_rgba(139,92,246,0.45)]"
                  : "bg-[#111C2E] border border-white/10 text-gray-300 hover:text-white hover:border-[#8B5CF6]/40 shadow-sm"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, index) => {
            const Icon = iconMap[service.iconName] || Globe;
            const linkHref = `/services/${service.slug}`;
            const colors = serviceColorMap[service.slug] || {
              bg: "rgba(139, 92, 246, 0.15)",
              border: "rgba(139, 92, 246, 0.4)",
              text: "#A78BFA",
              glow: "rgba(139, 92, 246, 0.25)",
            };

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="group relative p-8 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-[#8B5CF6]/50 transition-all duration-300 flex flex-col justify-between shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(139,92,246,0.3)] backdrop-blur-xl"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-200 shadow-lg border"
                      style={{
                        backgroundColor: colors.bg,
                        borderColor: colors.border,
                        color: colors.text,
                      }}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-gray-500 font-bold">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-[#8B5CF6] transition-colors font-display mb-2">
                    {service.title}
                  </h3>

                  <p className="text-xs font-mono mb-3 font-semibold" style={{ color: colors.text }}>
                    {service.tagline}
                  </p>

                  <p className="text-sm text-[#A0AEC0] leading-relaxed font-sans mb-6">
                    {service.shortDesc}
                  </p>

                  {/* Feature chips */}
                  <div className="space-y-2 mb-6">
                    {service.features.slice(0, 3).map((feat, fIdx) => (
                      <div
                        key={fIdx}
                        className="text-xs text-gray-300 flex items-center space-x-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: colors.text }} />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer with technologies and link */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5 max-w-[65%]">
                    {service.technologies.slice(0, 2).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#070B14] border border-white/10 text-[10px] text-[#A0AEC0] font-mono font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={linkHref}
                    className="text-xs font-bold text-white group-hover:text-[#8B5CF6] transition-colors flex items-center space-x-1 shrink-0"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 text-[#8B5CF6]" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/services"
            className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-full bg-[#111C2E] border border-white/10 text-white hover:border-[#8B5CF6]/50 font-semibold text-sm transition-all shadow-md hover:shadow-lg hover:shadow-[#8B5CF6]/20"
          >
            <span>Explore All Detailed Service Specifications</span>
            <ArrowRight className="w-4 h-4 text-[#8B5CF6]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
