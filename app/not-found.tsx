import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-28 pb-16 px-4 bg-[#070B14] text-white">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="text-7xl sm:text-8xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4]">
          404
        </div>
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-white">
          Page Not Found
        </h1>
        <p className="text-sm text-[#A0AEC0] font-sans">
          The requested route does not exist or has been relocated. Explore our services or return home.
        </p>
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] text-white font-semibold text-xs shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all flex items-center justify-center space-x-2"
          >
            <Home className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/services"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#111C2E] border border-white/10 text-white font-semibold text-xs hover:bg-[#1a283e] hover:border-[#8B5CF6]/40 transition-all flex items-center justify-center space-x-2"
          >
            <span>View Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
