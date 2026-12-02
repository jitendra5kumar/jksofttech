import { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ShoppingCart,
  CreditCard,
  Zap,
  Globe,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Package,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/sections/CtaBanner";

const EcommerceStore3D = dynamic(() => import("@/components/3d/EcommerceStore3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[450px] sm:h-[550px] flex items-center justify-center">
      <div className="w-24 h-24 rounded-full border-2 border-[#635BFF]/20 border-t-[#635BFF] animate-spin" />
    </div>
  ),
});

export const metadata: Metadata = {
  title: "E-Commerce Development – Headless Shopify Plus & Next.js Commerce | SOFT SOLUTION",
  description:
    "High-converting headless e-commerce platforms engineered with Shopify Plus, Next.js Commerce, 3D product visualizers, and sub-second 1-click checkout funnels.",
};

const ECOM_FEATURES = [
  {
    title: "Headless Shopify Plus Architecture",
    desc: "Decouple your frontend for sub-second load times while utilizing Shopify's world-class checkout and back-office order routing.",
    icon: ShoppingCart,
  },
  {
    title: "Interactive 3D Product Visualizers",
    desc: "WebGL 360-degree interactive product models and AR previews proven to boost conversion rates and reduce return rates by up to 35%.",
    icon: Zap,
  },
  {
    title: "1-Click Frictionless Checkouts",
    desc: "Native Apple Pay, Google Pay, Shop Pay, and Klarna integrations eliminating cart abandonment friction points.",
    icon: CreditCard,
  },
  {
    title: "Global Multi-Currency & Localized Tax",
    desc: "Automated VAT/GST calculation, localized currency conversions, and multi-warehouse international shipping rules.",
    icon: Globe,
  },
  {
    title: "ERP & Inventory Synchronization",
    desc: "Real-time bidirectional synchronization with NetSuite, SAP, Klaviyo, and warehouse management systems (WMS).",
    icon: Package,
  },
  {
    title: "Conversion Rate Optimization (CRO)",
    desc: "Dynamic bundle builders, personalized product recommendations, and behavioral cart recovery funnels.",
    icon: TrendingUp,
  },
];

export default function EcommercePage() {
  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14] text-white">
      {/* Hero with 3D Ecommerce Display */}
      <section className="relative py-12 sm:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#111C2E] border border-[#8B5CF6]/30 text-xs font-mono text-[#A78BFA] shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                <ShoppingCart className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>HIGH-CONVERSION E-COMMERCE ENGINEERING</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-tight">
                Headless Digital Storefronts Built for{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
                  Record GMV Sales.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#A0AEC0] font-sans leading-relaxed">
                We combine blazing sub-second page performance, interactive 3D product previews, and frictionless 1-click checkout funnels that turn casual browsers into repeat customers.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
                <Link
                  href="/contact?service=ecommerce"
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] transition-all text-center flex items-center justify-center space-x-2"
                >
                  <span>Launch Your Storefront</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="px-8 py-3.5 rounded-xl bg-[#111C2E] border border-white/10 text-white font-semibold text-sm hover:bg-[#1a283e] hover:border-[#8B5CF6]/40 shadow-sm transition-all text-center"
                >
                  <span>View E-Commerce Work</span>
                </Link>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap gap-4 text-xs font-mono text-gray-400">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>+44% Average Order Value (AOV)</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Shopify Plus Certified</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Sub-Second Page Loads</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <EcommerceStore3D />
              <div className="text-center -mt-6">
                <span className="text-[11px] font-mono text-gray-400 bg-[#0B1220]/90 px-3 py-1 rounded-full border border-white/10 shadow-sm backdrop-blur-md">
                  Interactive 3D Store Showcase &bull; Drag to rotate
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 bg-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="HEADLESS COMMERCE FEATURES"
            title="Engineered for"
            highlight="Unprecedented Conversion"
            description="We build commerce platforms that shatter industry conversion norms and scale without breaking under viral launch traffic."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {ECOM_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-[#8B5CF6]/50 transition-all duration-300 shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(139,92,246,0.3)] backdrop-blur-xl group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center text-[#A78BFA] mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-display text-white group-hover:text-[#A78BFA] transition-colors mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-[#A0AEC0] font-sans leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        title="Ready to Build Your Next-Gen"
        highlight="E-Commerce Storefront?"
        subtitle="Schedule a consultation with our Headless Shopify and Next.js Commerce engineers."
        primaryBtnText="Start Store Discovery"
        primaryBtnHref="/contact?service=ecommerce"
      />
    </div>
  );
}
