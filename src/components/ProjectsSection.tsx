import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FolderGit2, 
  ArrowUpRight, 
  FileSpreadsheet, 
  Presentation, 
  FileText, 
  Workflow, 
  CheckCircle,
  Filter,
  Sparkles
} from 'lucide-react';
import { projects } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'financial', label: 'Financial & Excel' },
    { id: 'strategy', label: 'Strategy & PowerPoint' },
    { id: 'operations', label: 'Operations & Word SOP' },
    { id: 'research', label: 'Leadership & Events' },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'financial': return <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'strategy': return <Presentation className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
      case 'operations': return <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />;
      default: return <Workflow className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />;
    }
  };

  return (
    <section id="projects" className="py-16 md:py-24 bg-[#0A0A0A] border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-[#A3A3A3] mb-2 flex items-center gap-2">
              <span className="w-6 h-px bg-white/30"></span>
              Applied Business Projects
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F5F5] tracking-tight">
              Case Studies & Practical Work
            </h2>
            <p className="text-base text-[#A3A3A3] mt-2 font-light">
              Academic models, presentation decks, and operational procedures created during BBA coursework.
            </p>
          </motion.div>

          {/* Category Filter Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-1.5 bg-[#141414] p-1.5 rounded-2xl border border-white/10 shadow-2xs self-start md:self-auto"
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-white text-black font-bold shadow-md'
                    : 'text-stone-400 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative bg-[#121212] rounded-3xl p-6 sm:p-7 border border-white/10 hover:border-white/25 shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.85),0_0_30px_rgba(255,255,255,0.05)] transition-all duration-300 flex flex-col justify-between group overflow-hidden"
              >
                {/* Subtle Hover Top Edge & Radial Ambient Glow */}
                <div className="absolute top-0 inset-x-6 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-32 bg-white/[0.03] blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative z-10">
                  {/* Card Top Pill & Duration */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A1A1A] group-hover:bg-[#202020] text-stone-200 text-xs font-semibold border border-white/[0.08] group-hover:border-white/20 transition-colors">
                      {getCategoryIcon(project.category)}
                      {project.categoryLabel}
                    </span>
                    <span className="text-2xs text-stone-400 font-mono">
                      {project.duration}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-serif font-bold text-[#F5F5F5] group-hover:text-white transition-colors mb-2.5">
                    {project.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-xs sm:text-sm text-stone-300 leading-relaxed mb-5 font-light">
                    {project.shortDescription}
                  </p>

                  {/* Metrics Summary Strip */}
                  <div className="grid grid-cols-3 gap-2 bg-[#171717] group-hover:bg-[#1A1A1A] p-3 rounded-2xl border border-white/[0.06] group-hover:border-white/15 mb-5 transition-colors">
                    {project.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="text-center">
                        <div className="text-xs sm:text-sm font-bold text-white font-mono">
                          {m.value}
                        </div>
                        <div className="text-3xs sm:text-2xs text-stone-400 truncate font-light">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tools Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tools.map((tool, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-2xs font-mono px-2.5 py-1 rounded-lg bg-[#1C1C1C] text-stone-300 border border-white/[0.08] group-hover:border-white/15 transition-colors"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action */}
                <div className="relative z-10 pt-4 border-t border-white/[0.08] group-hover:border-white/15 flex items-center justify-between transition-colors">
                  <span className="text-xs text-stone-400">
                    Role: <strong className="text-white font-medium">{project.role}</strong>
                  </span>
                  <button
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-black text-xs font-bold hover:bg-stone-200 transition-all shadow-md group-hover:shadow-[0_0_15px_rgba(255,255,255,0.2)] active:scale-98 cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
