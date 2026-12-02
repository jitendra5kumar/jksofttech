import { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Cpu,
  Bot,
  Zap,
  Sparkles,
  Database,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/sections/CtaBanner";

const NeuralCore3D = dynamic(() => import("@/components/3d/NeuralCore3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[450px] sm:h-[550px] flex items-center justify-center">
      <div className="w-24 h-24 rounded-full border-2 border-[#635BFF]/20 border-t-[#635BFF] animate-spin" />
    </div>
  ),
});

export const metadata: Metadata = {
  title: "AI Integration & Automation – Custom LLMs, RAG & Autonomous Agents | SOFT SOLUTION",
  description:
    "Enterprise AI integration: private Retrieval-Augmented Generation (RAG) knowledge pipelines, autonomous workflow agents, custom fine-tuned LLMs, and predictive models.",
};

const AI_CAPABILITIES = [
  {
    title: "Private Enterprise RAG Systems",
    desc: "Ingest your company documents, knowledge bases, and customer tickets into encrypted Pinecone vector databases for instant semantic search.",
    icon: Database,
  },
  {
    title: "Autonomous Customer Support Agents",
    desc: "Conversational AI agents capable of resolving 70%+ of customer inquiries with human sentiment awareness and seamless live-agent escalation.",
    icon: Bot,
  },
  {
    title: "Automated Robotic Process Workflows (RPA)",
    desc: "Eliminate repetitive manual data entry, PDF document extraction, and cross-platform invoice reconciliation with intelligent AI bots.",
    icon: Zap,
  },
  {
    title: "Custom LLM Fine-Tuning & Prompt Tuning",
    desc: "Fine-tune open-source models (Llama 3, Mistral) or OpenAI GPT models on your proprietary domain data for zero hallucinations.",
    icon: Cpu,
  },
  {
    title: "Predictive Analytics & Churn Modeling",
    desc: "Machine learning regression and classification algorithms predicting customer churn, lifetime value, and demand spikes in advance.",
    icon: Sparkles,
  },
  {
    title: "Zero-Data-Retention Security",
    desc: "Enterprise privacy standards ensuring your proprietary trade secrets and client information are never used to train public foundational models.",
    icon: ShieldAlert,
  },
];

export default function AiIntegrationPage() {
  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14] text-white">
      {/* Hero with 3D Neural Core */}
      <section className="relative py-12 sm:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#111C2E] border border-[#8B5CF6]/30 text-xs font-mono text-[#A78BFA] shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                <Cpu className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>ENTERPRISE ARTIFICIAL INTELLIGENCE &amp; AGENTS</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight leading-tight">
                Unlock Enterprise Superpowers with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
                  Custom AI &amp; Automation.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#A0AEC0] font-sans leading-relaxed">
                Transform your business operations with intelligent conversational copilots, private retrieval-augmented generation (RAG) pipelines, and autonomous workflow automations that cut overhead by 70%.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
                <Link
                  href="/contact?service=ai-integration"
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] transition-all text-center flex items-center justify-center space-x-2"
                >
                  <span>Build Your AI Agent</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="px-8 py-3.5 rounded-xl bg-[#111C2E] border border-white/10 text-white font-semibold text-sm hover:bg-[#1a283e] hover:border-[#8B5CF6]/40 shadow-sm transition-all text-center"
                >
                  <span>View AI Deployments</span>
                </Link>
              </div>

              <div className="pt-6 border-t border-white/[0.08] flex flex-wrap gap-4 text-xs font-mono text-gray-400">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Sub-50ms Inference Speeds</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Zero Data Retention Privacy</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>OpenAI, Anthropic &amp; Open Models</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <NeuralCore3D />
              <div className="text-center -mt-6">
                <span className="text-[11px] font-mono text-gray-400 bg-[#0B1220]/90 px-3 py-1 rounded-full border border-white/10 shadow-sm backdrop-blur-md">
                  Interactive 3D Neural Synapse Core &bull; Drag to rotate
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
            badge="AI MODULES & SERVICES"
            title="Next-Generation AI"
            highlight="Capabilities"
            description="Built to help ambitious teams out-automate and out-scale their competition."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {AI_CAPABILITIES.map((cap, idx) => {
              const Icon = cap.icon;
              return (
                <div
                  key={idx}
                  className="p-8 rounded-3xl bg-[#111C2E]/80 border border-white/10 hover:border-[#8B5CF6]/50 transition-all duration-300 shadow-[0_10px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(139,92,246,0.3)] backdrop-blur-xl group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center text-[#A78BFA] mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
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
        title="Ready to Deploy AI Into Your"
        highlight="Core Operations?"
        subtitle="Book an exploratory AI roadmap session to identify high-ROI automation opportunities."
        primaryBtnText="Initiate AI Discovery"
        primaryBtnHref="/contact?service=ai-integration"
      />
    </div>
  );
}
