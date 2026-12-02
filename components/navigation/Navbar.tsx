"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  Smartphone,
  Layers,
  Code2,
  ShoppingCart,
  ShieldCheck,
  Figma,
  TrendingUp,
  Search,
  Share2,
  Sparkles,
  Cpu,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Zap,
  Phone,
  MessageCircle,
} from "lucide-react";
import { NAV_LINKS, SERVICE_CATEGORIES } from "@/data/navigation";

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Smartphone,
  Layers,
  Code2,
  ShoppingCart,
  ShieldCheck,
  Figma,
  TrendingUp,
  Search,
  Share2,
  Sparkles,
  Cpu,
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on page navigation
  useEffect(() => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Outside click closes dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 180);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? "bg-[#070B14]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.8)] py-3.5"
        : "bg-[#070B14]/60 backdrop-blur-md border-b border-white/[0.05] py-4 sm:py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] p-[1.5px] transition-transform duration-300 group-hover:scale-105 shadow-[0_0_20px_rgba(139,92,246,0.4)]">
              <div className="w-full h-full bg-[#070B14] rounded-[10px] flex items-center justify-center">
                <span className="font-display font-black text-lg text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4]">
                  S
                </span>
              </div>
            </div>
            <div>
              <span className="font-display font-extrabold tracking-wider text-xl text-white group-hover:text-[#8B5CF6] transition-colors">
                SOFT<span className="text-[#8B5CF6]">SOLUTION</span>
              </span>
              <span className="block text-[9px] uppercase tracking-widest text-[#A0AEC0] font-mono -mt-1 font-medium">
                Digital Agency
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.name}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <button
                      type="button"
                      onClick={() => setServicesOpen((prev) => !prev)}
                      className={`flex items-center space-x-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        isActive || servicesOpen
                          ? "text-[#8B5CF6] bg-[#8B5CF6]/15 font-semibold shadow-[0_0_15px_rgba(139,92,246,0.25)]"
                          : "text-gray-300 hover:text-white hover:bg-white/[0.06]"
                      }`}
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                    >
                      <span>{link.name}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180 text-[#8B5CF6]" : ""
                        }`}
                      />
                    </button>

                    {/* Mega Menu Dropdown */}
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[860px] rounded-2xl bg-[#0B1220]/95 border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_35px_rgba(139,92,246,0.15)] p-6 overflow-hidden z-50 backdrop-blur-2xl before:absolute before:-top-3 before:left-0 before:right-0 before:h-3 before:content-['']"
                        >
                          <div className="grid grid-cols-2 gap-8">
                            {SERVICE_CATEGORIES.map((cat) => (
                              <div key={cat.category}>
                                <div className="text-xs font-mono uppercase tracking-wider text-[#8B5CF6] font-bold mb-4 flex items-center space-x-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] inline-block shadow-[0_0_8px_#8B5CF6]" />
                                  <span>{cat.category}</span>
                                </div>
                                <div className="space-y-2">
                                  {cat.items.map((item) => {
                                    const IconComponent =
                                      iconMap[item.icon] || Globe;
                                    return (
                                      <Link
                                        key={item.title}
                                        href={item.href}
                                        onClick={() => setServicesOpen(false)}
                                        className="group/item flex items-start space-x-3 p-2.5 rounded-xl hover:bg-[#111C2E] transition-all border border-transparent hover:border-[#8B5CF6]/30"
                                      >
                                        <div className="p-2 rounded-lg bg-[#111C2E] border border-white/10 text-[#8B5CF6] group-hover/item:bg-[#8B5CF6] group-hover/item:text-white transition-all duration-200 shadow-md">
                                          <IconComponent className="w-4 h-4" />
                                        </div>
                                        <div>
                                          <div className="text-sm font-semibold text-white group-hover/item:text-[#8B5CF6] transition-colors flex items-center space-x-1">
                                            <span>{item.title}</span>
                                            <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all text-[#8B5CF6]" />
                                          </div>
                                          <p className="text-xs text-[#A0AEC0] leading-snug line-clamp-1 mt-0.5 font-sans">
                                            {item.desc}
                                          </p>
                                        </div>
                                      </Link>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between bg-[#070B14]/90 -mx-6 -mb-6 px-6 py-4">
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className="flex items-center space-x-2 text-xs text-[#8B5CF6] hover:text-[#A78BFA] font-semibold transition-colors"
                            >
                              <Zap className="w-4 h-4 text-[#8B5CF6] animate-pulse" />
                              <span>Explore All 12 Services Hub &rarr;</span>
                            </Link>
                            <Link
                              href="/get-a-quote"
                              onClick={() => setServicesOpen(false)}
                              className="text-xs font-semibold text-gray-300 hover:text-white px-3.5 py-1.5 rounded-xl bg-[#111C2E] border border-white/10 hover:border-[#8B5CF6]/40 flex items-center space-x-1.5 transition-colors shadow-sm"
                            >
                              <span>Use Project Scope Calculator</span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#8B5CF6]" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${isActive
                    ? "text-[#8B5CF6] bg-[#8B5CF6]/15 font-semibold shadow-[0_0_15px_rgba(139,92,246,0.25)]"
                    : "text-gray-300 hover:text-white hover:bg-white/[0.06]"
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <a
              href="tel:+919719212742"
              className="hidden xl:flex items-center space-x-1.5 text-xs font-mono text-gray-300 hover:text-[#06B6D4] px-3.5 py-2 rounded-full border border-white/10 hover:border-[#06B6D4]/40 bg-[#111C2E]/60 transition-all shadow-sm"
              title="Call Soft Solution"
            >
              <Phone className="w-3.5 h-3.5 text-[#06B6D4]" />
              <span>+91 9719212742</span>
            </a>
            <Link
              href="/get-a-quote"
              className="text-xs font-semibold text-gray-300 hover:text-[#8B5CF6] px-4 py-2 rounded-full border border-white/10 hover:border-[#8B5CF6]/40 hover:bg-[#111C2E] transition-all shadow-sm"
            >
              Get a Quote
            </Link>
            <Link
              href="/contact"
              className="relative inline-flex items-center justify-center p-0.5 overflow-hidden rounded-full font-semibold group shadow-[0_0_20px_rgba(139,92,246,0.35)]"
            >
              <span className="w-full h-full bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] absolute group-hover:scale-105 transition-transform"></span>
              <span className="relative px-5 py-2 transition-all ease-in duration-150 bg-[#070B14] rounded-full group-hover:bg-opacity-0 text-white text-sm flex items-center space-x-2">
                <span>Let&apos;s Talk</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl bg-[#111C2E] border border-white/10 text-gray-200 hover:text-white focus:outline-none shadow-md"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#070B14]/98 border-b border-white/10 backdrop-blur-2xl px-6 py-6 overflow-hidden shadow-2xl"
          >
            <div className="space-y-4">
              <Link
                href="/"
                className={`block text-lg font-semibold ${pathname === "/" ? "text-[#8B5CF6]" : "text-gray-200"
                  }`}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={`block text-lg font-semibold ${pathname === "/about" ? "text-[#8B5CF6]" : "text-gray-200"
                  }`}
              >
                About Us
              </Link>

              {/* Mobile Services Accordion */}
              <div>
                <Link
                  href="/services"
                  className={`block text-lg font-semibold mb-2 ${pathname.startsWith("/services") ? "text-[#8B5CF6]" : "text-gray-200"
                    }`}
                >
                  Our Services
                </Link>
                <div className="pl-4 border-l border-white/10 grid grid-cols-2 gap-2 mt-2">
                  <Link
                    href="/services/web-development"
                    className="block text-xs text-[#A0AEC0] hover:text-[#8B5CF6]"
                  >
                    Web Development
                  </Link>
                  <Link
                    href="/services/mobile-app-development"
                    className="block text-xs text-[#A0AEC0] hover:text-[#8B5CF6]"
                  >
                    Mobile Apps
                  </Link>
                  <Link
                    href="/services/web-app"
                    className="block text-xs text-[#A0AEC0] hover:text-[#8B5CF6]"
                  >
                    Web Applications
                  </Link>
                  <Link
                    href="/services/software-development"
                    className="block text-xs text-[#A0AEC0] hover:text-[#8B5CF6]"
                  >
                    Custom Software
                  </Link>
                  <Link
                    href="/services/ecommerce"
                    className="block text-xs text-[#A0AEC0] hover:text-[#8B5CF6]"
                  >
                    E-Commerce
                  </Link>
                  <Link
                    href="/services/digital-marketing"
                    className="block text-xs text-[#A0AEC0] hover:text-[#8B5CF6]"
                  >
                    Digital Marketing
                  </Link>
                  <Link
                    href="/services/seo"
                    className="block text-xs text-[#A0AEC0] hover:text-[#8B5CF6]"
                  >
                    SEO Services
                  </Link>
                  <Link
                    href="/services/social-media"
                    className="block text-xs text-[#A0AEC0] hover:text-[#8B5CF6]"
                  >
                    Social Media
                  </Link>
                  <Link
                    href="/services/branding"
                    className="block text-xs text-[#A0AEC0] hover:text-[#8B5CF6]"
                  >
                    Branding &amp; 3D
                  </Link>
                  <Link
                    href="/services/ui-ux-design"
                    className="block text-xs text-[#A0AEC0] hover:text-[#8B5CF6]"
                  >
                    UI/UX Design
                  </Link>
                  <Link
                    href="/services/ai-integration"
                    className="block text-xs text-[#A0AEC0] hover:text-[#8B5CF6]"
                  >
                    AI &amp; Automation
                  </Link>
                  <Link
                    href="/services/maintenance"
                    className="block text-xs text-[#A0AEC0] hover:text-[#8B5CF6]"
                  >
                    24/7 Maintenance
                  </Link>
                  <div className="col-span-2 pt-1">
                    <Link
                      href="/services"
                      className="block text-xs text-[#8B5CF6] font-semibold hover:underline"
                    >
                      View All 12 Services Hub &rarr;
                    </Link>
                  </div>
                </div>
              </div>

              <Link
                href="/portfolio"
                className={`block text-lg font-semibold ${pathname === "/portfolio" ? "text-[#8B5CF6]" : "text-gray-200"
                  }`}
              >
                Portfolio
              </Link>
              <Link
                href="/contact"
                className={`block text-lg font-semibold ${pathname === "/contact" ? "text-[#8B5CF6]" : "text-gray-200"
                  }`}
              >
                Contact
              </Link>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between pb-1">
                  <a
                    href="tel:+919719212742"
                    className="flex items-center space-x-2 text-xs font-mono text-gray-300 hover:text-[#06B6D4]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#06B6D4]" />
                    <span>+91 9719212742</span>
                  </a>
                  <a
                    href="https://wa.me/919719212742"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono font-bold flex items-center space-x-1"
                  >
                    <MessageCircle className="w-3 h-3" />
                    <span>WhatsApp</span>
                  </a>
                </div>
                <Link
                  href="/get-a-quote"
                  className="block text-center w-full py-3 rounded-xl bg-[#111C2E] border border-white/10 text-white font-semibold text-sm shadow-md"
                >
                  Get a Free Quote
                </Link>
                <Link
                  href="/contact"
                  className="block text-center w-full py-3 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-lg shadow-[#8B5CF6]/30"
                >
                  Start Your Project
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
