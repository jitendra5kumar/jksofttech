"use client";

import React from "react";

const PARTNERS = [
  { name: "Vercel Enterprise", category: "Edge Cloud" },
  { name: "Amazon Web Services", category: "Cloud Infrastructure" },
  { name: "Google Cloud Platform", category: "AI & BigQuery" },
  { name: "OpenAI API", category: "Language Models" },
  { name: "Stripe Connect", category: "Fintech & Payments" },
  { name: "Shopify Plus", category: "Headless Commerce" },
  { name: "Cloudflare", category: "DDoS & CDN" },
  { name: "Figma Partner", category: "Design Ecosystem" },
];

export default function PartnersMarquee() {
  return (
    <section className="py-12 border-y border-white/[0.08] bg-[#0B1220] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <p className="text-center text-xs font-mono uppercase tracking-widest text-[#A0AEC0] font-semibold">
          Trusted By Visionary Leaders &amp; Powered By Modern Cloud Tech
        </p>
      </div>

      <div className="flex overflow-hidden select-none space-x-12 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="flex shrink-0 items-center justify-around space-x-12 animate-marquee">
          {PARTNERS.concat(PARTNERS).map((partner, idx) => (
            <div
              key={idx}
              className="flex items-center space-x-3 px-6 py-3 rounded-2xl bg-[#111C2E]/90 border border-white/10 shadow-lg backdrop-blur-md"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6]" />
              <div>
                <span className="text-sm font-bold text-white font-sans tracking-wide">
                  {partner.name}
                </span>
                <span className="block text-[10px] text-[#A0AEC0] font-mono">
                  {partner.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
