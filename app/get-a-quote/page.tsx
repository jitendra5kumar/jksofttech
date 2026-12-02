"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Send,
  Layers,
  Globe,
  Smartphone,
  TrendingUp,
  Search,
  Figma,
  ShieldCheck,
  Check,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

export default function GetAQuotePage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    service: "Website Development",
    projectType: "Full Custom Build",
    budget: "₹50,000 – ₹1,50,000",
    timeline: "2 to 3 Months",
    projectName: "",
    projectDescription: "",
    features: [] as string[],
    fullName: "",
    email: "",
    phone: "",
    company: "",
  });

  const [error, setError] = useState("");

  const SERVICES_OPTIONS = [
    { name: "Website Development", icon: Globe, desc: "High-speed Next.js corporate and promotional platforms." },
    { name: "Mobile App Development", icon: Smartphone, desc: "Native iOS/Android or React Native applications." },
    { name: "Digital Marketing & Ads", icon: TrendingUp, desc: "Paid media acquisition, Meta & Google ad campaigns." },
    { name: "SEO & Authority", icon: Search, desc: "Technical audits, keywords and top Google rankings." },
    { name: "UI/UX & Design Systems", icon: Figma, desc: "Figma interactive prototypes, design tokens and UI." },
    { name: "Enterprise SaaS App", icon: Layers, desc: "Complex cloud web platforms, microservices and APIs." },
  ];

  const PROJECT_TYPES = [
    "Full Custom Build (From Scratch)",
    "Redesign & Architecture Modernization",
    "Feature Expansion & Performance Boost",
    "Ongoing Monthly Dedicated Retainer",
  ];

  const BUDGET_RANGES = [
    { label: "₹25,000 – ₹50,000", desc: "Landing pages, basic websites, or focused audit sprints." },
    { label: "₹50,000 – ₹1,50,000", desc: "Production websites or cross-platform mobile apps." },
    { label: "₹1,50,000 – ₹3,50,000", desc: "Enterprise cloud platforms & comprehensive 3D web apps." },
    { label: "₹3,50,000+", desc: "Full-scale custom software suite & multi-channel campaigns." },
  ];

  const FEATURES_LIST = [
    "Interactive 3D Three.js Elements",
    "CMS (Sanity / Strapi / Headless)",
    "Payment Gateway / Stripe Integration",
    "User Authentication & Roles (SSO)",
    "Push Notifications & Real-Time Sync",
    "Multi-Language Localization",
    "API Integrations & Webhooks",
    "Technical SEO & Schema Markup",
  ];

  const toggleFeature = (feat: string) => {
    if (formData.features.includes(feat)) {
      setFormData({
        ...formData,
        features: formData.features.filter((f) => f !== feat),
      });
    } else {
      setFormData({
        ...formData,
        features: [...formData.features, feat],
      });
    }
  };

  const handleNext = () => {
    setError("");
    if (currentStep === 4) {
      if (!formData.projectName.trim() || !formData.projectDescription.trim()) {
        setError("Please provide a project name and brief description.");
        return;
      }
    }
    if (currentStep === 5) {
      if (!formData.fullName.trim() || !formData.email.trim()) {
        setError("Please enter your name and email.");
        return;
      }
      if (!formData.email.includes("@")) {
        setError("Please enter a valid email address.");
        return;
      }
    }
    setCurrentStep((prev) => Math.min(prev + 1, 6));
  };

  const handlePrev = () => {
    setError("");
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14] text-white">
      {/* Header */}
      <section className="relative py-14 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#111C2E] border border-[#8B5CF6]/30 text-xs font-mono font-bold text-[#A78BFA] mb-4 shadow-[0_0_20px_rgba(139,92,246,0.2)]">
            <Sparkles className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span>INSTANT PROJECT ESTIMATOR</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
            Scope Your Project &amp;{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
              Get an Immediate Quote.
            </span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-[#A0AEC0] font-sans">
            Complete this 6-step project configurator to receive an itemized proposal and timeline.
          </p>
        </div>
      </section>

      {/* Multi-Step Wizard Container */}
      <section className="py-16 bg-[#0B1220]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Step Progress Indicators */}
          <div className="mb-12">
            <div className="flex items-center justify-between relative">
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-white/10 z-0" />
              <div
                className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] z-0 transition-all duration-300"
                style={{ width: `${((currentStep - 1) / 5) * 100}%` }}
              />

              {[1, 2, 3, 4, 5, 6].map((step) => {
                const isCompleted = step < currentStep;
                const isCurrent = step === currentStep;

                return (
                  <div key={step} className="relative z-10 flex flex-col items-center">
                    <button
                      onClick={() => {
                        if (step < currentStep) setCurrentStep(step);
                      }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all ${
                        isCurrent
                          ? "bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white ring-4 ring-[#8B5CF6]/30 shadow-[0_0_20px_rgba(139,92,246,0.5)]"
                          : isCompleted
                          ? "bg-emerald-500 text-white"
                          : "bg-[#111C2E] border border-white/10 text-gray-400"
                      }`}
                    >
                      {isCompleted ? <Check className="w-4 h-4" /> : step}
                    </button>
                    <span className="hidden sm:block text-[10px] font-mono text-gray-400 font-semibold mt-2">
                      {step === 1 && "Service"}
                      {step === 2 && "Type"}
                      {step === 3 && "Budget"}
                      {step === 4 && "Scope"}
                      {step === 5 && "Contact"}
                      {step === 6 && "Review"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Form Card */}
          <div className="p-8 sm:p-12 rounded-3xl bg-[#111C2E]/80 border border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.6)] backdrop-blur-xl relative min-h-[460px] flex flex-col justify-between">
            {submitted ? (
              <div className="text-center py-12 space-y-6">
                <div className="w-20 h-20 rounded-full bg-emerald-950/60 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto shadow-sm">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-display font-bold text-white">
                  Project Scope Submitted!
                </h2>
                <p className="text-[#A0AEC0] text-sm max-w-lg mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#A78BFA]">{formData.fullName}</strong>. Our lead solutions architect has received your scope for <strong className="text-white">{formData.projectName || "your project"}</strong> and will reply with a detailed proposal within 24 hours.
                </p>
                <div className="pt-6">
                  <Link
                    href="/"
                    className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-xs shadow-[0_0_20px_rgba(139,92,246,0.3)] inline-flex items-center space-x-2 transition-all hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]"
                  >
                    <span>Return to Homepage</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <div>
                {error && (
                  <div className="mb-6 p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-red-300 text-xs font-semibold">
                    {error}
                  </div>
                )}

                {/* STEP 1: Select Service */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] font-bold">
                        Step 1 of 6
                      </span>
                      <h2 className="text-2xl font-bold font-display text-white mt-1">
                        Select Primary Discipline
                      </h2>
                      <p className="text-xs text-[#A0AEC0] font-sans mt-0.5">
                        Choose the primary solution required for your initiative.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {SERVICES_OPTIONS.map((srv) => {
                        const Icon = srv.icon;
                        const isSelected = formData.service === srv.name;
                        return (
                          <div
                            key={srv.name}
                            onClick={() =>
                              setFormData({ ...formData, service: srv.name })
                            }
                            className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-start space-x-4 ${
                              isSelected
                                ? "bg-[#8B5CF6]/15 border-[#8B5CF6] shadow-[0_0_20px_rgba(139,92,246,0.2)]"
                                : "bg-[#070B14] border-white/10 hover:border-[#8B5CF6]/40"
                            }`}
                          >
                            <div
                              className={`p-2.5 rounded-xl ${
                                isSelected
                                  ? "bg-[#8B5CF6] text-white"
                                  : "bg-[#111C2E] text-gray-300"
                              }`}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-white font-sans">
                                {srv.name}
                              </div>
                              <p className="text-xs text-[#A0AEC0] mt-1">
                                {srv.desc}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 2: Project Type */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] font-bold">
                        Step 2 of 6
                      </span>
                      <h2 className="text-2xl font-bold font-display text-white mt-1">
                        Select Project Engagement Type
                      </h2>
                      <p className="text-xs text-[#A0AEC0] font-sans mt-0.5">
                        What stage is your product in?
                      </p>
                    </div>

                    <div className="space-y-3">
                      {PROJECT_TYPES.map((type) => {
                        const isSelected = formData.projectType === type;
                        return (
                          <div
                            key={type}
                            onClick={() =>
                              setFormData({ ...formData, projectType: type })
                            }
                            className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                              isSelected
                                ? "bg-[#8B5CF6]/15 border-[#8B5CF6] shadow-[0_0_20px_rgba(139,92,246,0.2)]"
                                : "bg-[#070B14] border-white/10 hover:border-white/20"
                            }`}
                          >
                            <span className="text-sm font-bold text-white">
                              {type}
                            </span>
                            <div
                              className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                                isSelected
                                  ? "border-[#8B5CF6] bg-[#8B5CF6] text-white"
                                  : "border-white/20"
                              }`}
                            >
                              {isSelected && <Check className="w-3.5 h-3.5" />}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-4">
                      <label className="block text-xs font-mono text-gray-300 mb-2 font-bold">
                        Desired Launch Timeline
                      </label>
                      <select
                        value={formData.timeline}
                        onChange={(e) =>
                          setFormData({ ...formData, timeline: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                      >
                        <option value="Urgent (Under 1 Month)">Urgent (Under 1 Month)</option>
                        <option value="1 to 2 Months">1 to 2 Months</option>
                        <option value="2 to 3 Months">2 to 3 Months (Standard)</option>
                        <option value="Flexible Timeline">Flexible Timeline</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* STEP 3: Budget Range */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] font-bold">
                        Step 3 of 6
                      </span>
                      <h2 className="text-2xl font-bold font-display text-white mt-1">
                        Select Budget Range
                      </h2>
                      <p className="text-xs text-[#A0AEC0] font-sans mt-0.5">
                        Helps us tailor our architecture and feature tier.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {BUDGET_RANGES.map((b) => {
                        const isSelected = formData.budget === b.label;
                        return (
                          <div
                            key={b.label}
                            onClick={() =>
                              setFormData({ ...formData, budget: b.label })
                            }
                            className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                              isSelected
                                ? "bg-[#06B6D4]/15 border-[#06B6D4] shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                                : "bg-[#070B14] border-white/10 hover:border-white/20"
                            }`}
                          >
                            <div className="text-lg font-black text-white font-display">
                              {b.label}
                            </div>
                            <p className="text-xs text-[#A0AEC0] mt-1">
                              {b.desc}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 4: Project Scope & Features */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] font-bold">
                        Step 4 of 6
                      </span>
                      <h2 className="text-2xl font-bold font-display text-white mt-1">
                        Project Details &amp; Desired Features
                      </h2>
                      <p className="text-xs text-[#A0AEC0] font-sans mt-0.5">
                        Tell us what you are building.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-gray-300 mb-2 font-bold">
                        Project Name or Working Title *
                      </label>
                      <input
                        type="text"
                        value={formData.projectName}
                        onChange={(e) =>
                          setFormData({ ...formData, projectName: e.target.value })
                        }
                        placeholder="e.g. NextGen WebGL Portal"
                        className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-gray-300 mb-2 font-bold">
                        Project Description &amp; Core Objective *
                      </label>
                      <textarea
                        rows={3}
                        value={formData.projectDescription}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            projectDescription: e.target.value,
                          })
                        }
                        placeholder="What problem does this product solve? What are the key success metrics?"
                        className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-gray-300 mb-2 font-bold">
                        Select Specialized Capabilities Needed:
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {FEATURES_LIST.map((feat) => {
                          const isChecked = formData.features.includes(feat);
                          return (
                            <button
                              key={feat}
                              type="button"
                              onClick={() => toggleFeature(feat)}
                              className={`p-2.5 rounded-xl border text-left text-xs font-mono transition-all ${
                                isChecked
                                  ? "bg-[#8B5CF6]/20 border-[#8B5CF6] text-[#A78BFA] font-bold shadow-sm"
                                  : "bg-[#070B14] border-white/10 text-gray-400 hover:border-white/20"
                              }`}
                            >
                              {feat}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 5: Contact Details */}
                {currentStep === 5 && (
                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] font-bold">
                        Step 5 of 6
                      </span>
                      <h2 className="text-2xl font-bold font-display text-white mt-1">
                        Where Should We Send Your Estimate?
                      </h2>
                      <p className="text-xs text-[#A0AEC0] font-sans mt-0.5">
                        Direct contact coordinates for your proposal document.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono text-gray-300 mb-2 font-bold">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({ ...formData, fullName: e.target.value })
                          }
                          placeholder="e.g. Elena Rostova"
                          className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-gray-300 mb-2 font-bold">
                          Business Email *
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="elena@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-gray-300 mb-2 font-bold">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="+1 (555) 000-0000"
                          className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-gray-300 mb-2 font-bold">
                          Company / Organization
                        </label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData({ ...formData, company: e.target.value })
                          }
                          placeholder="e.g. Lumina Technologies"
                          className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 text-sm text-white focus:outline-none focus:border-[#8B5CF6]"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 6: Review & Submit */}
                {currentStep === 6 && (
                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] font-bold">
                        Step 6 of 6
                      </span>
                      <h2 className="text-2xl font-bold font-display text-white mt-1">
                        Review Your Project Specification
                      </h2>
                      <p className="text-xs text-[#A0AEC0] font-sans mt-0.5">
                        Confirm your parameters prior to transmission to our architects.
                      </p>
                    </div>

                    <div className="p-6 rounded-2xl bg-[#070B14] border border-white/10 space-y-4 text-xs font-mono">
                      <div className="flex justify-between border-b border-white/10 pb-2">
                        <span className="text-gray-400">Selected Discipline:</span>
                        <span className="text-[#A78BFA] font-bold">{formData.service}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 pb-2">
                        <span className="text-gray-400">Engagement Type:</span>
                        <span className="text-white font-bold">{formData.projectType}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 pb-2">
                        <span className="text-gray-400">Estimated Budget:</span>
                        <span className="text-[#06B6D4] font-bold">{formData.budget}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 pb-2">
                        <span className="text-gray-400">Target Timeline:</span>
                        <span className="text-white font-bold">{formData.timeline}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 pb-2">
                        <span className="text-gray-400">Project Name:</span>
                        <span className="text-white font-bold">{formData.projectName || "N/A"}</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 pb-2">
                        <span className="text-gray-400">Client / Contact:</span>
                        <span className="text-white font-bold">{formData.fullName} ({formData.email})</span>
                      </div>
                      {formData.features.length > 0 && (
                        <div>
                          <span className="text-gray-400 block mb-1">Features Requested:</span>
                          <div className="flex flex-wrap gap-1.5">
                            {formData.features.map((f) => (
                              <span key={f} className="px-2.5 py-1 bg-[#111C2E] border border-white/10 rounded text-gray-300 text-[10px]">
                                {f}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between pt-8 border-t border-white/10 mt-8">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-6 py-3 rounded-xl bg-[#111C2E] border border-white/10 text-gray-300 hover:text-white font-semibold text-xs hover:bg-[#1a283e] flex items-center space-x-2 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                  ) : (
                    <div />
                  )}

                  {currentStep < 6 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-xs shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] flex items-center space-x-2 transition-all"
                    >
                      <span>Next Step</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="px-10 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-[#06B6D4] text-white font-semibold text-xs shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] flex items-center space-x-2 transition-all"
                    >
                      <span>Submit Scope &amp; Receive Quote</span>
                      <Send className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
