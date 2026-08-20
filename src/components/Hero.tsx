import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  FileText, 
  Mail, 
  MapPin, 
  Phone, 
  Copy, 
  Check, 
  GraduationCap, 
  Briefcase, 
  Languages, 
  Sparkles,
  Download
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
  onCopyText: (text: string, label: string) => void;
  copiedKey: string | null;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onCopyText, copiedKey }) => {
  return (
    <section id="hero-section" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#050505]">
      {/* Subtle geometric background accents - deep dark ambient glow */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-radial from-white/[0.04] via-transparent to-transparent pointer-events-none -z-10 blur-3xl"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Main Hero Content */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-950/50 border border-emerald-800/60 text-emerald-300 text-xs font-semibold tracking-wide"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Available for Summer Internships & Management Projects</span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-3"
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-[#F5F5F5] tracking-tight leading-[1.08]">
                Hello, I’m <span className="italic font-serif font-normal text-white underline decoration-white/30 decoration-wavy underline-offset-8">{personalInfo.name}</span>
              </h1>
              <p className="text-xl sm:text-2xl font-light text-[#A3A3A3] font-sans tracking-tight">
                {personalInfo.title} & Analytical Problem Solver
              </p>
            </motion.div>

            {/* Professional Summary Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-stone-300 max-w-2xl leading-relaxed font-normal"
            >
              {personalInfo.summary}
            </motion.p>

            {/* Quick Contact & Location Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-3 pt-1 text-xs sm:text-sm text-stone-300"
            >
              <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#121212] border border-white/[0.08]">
                <MapPin className="w-4 h-4 text-stone-400 shrink-0" />
                <span>{personalInfo.address}</span>
              </div>

              <button
                onClick={() => onCopyText(personalInfo.email, 'email')}
                id="hero-copy-email-btn"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#121212] hover:bg-[#1A1A1A] border border-white/[0.08] hover:border-white/20 transition-colors cursor-pointer group"
                title="Click to copy email"
              >
                <Mail className="w-4 h-4 text-stone-400 shrink-0" />
                <span className="font-mono text-xs sm:text-sm">{personalInfo.email}</span>
                {copiedKey === 'email' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 ml-1" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-stone-500 group-hover:text-stone-300 ml-1" />
                )}
              </button>

              <button
                onClick={() => onCopyText(personalInfo.phone, 'phone')}
                id="hero-copy-phone-btn"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#121212] hover:bg-[#1A1A1A] border border-white/[0.08] hover:border-white/20 transition-colors cursor-pointer group"
                title="Click to copy phone number"
              >
                <Phone className="w-4 h-4 text-stone-400 shrink-0" />
                <span className="font-mono text-xs sm:text-sm">{personalInfo.phone}</span>
                {copiedKey === 'phone' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400 ml-1" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-stone-500 group-hover:text-stone-300 ml-1" />
                )}
              </button>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 pt-3"
            >
              <a
                href="#projects"
                id="hero-explore-projects-btn"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white text-black font-bold text-sm hover:bg-stone-200 transition-all shadow-md hover:shadow-lg active:scale-98"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                id="hero-view-resume-btn"
                className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#141414] text-[#F5F5F5] font-semibold text-sm border border-white/10 hover:bg-[#1E1E1E] hover:border-white/25 transition-all shadow-2xs active:scale-98"
              >
                <FileText className="w-4 h-4 text-stone-400" />
                <span>View Full Resume</span>
              </button>

              <a
                href="#contact"
                id="hero-contact-btn"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-stone-300 hover:text-white font-semibold text-sm transition-colors hover:bg-white/[0.05]"
              >
                <Mail className="w-4 h-4" />
                <span>Send Message</span>
              </a>
            </motion.div>

          </div>

          {/* Right Highlight Bento Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-4"
          >
            <div className="bg-[#0D0D0D] rounded-2xl p-6 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.8)] space-y-5">
              
              {/* Profile Card Header */}
              <div className="flex items-center gap-4 pb-4 border-b border-white/[0.08]">
                <div className="w-14 h-14 rounded-2xl bg-white text-black flex items-center justify-center font-bold text-xl font-mono shadow-inner">
                  AD
                </div>
                <div>
                  <h3 className="font-serif font-bold text-[#F5F5F5] text-xl leading-snug">
                    {personalInfo.name}
                  </h3>
                  <p className="text-xs text-stone-400 font-mono">
                    BBA • 2025–2028
                  </p>
                </div>
              </div>

              {/* Fast Facts */}
              <div className="space-y-3.5">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#171717] text-stone-200 border border-white/[0.06] shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#F5F5F5]">
                      {personalInfo.college}
                    </div>
                    <div className="text-xs text-stone-400">
                      Affiliated to {personalInfo.university}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#171717] text-stone-200 border border-white/[0.06] shrink-0">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#F5F5F5]">
                      Technical & Office Tools
                    </div>
                    <div className="text-xs text-stone-400">
                      MS Excel, MS PowerPoint, MS Word
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#171717] text-stone-200 border border-white/[0.06] shrink-0">
                    <Languages className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#F5F5F5]">
                      Multilingual Capability
                    </div>
                    <div className="text-xs text-stone-400">
                      English (Fluent) • Hindi (Native) • German (Basic)
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Quick Button */}
              <div className="pt-2">
                <button
                  onClick={onOpenResume}
                  id="hero-quick-resume-download"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#171717] hover:bg-[#222222] text-stone-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors border border-white/10 hover:border-white/20"
                >
                  <Download className="w-3.5 h-3.5 text-stone-400" />
                  Download ATS-Ready Resume
                </button>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
