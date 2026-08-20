import React, { useState, useEffect } from 'react';
import { FileText, Mail, Menu, X, Sun, Moon, Sparkles, PhoneCall } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, isDark, onToggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills & Tools', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#050505]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_4px_24px_rgba(0,0,0,0.6)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#top"
          id="nav-brand-link"
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center font-bold text-sm tracking-wider font-mono shadow-xs group-hover:scale-105 transition-transform">
            AD
          </div>
          <div>
            <div className="font-bold text-[#F5F5F5] tracking-tight leading-none text-base group-hover:text-white transition-colors">
              {personalInfo.name}
            </div>
            <div className="text-xs text-[#A3A3A3] mt-1 flex items-center gap-1.5 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              BBA Undergraduate
            </div>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-1 bg-[#121212]/80 p-1.5 rounded-full border border-white/[0.08] backdrop-blur-md">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3.5 py-1.5 text-sm font-medium text-[#A3A3A3] hover:text-white hover:bg-white/[0.08] rounded-full transition-all duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onToggleTheme}
            id="theme-toggle-btn"
            className="p-2.5 text-[#A3A3A3] hover:text-white hover:bg-white/[0.08] rounded-full transition-colors border border-white/[0.06]"
            aria-label="Toggle theme"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-stone-300" />}
          </button>

          <button
            onClick={onOpenResume}
            id="nav-resume-btn"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F5F5] bg-[#171717] hover:bg-[#222222] border border-white/10 rounded-xl transition-all shadow-xs hover:border-white/20"
          >
            <FileText className="w-3.5 h-3.5 text-stone-400" />
            Resume
          </button>

          <a
            href="#contact"
            id="nav-contact-cta"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-stone-200 rounded-xl transition-all shadow-sm hover:shadow-md active:scale-98"
          >
            <Mail className="w-3.5 h-3.5" />
            Connect
          </a>
        </div>

        {/* Mobile menu and theme buttons */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onToggleTheme}
            className="p-2 text-[#A3A3A3] hover:text-white hover:bg-white/[0.08] rounded-lg"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-stone-300" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle-btn"
            className="p-2 text-[#F5F5F5] hover:bg-white/[0.08] rounded-xl border border-white/10"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="sm:hidden bg-[#0D0D0D] border-b border-white/10 px-5 py-4 space-y-3 shadow-2xl">
          <nav className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-stone-300 hover:text-white hover:bg-white/[0.06] rounded-lg transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-white/10 flex gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-[#F5F5F5] bg-[#1A1A1A] rounded-xl border border-white/10"
            >
              <FileText className="w-4 h-4" />
              View Resume
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 text-xs font-bold text-black bg-white rounded-xl"
            >
              <Mail className="w-4 h-4" />
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
