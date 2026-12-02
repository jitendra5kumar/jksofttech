"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";

export default function FeaturedProjects() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Web Applications", "Mobile Applications", "Websites", "E-commerce"];

  const filteredProjects = PORTFOLIO_PROJECTS.filter((p) => {
    if (activeCategory === "All") return true;
    return p.category === activeCategory;
  }).slice(0, 4);

  return (
    <section className="py-24 relative overflow-hidden bg-[#070B14]" id="portfolio">
      {/* Background ambient glow */}
      <div className="absolute top-1/3 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="FEATURED CLIENT PRODUCTIONS"
          title="Engineered for Scale,"
          highlight="Crafted for Impact"
          description="Explore a selection of high-performance digital products, 3D web applications, and enterprise systems we have conceptualized and deployed."
        />

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-mono transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-[#8B5CF6] text-white font-bold shadow-[0_0_20px_rgba(139,92,246,0.45)]"
                  : "bg-[#111C2E] border border-white/10 text-gray-300 hover:text-white hover:border-[#8B5CF6]/40 shadow-sm"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl bg-[#111C2E]/80 border border-white/10 overflow-hidden hover:border-[#8B5CF6]/50 transition-all duration-300 flex flex-col justify-between shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(139,92,246,0.3)] backdrop-blur-xl"
            >
              {/* Project Mockup Container */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#070B14] border-b border-white/10">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/95 via-transparent to-black/40" />

                <div className="absolute top-4 left-4">
                  <span className="px-3.5 py-1 rounded-full bg-[#111C2E]/90 border border-white/10 text-[11px] font-mono text-[#A78BFA] font-bold backdrop-blur-md shadow-md">
                    {project.category}
                  </span>
                </div>

                <div className="absolute top-4 right-4">
                  <span className="text-xs font-mono text-white bg-[#111C2E]/90 px-3 py-1 rounded-full border border-white/10 font-bold backdrop-blur-md shadow-md">
                    {project.year}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-8 space-y-4">
                <div className="text-xs text-[#A0AEC0] font-mono font-medium">
                  {project.client}
                </div>
                <h3 className="text-2xl font-bold font-display text-white group-hover:text-[#8B5CF6] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-[#A0AEC0] leading-relaxed font-sans line-clamp-2">
                  {project.description}
                </p>

                {/* Metrics Badges */}
                <div className="grid grid-cols-3 gap-2 py-3 border-y border-white/10">
                  {project.metrics.map((metric, mIdx) => (
                    <div key={mIdx}>
                      <div className="text-base font-black text-white font-display">
                        {metric.value}
                      </div>
                      <div className="text-[10px] text-[#A0AEC0] font-mono truncate">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tags and CTA */}
                <div className="flex items-center justify-between pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-[#070B14] border border-white/10 text-[10px] text-[#A0AEC0] font-mono font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/portfolio"
                    className="p-2.5 rounded-full bg-[#070B14] border border-white/10 text-white group-hover:bg-[#8B5CF6] group-hover:text-white group-hover:border-[#8B5CF6] transition-all shadow-md"
                    aria-label={`View ${project.title} project details`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Portfolio CTA */}
        <div className="mt-14 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] transition-all"
          >
            <span>View Full Portfolio &amp; Case Studies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
