import React from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Mail, Phone, MapPin, Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface FooterProps {
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/[0.08] py-12 text-stone-400 text-xs">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/[0.08]">
          
          {/* Brand & Subtitle */}
          <div className="text-center md:text-left space-y-1">
            <div className="text-base font-serif font-bold text-[#F5F5F5]">
              {personalInfo.name}
            </div>
            <p className="text-stone-400 font-light">
              {personalInfo.title} • {personalInfo.college} ({personalInfo.university})
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center items-center gap-6 font-medium text-stone-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#education" className="hover:text-white transition-colors">Education</a>
            <button onClick={onOpenResume} className="hover:text-white transition-colors cursor-pointer">Resume</button>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            id="footer-back-to-top"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#141414] hover:bg-[#1E1E1E] border border-white/10 hover:border-white/20 text-stone-200 hover:text-white font-medium transition-colors cursor-pointer"
            aria-label="Back to top"
          >
            <span className="font-mono text-xs">Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-stone-500 font-mono text-2xs">
          <div>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span>BBA Management & Analytics Portfolio</span>
          </div>
        </div>

      </motion.div>
    </footer>
  );
};
