import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  CheckCircle2, 
  Award, 
  Zap, 
  Globe, 
  Volume2, 
  VolumeX,
  Briefcase,
  Target,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { personalInfo, languages, coreStrengths } from '../data/portfolioData';

interface AboutSectionProps {
  onSpeakGreeting?: (text: string, lang: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = () => {
  const [playingLang, setPlayingLang] = useState<string | null>(null);

  const handleSpeak = (text: string, langCode: string, langName: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      if (langCode === 'de') utterance.lang = 'de-DE';
      else if (langCode === 'hi') utterance.lang = 'hi-IN';
      else utterance.lang = 'en-US';

      utterance.onend = () => setPlayingLang(null);
      utterance.onerror = () => setPlayingLang(null);

      setPlayingLang(langName);
      window.speechSynthesis.speak(utterance);
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'CheckCircle2': return <CheckCircle2 className="w-5 h-5 text-white" />;
      case 'Award': return <Award className="w-5 h-5 text-white" />;
      case 'Zap': return <Zap className="w-5 h-5 text-white" />;
      case 'Globe': return <Globe className="w-5 h-5 text-white" />;
      default: return <Sparkles className="w-5 h-5 text-white" />;
    }
  };

  return (
    <section id="about" className="py-16 md:py-24 bg-[#0A0A0A] border-y border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mb-12"
        >
          <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#A3A3A3] mb-2 flex items-center gap-2">
            <span className="w-6 h-px bg-white/30"></span>
            Profile & Summary
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F5F5] tracking-tight">
            About Aryan Dubey
          </h2>
          <p className="text-base text-[#A3A3A3] mt-2 font-light">
            Dedicated BBA student pairing foundational management principles with practical office computing & data organization skills.
          </p>
        </motion.div>

        {/* Narrative & Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Main Story Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 bg-[#121212] rounded-2xl p-6 sm:p-8 border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] space-y-6"
          >
            <h3 className="text-xl font-serif font-bold text-[#F5F5F5] flex items-center gap-2.5">
              <User className="w-5 h-5 text-stone-300" />
              Professional Overview
            </h3>
            
            <div className="space-y-4 text-stone-300 leading-relaxed text-sm sm:text-base font-light">
              <p>
                I am currently pursuing my <strong className="text-white font-semibold">Bachelor of Business Administration (BBA)</strong> at Aravali College, affiliated with the esteemed <strong className="text-white font-semibold">YMCA University</strong> (2025–2028). Located in Faridabad, Haryana, I have developed a strong foundation in modern business concepts, financial basics, and operational efficiency.
              </p>
              <p>
                My academic journey emphasizes rigorous execution, high organizational standards, and mastery of core digital productivity tools—particularly <strong className="text-white font-semibold">MS Excel</strong> for structured spreadsheet modeling, <strong className="text-white font-semibold">MS PowerPoint</strong> for executive slide presentations, and <strong className="text-white font-semibold">MS Word</strong> for comprehensive formal documentation.
              </p>
              <p>
                I bring a disciplined work ethic, dependability, and an eagerness to contribute to corporate operations, analytical business research, and administration workflows in a forward-looking early career role.
              </p>
            </div>

            {/* Quick Value Pillars */}
            <div className="pt-4 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <div className="text-xs text-stone-400 font-mono">Current Status</div>
                <div className="text-sm font-semibold text-[#F5F5F5] mt-0.5">BBA Undergraduate</div>
              </div>
              <div>
                <div className="text-xs text-stone-400 font-mono">Primary Location</div>
                <div className="text-sm font-semibold text-[#F5F5F5] mt-0.5">Faridabad / Delhi NCR</div>
              </div>
              <div>
                <div className="text-xs text-stone-400 font-mono">Core Focus</div>
                <div className="text-sm font-semibold text-[#F5F5F5] mt-0.5">Business Admin & Analytics</div>
              </div>
            </div>
          </motion.div>

          {/* Core Strengths Bento Grid */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            <h3 className="text-lg font-serif font-bold text-[#F5F5F5] px-1 flex items-center gap-2">
              <Target className="w-5 h-5 text-stone-300" />
              Core Competencies & Work Ethic
            </h3>

            <div className="space-y-3">
              {coreStrengths.map((strength, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.15 + (idx * 0.08), ease: [0.22, 1, 0.36, 1] }}
                  className="bg-[#121212] rounded-xl p-4 border border-white/10 hover:border-white/20 transition-colors flex items-start gap-3.5"
                >
                  <div className="p-2.5 rounded-lg bg-[#1C1C1C] border border-white/[0.06] shrink-0 mt-0.5">
                    {getIcon(strength.icon)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#F5F5F5]">
                      {strength.title}
                    </h4>
                    <p className="text-xs text-stone-400 mt-1 leading-relaxed font-light">
                      {strength.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>

        {/* Languages Proficiency Showcase */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-between mb-6"
          >
            <div>
              <h3 className="text-xl font-serif font-bold text-[#F5F5F5] flex items-center gap-2">
                <Globe className="w-5 h-5 text-stone-300" />
                Language Fluency & Global Communication
              </h3>
              <p className="text-xs sm:text-sm text-stone-400 mt-1 font-light">
                Effective communication across English, Hindi, and German. Click the audio icon to test greetings.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {languages.map((lang, idx) => {
              const langCode = lang.name === 'German' ? 'de' : lang.name === 'Hindi' ? 'hi' : 'en';
              const isPlaying = playingLang === lang.name;

              return (
                <motion.div
                  key={lang.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: 0.1 + (idx * 0.1), ease: [0.22, 1, 0.36, 1] }}
                  className="bg-[#121212] rounded-2xl p-5 border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:border-white/20 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl">{lang.flag}</span>
                        <div>
                          <h4 className="font-serif font-bold text-base text-[#F5F5F5]">
                            {lang.name}
                          </h4>
                          <span className="text-xs font-medium text-emerald-400 font-mono">
                            {lang.fluency}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleSpeak(lang.greeting, langCode, lang.name)}
                        className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                          isPlaying
                            ? 'bg-white text-black border-transparent'
                            : 'bg-[#1C1C1C] hover:bg-[#252525] text-stone-200 border-white/10'
                        }`}
                        title={`Listen to ${lang.name} sample greeting`}
                        aria-label={`Listen to ${lang.name} greeting`}
                      >
                        {isPlaying ? <Volume2 className="w-4 h-4 animate-bounce" /> : <Volume2 className="w-4 h-4" />}
                      </button>
                    </div>

                    <div className="text-xs text-stone-400 font-mono font-medium mb-2">
                      {lang.level}
                    </div>

                    <p className="text-xs text-stone-300 leading-relaxed font-light">
                      {lang.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/[0.08] bg-[#171717]/60 -mx-5 -mb-5 p-3 px-5 rounded-b-2xl flex items-center justify-between">
                    <span className="text-xs italic text-stone-400 font-mono truncate max-w-[200px]">
                      "{lang.greeting}"
                    </span>
                    <button
                      onClick={() => handleSpeak(lang.greeting, langCode, lang.name)}
                      className="text-xs text-stone-200 font-semibold hover:text-white hover:underline flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      Listen
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
