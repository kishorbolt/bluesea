import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { COMPANY_INFO } from "@/data/site";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#102A43]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center bg-[#F3F6F8] px-4 py-20">
        <div className="max-w-xl w-full rounded-2xl bg-white border border-[#102A43]/10 shadow-lg p-8 sm:p-10 text-center">
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.2em] text-[#C83232]">
            404 • Page Not Found
          </span>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-[#102A43]">
            Requested Page Unavailable
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#102A43]/75 leading-relaxed">
            The page you requested could not be found on the {COMPANY_INFO.name}{" "}
            website.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-md bg-[#102A43] hover:bg-[#315B7D] text-white text-sm font-semibold px-5 py-3 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-md border border-[#102A43]/20 hover:border-[#102A43] text-[#102A43] text-sm font-semibold px-5 py-3 transition-colors"
            >
              <Layers className="w-4 h-4 text-[#C83232]" aria-hidden="true" />
              <span>Explore Projects</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
