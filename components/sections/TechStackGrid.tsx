"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { TECH_STACK } from "@/data/process";

export default function TechStackGrid() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#070B14]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="MODERN CLOUD & 3D STACK"
          title="Powered by Today's Most"
          highlight="Advanced Technologies"
          description="We avoid legacy bloat. We build exclusively on resilient, cloud-native frameworks and real-time graphics engines."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-12">
          {TECH_STACK.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              whileHover={{ y: -6, rotateZ: idx % 2 === 0 ? 1.5 : -1.5 }}
              className="p-5 rounded-2xl bg-[#111C2E]/80 border border-white/10 hover:border-[#8B5CF6]/50 hover:bg-[#111C2E] transition-all text-center group shadow-[0_10px_25px_rgba(0,0,0,0.6)] hover:shadow-[0_0_30px_rgba(139,92,246,0.35)] cursor-pointer backdrop-blur-xl"
            >
              <div className="text-3xl mb-3 transform group-hover:scale-125 transition-transform duration-300">
                {tech.logo}
              </div>
              <div className="text-sm font-bold text-white font-sans group-hover:text-[#8B5CF6] transition-colors">
                {tech.name}
              </div>
              <div className="text-[11px] text-[#A0AEC0] font-mono mt-1 font-medium">
                {tech.category}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
