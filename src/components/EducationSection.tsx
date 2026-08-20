import React from 'react';
import { motion } from 'motion/react';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  BookOpen, 
  CheckCircle2, 
  Award,
  Building2,
  Sparkles
} from 'lucide-react';
import { educationHistory } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-16 md:py-24 bg-[#050505]">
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
            Academic Foundation
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F5F5] tracking-tight">
            Education & Coursework
          </h2>
          <p className="text-base text-[#A3A3A3] mt-2 font-light">
            Undergraduate business administration curriculum emphasizing analytical rigor and practical management applications.
          </p>
        </motion.div>

        {/* Education Highlight Card */}
        {educationHistory.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[#0D0D0D] rounded-3xl p-6 sm:p-10 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.6)] space-y-8"
          >
            {/* Degree Top Banner */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white text-black flex items-center justify-center shrink-0 shadow-inner">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 text-emerald-300 text-xs font-bold border border-emerald-800/60 mb-1.5 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    {edu.status}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#F5F5F5]">
                    {edu.degree}
                  </h3>
                  <div className="text-sm font-semibold text-stone-300 flex flex-wrap items-center gap-2 mt-1">
                    <span className="flex items-center gap-1">
                      <Building2 className="w-4 h-4 text-stone-400" />
                      {edu.institution}
                    </span>
                    <span className="text-stone-500">•</span>
                    <span className="text-stone-400">Affiliated to {edu.affiliatedTo}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-1.5 self-start md:self-auto bg-[#141414] px-4 py-3 rounded-2xl border border-white/10">
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#F5F5F5]">
                  <Calendar className="w-3.5 h-3.5 text-stone-400" />
                  <span>{edu.period}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-stone-400 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-stone-500" />
                  <span>{edu.location}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed max-w-4xl font-light">
              {edu.description}
            </p>

            {/* Core Coursework Grid */}
            <div className="space-y-4">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Key Academic Curriculum & Focus Areas
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {edu.coreSubjects.map((subject, subIdx) => (
                  <motion.div
                    key={subIdx}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.1 + (subIdx * 0.06), ease: [0.22, 1, 0.36, 1] }}
                    className="p-4 rounded-xl bg-[#141414] border border-white/[0.08] flex items-center gap-3"
                  >
                    <span className="w-2 h-2 rounded-full bg-white shrink-0"></span>
                    <span className="text-xs sm:text-sm font-semibold text-stone-200">
                      {subject}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Academic Highlights */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400 flex items-center gap-2">
                <Award className="w-4 h-4" />
                Academic Commitments & Highlights
              </h4>

              <div className="space-y-2">
                {edu.highlights.map((highlight, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-300 font-light">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
};
