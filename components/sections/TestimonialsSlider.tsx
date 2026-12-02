"use client";

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS_DATA } from "@/data/testimonials";

export default function TestimonialsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prevIdx) =>
      prevIdx === 0 ? TESTIMONIALS_DATA.length - 1 : prevIdx - 1
    );
  };

  const next = () => {
    setCurrentIndex((prevIdx) =>
      prevIdx === TESTIMONIALS_DATA.length - 1 ? 0 : prevIdx + 1
    );
  };

  const current = TESTIMONIALS_DATA[currentIndex];

  return (
    <section className="py-24 relative overflow-hidden bg-[#0B1220] border-y border-white/[0.08]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="CLIENT REVIEWS & PROOF"
          title="Trusted by Visionary"
          highlight="Founders & CTOs"
          description="Hear what technology and marketing leaders say about partnering with SOFT SOLUTION."
        />

        <div className="max-w-4xl mx-auto mt-12">
          <div className="relative p-8 sm:p-14 rounded-3xl bg-[#111C2E]/80 border border-white/10 shadow-[0_15px_45px_rgba(0,0,0,0.7)] overflow-hidden backdrop-blur-xl">
            {/* Ambient quote mark */}
            <Quote className="absolute top-6 right-8 w-24 h-24 text-white/5 pointer-events-none" />

            {/* Stars */}
            <div className="flex items-center space-x-1 mb-6">
              {[...Array(current.rating)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-amber-400 fill-amber-400"
                />
              ))}
              <span className="text-xs font-mono text-[#A0AEC0] ml-2 font-bold">
                5.0 Verified Review
              </span>
            </div>

            {/* Content */}
            <p className="text-lg sm:text-2xl font-display text-white font-medium leading-relaxed italic">
              &ldquo;{current.content}&rdquo;
            </p>

            {/* Author */}
            <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#8B5CF6] shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                />
                <div>
                  <h4 className="text-base font-bold text-white font-sans">
                    {current.name}
                  </h4>
                  <p className="text-xs text-[#A0AEC0] font-mono">
                    {current.role} &bull; {current.company}
                  </p>
                  <p className="text-[11px] text-[#8B5CF6] font-mono mt-0.5 font-bold">
                    Project: {current.projectType}
                  </p>
                </div>
              </div>

              {/* Navigation Arrows */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={prev}
                  className="p-3 rounded-full bg-[#070B14] border border-white/10 text-white hover:bg-[#8B5CF6] hover:border-[#8B5CF6] transition-all shadow-md"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={next}
                  className="p-3 rounded-full bg-[#070B14] border border-white/10 text-white hover:bg-[#8B5CF6] hover:border-[#8B5CF6] transition-all shadow-md"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center items-center space-x-2 mt-6">
            {TESTIMONIALS_DATA.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx
                    ? "w-8 bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6]"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
