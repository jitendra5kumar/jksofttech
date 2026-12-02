"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Sparkles,
  Search,
  X,
  ExternalLink,
  CheckCircle2,
  Layers,
  ArrowRight,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/sections/CtaBanner";
import { PORTFOLIO_PROJECTS } from "@/data/portfolio";
import { ProjectItem } from "@/types";

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories = [
    "All",
    "Web Applications",
    "Mobile Applications",
    "Websites",
    "E-commerce",
    "Branding",
  ];

  const filteredProjects = PORTFOLIO_PROJECTS.filter((p) => {
    const matchesCategory =
      activeCategory === "All" || p.category === activeCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14] text-white">
      {/* Header */}
      <section className="relative py-16 sm:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#111C2E] border border-[#8B5CF6]/30 text-xs font-mono font-bold text-[#A78BFA] mb-6 shadow-[0_0_20px_rgba(139,92,246,0.2)]">
            <Sparkles className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span>SELECTED CLIENT PRODUCTIONS</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight max-w-4xl mx-auto leading-tight">
            Proof in Action: Case Studies of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
              High-Growth Engineering.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#A0AEC0] max-w-2xl mx-auto leading-relaxed font-sans">
            Explore our portfolio of high-performance web applications, mobile platforms, 3D interactive experiences, and commercial ecommerce stores.
          </p>

          <p className="mt-4 text-xs font-mono text-gray-500">
            * All showcased case studies represent agency client demo productions and architectural benchmarks.
          </p>
        </div>
      </section>

      {/* Filter and Search Controls */}
      <section className="py-10 border-b border-white/[0.08] bg-[#0B1220]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Category pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-mono transition-all duration-200 ${
                    activeCategory === cat
                      ? "bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white font-bold shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                      : "bg-[#111C2E] border border-white/10 text-gray-400 hover:text-white hover:border-[#8B5CF6]/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search bar */}
            <div className="relative w-full md:w-72">
              <input
                type="text"
                placeholder="Search by tech or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#111C2E] border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#8B5CF6] pl-9 shadow-inner transition-colors"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProjects.length === 0 ? (
            <div className="text-center py-20 text-[#A0AEC0] font-mono">
              No case studies found matching &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group rounded-3xl bg-[#111C2E]/80 border border-white/10 overflow-hidden hover:border-[#8B5CF6]/50 transition-all duration-300 flex flex-col justify-between shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(139,92,246,0.3)] cursor-pointer backdrop-blur-xl"
                >
                  {/* Thumbnail */}
                  <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#070B14] border-b border-white/[0.08]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111C2E] via-transparent to-black/60" />

                    <div className="absolute top-4 left-4">
                      <span className="px-3.5 py-1 rounded-full bg-[#0B1220]/90 border border-white/10 text-[11px] font-mono text-[#A78BFA] font-bold backdrop-blur-md shadow-sm">
                        {project.category}
                      </span>
                    </div>

                    <div className="absolute top-4 right-4">
                      <span className="text-xs font-mono text-white bg-[#0B1220]/90 px-3 py-1 rounded-full border border-white/10 font-bold backdrop-blur-md shadow-sm">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-8 space-y-4">
                    <div className="text-xs text-[#06B6D4] font-mono font-medium">
                      {project.client}
                    </div>
                    <h3 className="text-2xl font-bold font-display text-white group-hover:text-[#A78BFA] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#A0AEC0] leading-relaxed font-sans line-clamp-2">
                      {project.description}
                    </p>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-2 py-3 border-y border-white/[0.08]">
                      {project.metrics.map((m, mIdx) => (
                        <div key={mIdx}>
                          <div className="text-base font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-200 font-display">
                            {m.value}
                          </div>
                          <div className="text-[10px] text-gray-400 font-mono truncate">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tags */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md bg-[#070B14] border border-white/10 text-[10px] text-gray-300 font-mono font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        className="px-3.5 py-1.5 rounded-full bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 text-xs font-bold text-[#A78BFA] group-hover:bg-[#8B5CF6] group-hover:text-white transition-all flex items-center space-x-1 shadow-sm"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0B1220] border border-white/10 p-6 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.9)] text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-[#111C2E] hover:bg-[#1e2d48] text-gray-400 hover:text-white border border-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-56 sm:h-64 rounded-2xl overflow-hidden mb-6 bg-[#070B14] border border-white/10">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="px-3 py-1 rounded-full bg-[#111C2E]/90 border border-white/10 text-xs font-mono font-bold text-[#A78BFA] shadow-sm">
                  {selectedProject.category}
                </span>
              </div>
            </div>

            <div className="text-xs text-[#06B6D4] font-mono">
              {selectedProject.client} &bull; {selectedProject.year}
            </div>

            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mt-1 mb-4">
              {selectedProject.title}
            </h3>

            <p className="text-sm text-[#A0AEC0] font-sans leading-relaxed mb-6">
              {selectedProject.description}
            </p>

            {/* Performance Telemetry */}
            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] font-bold mb-3">
                Key Performance Metrics:
              </h4>
              <div className="grid grid-cols-3 gap-3">
                {selectedProject.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[#111C2E] border border-white/10 text-center"
                  >
                    <div className="text-xl font-black text-white font-display">
                      {metric.value}
                    </div>
                    <div className="text-xs text-gray-400 font-mono mt-0.5">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech stack tags */}
            <div className="mb-8">
              <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 font-bold mb-2">
                Technologies Utilized:
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg bg-[#070B14] border border-white/10 text-xs text-gray-300 font-mono font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal CTAs */}
            <div className="flex items-center space-x-4 pt-4 border-t border-white/10">
              <Link
                href="/contact"
                className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-xs text-center shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all"
              >
                Inquire About Similar Architecture
              </Link>
              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-3.5 rounded-xl bg-[#111C2E] hover:bg-[#1a283e] border border-white/10 text-gray-300 font-semibold text-xs transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <CtaBanner
        title="Ready to Build Your Next"
        highlight="Flagship Digital Product?"
        subtitle="Let's schedule a strategy session to evaluate technical feasibility and estimate project scope."
      />
    </div>
  );
}
