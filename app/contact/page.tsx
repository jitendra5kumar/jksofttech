"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    service: "Website Development",
    budget: "₹50,000 – ₹1,00,000",
    description: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.description.trim()) {
      setStatus("error");
      setErrorMessage("Please complete all required fields (Name, Email, Description).");
      return;
    }

    if (!formData.email.includes("@") || !formData.email.includes(".")) {
      setStatus("error");
      setErrorMessage("Please enter a valid business email address.");
      return;
    }

    setStatus("loading");

    // Simulate API submission
    setTimeout(() => {
      setStatus("success");
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        company: "",
        service: "Website Development",
        budget: "₹50,000 – ₹1,00,000",
        description: "",
      });
    }, 1200);
  };

  return (
    <div className="pt-28 pb-16 overflow-hidden bg-[#070B14] text-white">
      {/* Header */}
      <section className="relative py-16 sm:py-20 border-b border-white/[0.08] bg-gradient-to-b from-[#0B1220] to-[#070B14]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#111C2E] border border-[#8B5CF6]/30 text-xs font-mono font-bold text-[#A78BFA] mb-6 shadow-[0_0_20px_rgba(139,92,246,0.2)]">
            <Sparkles className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span>START THE CONVERSATION</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-white tracking-tight max-w-4xl mx-auto leading-tight">
            Let&apos;s Build Your Next{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
              Digital Breakthrough.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#A0AEC0] max-w-2xl mx-auto leading-relaxed font-sans">
            Tell us about your project vision, timeline, and goals. Our engineering and strategy directors respond within 24 business hours.
          </p>
        </div>
      </section>

      {/* Main Form & Contact Info */}
      <section className="py-20 bg-[#070B14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Direct Contact Information */}
            <div className="lg:col-span-5 space-y-8">
              <div className="p-8 sm:p-10 rounded-3xl bg-[#111C2E]/80 border border-white/10 space-y-6 shadow-[0_10px_35px_rgba(0,0,0,0.6)] backdrop-blur-xl">
                <h3 className="text-2xl font-bold font-display text-white">
                  Direct Inquiries
                </h3>
                <p className="text-sm text-[#A0AEC0] font-sans leading-relaxed">
                  Have an urgent requirement or want to discuss a partnership directly? Reach out via our designated communication channels.
                </p>

                <div className="space-y-5 pt-2">
                  <div className="flex items-start space-x-4">
                    <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center text-[#A78BFA] shrink-0 shadow-sm">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-mono">Email Us</div>
                      <div className="text-sm font-semibold text-white mt-0.5">
                        hello@softsolution.agency
                      </div>
                      <div className="text-[11px] text-gray-500 font-mono">Replies within 24h</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-11 h-11 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/30 flex items-center justify-center text-[#60A5FA] shrink-0 shadow-sm">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-mono">Phone (Direct Line)</div>
                      <a
                        href="tel:+919719212742"
                        className="text-sm font-semibold text-white hover:text-[#06B6D4] transition-colors mt-0.5 block"
                      >
                        +91 9719212742
                      </a>
                      <div className="text-[11px] text-gray-500 font-mono">Mon–Sat, 9am–8pm IST</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-11 h-11 rounded-xl bg-[#06B6D4]/15 border border-[#06B6D4]/30 flex items-center justify-center text-[#22D3EE] shrink-0 shadow-sm">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-mono">WhatsApp Support</div>
                      <a
                        href="https://wa.me/919719212742"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-white hover:text-[#22D3EE] transition-colors mt-0.5 block"
                      >
                        +91 9719212742
                      </a>
                      <div className="text-[11px] text-gray-500 font-mono">Instant chat support</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-11 h-11 rounded-xl bg-[#111C2E] border border-white/10 flex items-center justify-center text-gray-300 shrink-0 shadow-sm">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-mono">Headquarters</div>
                      <div className="text-sm font-semibold text-white mt-0.5">
                        Remote First Agency &bull; Global Distributed Architecture
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guarantees */}
              <div className="p-6 rounded-2xl bg-[#0B1220] border border-white/10 space-y-3">
                <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Strict Non-Disclosure Agreement (NDA) Protected</span>
                </div>
                <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Transparent Fixed Scope or Agile Sprint Pricing</span>
                </div>
                <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>100% Intellectual Property Ownership Transferred</span>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <div className="p-8 sm:p-12 rounded-3xl bg-[#111C2E]/80 border border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.6)] relative overflow-hidden backdrop-blur-xl">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold font-display text-white">
                    Send a Project Inquiry
                  </h3>
                  <p className="text-xs text-[#A0AEC0] font-mono mt-1">
                    Fill out the form below and we will prepare a preliminary scope breakdown.
                  </p>
                </div>

                {status === "success" && (
                  <div className="mb-6 p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-sm flex items-center space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span>
                      Thank you! Your project inquiry has been delivered. A senior partner will contact you shortly.
                    </span>
                  </div>
                )}

                {status === "error" && (
                  <div className="mb-6 p-4 rounded-xl bg-red-950/60 border border-red-500/40 text-red-300 text-sm flex items-center space-x-3">
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono text-gray-300 mb-2 font-bold">
                        Full Name <span className="text-[#8B5CF6]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        placeholder="e.g. Alexander Vance"
                        className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#8B5CF6] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-gray-300 mb-2 font-bold">
                        Business Email <span className="text-[#8B5CF6]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="alex@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#8B5CF6] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Phone & Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                        className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#8B5CF6] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-gray-300 mb-2 font-bold">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        placeholder="e.g. Apex Global"
                        className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#8B5CF6] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Service & Budget selection */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono text-gray-300 mb-2 font-bold">
                        Service of Interest
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) =>
                          setFormData({ ...formData, service: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 text-sm text-white focus:outline-none focus:border-[#8B5CF6] transition-colors"
                      >
                        <option value="Website Development">Website Development (Next.js & 3D)</option>
                        <option value="Mobile App Development">Mobile App (iOS & Android)</option>
                        <option value="Digital Marketing">Digital Marketing & Ads</option>
                        <option value="SEO Services">Technical SEO & Authority</option>
                        <option value="UI/UX Design">UI/UX & Design Systems</option>
                        <option value="Web Applications">Enterprise SaaS Web App</option>
                        <option value="Custom Software">Custom Software Development</option>
                        <option value="E-commerce">Headless E-commerce</option>
                        <option value="AI Integration">AI Integration & Automation</option>
                        <option value="Website Maintenance">Website Maintenance & Support</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-gray-300 mb-2 font-bold">
                        Estimated Budget (INR ₹)
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) =>
                          setFormData({ ...formData, budget: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 text-sm text-white focus:outline-none focus:border-[#8B5CF6] transition-colors"
                      >
                        <option value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</option>
                        <option value="₹50,000 – ₹1,00,000">₹50,000 – ₹1,00,000</option>
                        <option value="₹1,00,000 – ₹2,50,000">₹1,00,000 – ₹2,50,000</option>
                        <option value="₹2,50,000 – ₹5,00,000">₹2,50,000 – ₹5,00,000</option>
                        <option value="₹5,00,000+">₹5,00,000+ (Custom Enterprise)</option>
                        <option value="Monthly Retainer">Monthly Growth Retainer</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Description */}
                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-2 font-bold">
                      Project Description <span className="text-[#8B5CF6]">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      placeholder="Describe your project goals, core requirements, reference platforms, and target launch timeline..."
                      className="w-full px-4 py-3 rounded-xl bg-[#070B14] border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#8B5CF6] transition-colors"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.35)] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {status === "loading" ? (
                      <span>Submitting Inquiry...</span>
                    ) : (
                      <>
                        <span>Submit Project Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
