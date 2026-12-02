"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  CheckCircle2,
  Github,
  Twitter,
  Linkedin,
  Dribbble,
  Instagram,
  ShieldCheck,
} from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes("@")) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="relative bg-[#070B14] border-t border-white/[0.08] pt-20 pb-12 overflow-hidden text-[#A0AEC0]">
      {/* Background glow accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#06B6D4]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-white/[0.08]">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] p-[1.5px] shadow-[0_0_20px_rgba(139,92,246,0.35)]">
                <div className="w-full h-full bg-[#070B14] rounded-[10px] flex items-center justify-center">
                  <span className="font-display font-black text-lg text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]">
                    S
                  </span>
                </div>
              </div>
              <span className="font-display font-extrabold tracking-wider text-xl text-white">
                SOFT<span className="text-[#8B5CF6]">SOLUTION</span>
              </span>
            </Link>

            <p className="text-sm text-gray-200 font-medium leading-relaxed max-w-sm">
              &ldquo;WE BUILD DIGITAL EXPERIENCES THAT DRIVE GROWTH.&rdquo;
            </p>

            <p className="text-xs text-[#A0AEC0] leading-relaxed max-w-sm font-sans">
              Bespoke 3D web engineering, enterprise cloud architectures, mobile applications, and algorithmic marketing strategies engineered for global market leaders.
            </p>

            {/* Live Operational Status */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#111C2E] border border-white/10 text-xs shadow-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-gray-300 font-medium font-mono text-[11px]">All Systems &amp; APIs Operational</span>
            </div>
          </div>

          {/* Column 1: Services */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-4">
              Core Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services/web-development" className="text-[#A0AEC0] hover:text-[#8B5CF6] transition-colors">
                  Website Development
                </Link>
              </li>
              <li>
                <Link href="/services/mobile-app-development" className="text-[#A0AEC0] hover:text-[#8B5CF6] transition-colors">
                  Mobile App Development
                </Link>
              </li>
              <li>
                <Link href="/services/web-app" className="text-[#A0AEC0] hover:text-[#8B5CF6] transition-colors">
                  Web Applications
                </Link>
              </li>
              <li>
                <Link href="/services/digital-marketing" className="text-[#A0AEC0] hover:text-[#8B5CF6] transition-colors">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/seo" className="text-[#A0AEC0] hover:text-[#8B5CF6] transition-colors">
                  SEO &amp; Search Authority
                </Link>
              </li>
              <li>
                <Link href="/services/ui-ux-design" className="text-[#A0AEC0] hover:text-[#8B5CF6] transition-colors">
                  UI/UX Design Systems
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[#8B5CF6] font-semibold flex items-center space-x-1 hover:underline text-xs pt-1">
                  <span>View All 12 Services</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Navigation & Company */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-[#A0AEC0] hover:text-[#8B5CF6] transition-colors">
                  About Our Agency
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-[#A0AEC0] hover:text-[#8B5CF6] transition-colors">
                  Featured Case Studies
                </Link>
              </li>
              <li>
                <Link href="/get-a-quote" className="text-[#A0AEC0] hover:text-[#8B5CF6] transition-colors">
                  Project Cost Calculator
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-[#A0AEC0] hover:text-[#8B5CF6] transition-colors">
                  Client Inquiries
                </Link>
              </li>
              <li>
                <span className="text-xs text-gray-500 font-mono">Global Offices [Remote First]</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Newsletter */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-4">
              Stay Informed
            </h4>
            <p className="text-xs text-[#A0AEC0] mb-3 leading-relaxed">
              Get our monthly breakdown of web performance, 3D technology trends, and conversion growth insights.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#111C2E] border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#8B5CF6] transition-colors pr-10 shadow-inner"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-[#8B5CF6] text-white hover:bg-[#7C3AED] transition-colors shadow-md"
                  aria-label="Subscribe to newsletter"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <div className="flex items-center space-x-1.5 text-xs text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Subscribed! Check your inbox soon.</span>
                </div>
              )}
            </form>

            {/* Quick Contact Coordinates */}
            <div className="mt-5 space-y-2 text-xs text-[#A0AEC0] font-mono">
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#8B5CF6]" />
                <span>hello@softsolution.agency</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#3B82F6]" />
                <a href="tel:+919719212742" className="hover:text-white transition-colors">
                  +91 9719212742
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <MessageCircle className="w-3.5 h-3.5 text-[#06B6D4]" />
                <a
                  href="https://wa.me/919719212742"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#06B6D4] transition-colors"
                >
                  WhatsApp: +91 9719212742
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 space-y-4 md:space-y-0">
          <div>
            &copy; {new Date().getFullYear()} SOFT SOLUTION. All rights reserved. Built with Next.js 14, Three.js &amp; Tailwind CSS.
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-[#111C2E] border border-white/10 hover:border-[#8B5CF6]/40 text-[#A0AEC0] hover:text-[#8B5CF6] transition-all shadow-md"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-[#111C2E] border border-white/10 hover:border-[#8B5CF6]/40 text-[#A0AEC0] hover:text-[#8B5CF6] transition-all shadow-md"
              aria-label="Twitter"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-[#111C2E] border border-white/10 hover:border-[#8B5CF6]/40 text-[#A0AEC0] hover:text-[#8B5CF6] transition-all shadow-md"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://dribbble.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-[#111C2E] border border-white/10 hover:border-[#8B5CF6]/40 text-[#A0AEC0] hover:text-[#8B5CF6] transition-all shadow-md"
              aria-label="Dribbble"
            >
              <Dribbble className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-[#111C2E] border border-white/10 hover:border-[#8B5CF6]/40 text-[#A0AEC0] hover:text-[#8B5CF6] transition-all shadow-md"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
