import { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Smartphone,
  Apple,
  Cpu,
  Layers,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ArrowRight,
  Bell,
  Activity,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/sections/CtaBanner";

const Phone3D = dynamic(() => import("@/components/3d/Phone3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[450px] sm:h-[550px] flex items-center justify-center">
      <div className="w-24 h-24 rounded-full border-2 border-[#635BFF]/20 border-t-[#635BFF] animate-spin" />
    </div>
  ),
});

export const metadata: Metadata = {
  title: "Mobile App Development – iOS, Android & React Native | SOFT SOLUTION",
  description:
    "Engineering high-performance native iOS, Android, and cross-platform React Native mobile applications with 60fps animations and offline-first cloud sync.",
};

const MOBILE_CAPABILITIES = [
  {
    title: "iOS Native App Development",
    desc: "Crafted in Swift and SwiftUI, harnessing Metal graphics, Apple Pay, FaceID, and seamless iOS ecosystem integrations.",
    icon: Smartphone,
    tag: "Swift & SwiftUI",
  },
  {
    title: "Android Native App Development",
    desc: "Engineered in Kotlin using Jetpack Compose, optimized for fragmentation across thousands of modern Android devices.",
    icon: Cpu,
    tag: "Kotlin",
  },
  {
    title: "Cross-Platform React Native",
    desc: "Single codebase, dual native output. Cut time to market by 40% without compromising on buttery smooth 60fps animations.",
    icon: Layers,
    tag: "React Native & Expo",
  },
  {
    title: "Real-Time Cloud & WebSocket Sync",
    desc: "Offline-first data caching, instant biometric authentication, push notification gateways, and sub-10ms data sync.",
    icon: Zap,
    tag: "WebSockets & GraphQL",
  },
  {
    title: "App Store Optimization (ASO)",
    desc: "Keyword research, localized app store screenshots, and metadata architectures designed to secure top organic ranks.",
    icon: Activity,
    tag: "ASO Strategy",
  },
  {
    title: "Mobile Security & SLA Maintenance",
    desc: "End-to-end payload encryption, biometric key storage, continuous OS updates, and 24/7 crash telemetry tracking.",
    icon: ShieldCheck,
    tag: "HIPAA / FinTech Ready",
  },
];

export default function MobileAppDevelopmentPage() {
  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14] text-white">
      {/* Hero with 3D Phone */}
      <section className="relative py-12 sm:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[#8B5CF6]/10 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#111C2E] border border-[#8B5CF6]/30 text-xs font-mono text-[#A78BFA] shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                <Smartphone className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>NATIVE &amp; CROSS-PLATFORM MOBILE ENGINEERING</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-tight">
                Immersive Mobile Apps Built for{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
                  iOS &amp; Android.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#A0AEC0] font-sans leading-relaxed">
                From concept and UI/UX design to App Store approval and global scaling, we engineer native and React Native mobile apps with fluid performance and offline-first capabilities.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
                <Link
                  href="/contact?service=mobile-app-development"
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] transition-all text-center flex items-center justify-center space-x-2"
                >
                  <span>Build Your Mobile App</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="px-8 py-3.5 rounded-xl bg-[#111C2E] border border-white/10 text-white font-semibold text-sm hover:bg-[#1a283e] hover:border-[#8B5CF6]/40 shadow-sm transition-all text-center"
                >
                  <span>View Mobile Case Studies</span>
                </Link>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap gap-4 text-xs font-mono text-gray-400">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>60 FPS Fluid UI</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Biometric Security</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>100% App Store Acceptance</span>
                </span>
              </div>
            </div>

            {/* Right 3D Phone */}
            <div className="lg:col-span-6 relative">
              <Phone3D />
              <div className="text-center -mt-6">
                <span className="text-[11px] font-mono text-gray-400 bg-[#0B1220]/90 px-3 py-1 rounded-full border border-white/10 shadow-sm backdrop-blur-md">
                  Interactive 3D Smartphone &bull; Drag to rotate
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-24 bg-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="MOBILE SPECIALIZATIONS"
            title="Complete Mobile App"
            highlight="Engineering Stack"
            description="We build robust mobile products capable of scaling to hundreds of thousands of concurrent daily active users."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {MOBILE_CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-[#8B5CF6]/50 transition-all duration-300 shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(139,92,246,0.3)] backdrop-blur-xl group"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center text-[#A78BFA] group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono text-gray-300 px-2.5 py-1 rounded bg-[#070B14] border border-white/10">
                      {cap.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-display text-white group-hover:text-[#A78BFA] transition-colors mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-[#A0AEC0] font-sans leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CtaBanner
        title="Ready to Ship Your App to"
        highlight="The App Store & Google Play?"
        subtitle="Schedule a free technical architecture consultation with our lead mobile engineers."
        primaryBtnText="Start Mobile Discovery"
        primaryBtnHref="/contact?service=mobile-app-development"
      />
    </div>
  );
}
