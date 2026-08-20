import React from 'react';
import { 
  X, 
  CheckCircle, 
  FileSpreadsheet, 
  Presentation, 
  FileText, 
  Workflow, 
  Sparkles, 
  Calendar, 
  User, 
  Check, 
  TrendingUp,
  Download
} from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  const getPreviewIcon = (type: string) => {
    switch (type) {
      case 'spreadsheet': return <FileSpreadsheet className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'presentation': return <Presentation className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
      case 'report': return <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      default: return <Workflow className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#0D0D0D] rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] border border-white/10 overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="p-6 sm:p-8 bg-[#121212] border-b border-white/10 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A1A1A] text-stone-200 text-xs font-semibold border border-white/[0.08]">
                {getPreviewIcon(project.interactivePreviewType)}
                {project.categoryLabel}
              </span>
              <span className="text-xs text-stone-400 font-mono flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {project.duration}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#F5F5F5] tracking-tight">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-stone-400 flex items-center gap-2 font-light">
              <User className="w-4 h-4 text-stone-500" />
              Role: <strong className="text-white font-medium">{project.role}</strong>
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-white bg-[#1A1A1A] hover:bg-[#252525] border border-white/10 transition-colors shrink-0 cursor-pointer"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8 max-h-[70vh] overflow-y-auto">
          
          {/* Key Metrics Banner */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 bg-[#171717] p-4 rounded-2xl border border-white/[0.08]">
            {project.metrics.map((metric, mIdx) => (
              <div key={mIdx} className="text-center">
                <div className="text-lg sm:text-2xl font-bold text-white font-mono">
                  {metric.value}
                </div>
                <div className="text-2xs sm:text-xs text-stone-400 font-light mt-0.5">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Full Narrative */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-300">
              Project Overview & Problem Statement
            </h4>
            <p className="text-sm text-stone-300 leading-relaxed font-light">
              {project.fullDescription}
            </p>
          </div>

          {/* Tools Used */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-300">
              Tools & Methodologies
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool, tIdx) => (
                <span
                  key={tIdx}
                  className="px-3 py-1 rounded-lg bg-[#1C1C1C] text-stone-200 text-xs font-mono border border-white/[0.08]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Deliverables List */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-stone-300">
              Key Deliverables & Artifacts Produced
            </h4>
            <ul className="space-y-2">
              {project.deliverables.map((item, dIdx) => (
                <li key={dIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-300 font-light">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Learnings & Takeaways */}
          <div className="space-y-3 bg-[#141414] p-5 rounded-2xl border border-white/10">
            <h4 className="text-sm font-serif font-bold text-[#F5F5F5] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Strategic Learnings & Competencies Gained
            </h4>
            <ul className="space-y-1.5">
              {project.keyTakeaways.map((takeaway, tkIdx) => (
                <li key={tkIdx} className="text-xs text-stone-300 flex items-start gap-2 font-light">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-500 shrink-0 mt-1.5"></span>
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 bg-[#121212] border-t border-white/10 flex items-center justify-between">
          <div className="text-xs text-stone-400 font-mono">
            Aryan Dubey • BBA Academic Portfolio
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-white text-black text-xs font-bold hover:bg-stone-200 transition-colors cursor-pointer active:scale-98"
          >
            Close Window
          </button>
        </div>

      </div>
    </div>
  );
};
