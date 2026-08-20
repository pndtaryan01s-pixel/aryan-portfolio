import React, { useRef } from 'react';
import { 
  X, 
  Printer, 
  Download, 
  Copy, 
  Check, 
  FileText, 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  Sparkles,
  Award
} from 'lucide-react';
import { personalInfo, languages, skillCategories } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCopyText: (text: string, label: string) => void;
  copiedKey: string | null;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ 
  isOpen, 
  onClose, 
  onCopyText, 
  copiedKey 
}) => {
  const resumeRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const getPlainTextResume = () => {
    return `=====================================================
${personalInfo.name.toUpperCase()}
${personalInfo.title}
${personalInfo.address} | ${personalInfo.phone} | ${personalInfo.email}
=====================================================

PROFESSIONAL SUMMARY
${personalInfo.summary}

EDUCATION
${personalInfo.degree} – In Progress
${personalInfo.university}
${personalInfo.college} – 2025 to 2028

SKILLS
• Word Processing (MS Word)
• Spreadsheet Management (MS Excel)
• Presentation Design (MS PowerPoint)
• Time Management & Organization
• Responsibility & Reliability

LANGUAGES
English | Hindi | German
=====================================================`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#0D0D0D] rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] border border-white/10 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Top Control Bar */}
        <div className="no-print p-4 sm:p-5 bg-[#121212] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-[#1C1C1C] border border-white/[0.08] text-white">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-serif font-bold text-[#F5F5F5] leading-none">
                {personalInfo.name} — Curriculum Vitae
              </h3>
              <p className="text-xs text-stone-400 mt-1 font-light">
                ATS-Optimized & Printable Resume Format
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onCopyText(getPlainTextResume(), 'resume')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1A1A1A] hover:bg-[#252525] text-stone-300 hover:text-white text-xs font-semibold border border-white/10 transition-colors cursor-pointer"
              title="Copy resume as formatted plain text"
            >
              {copiedKey === 'resume' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Text</span>
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              id="resume-print-btn"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-black text-xs font-bold hover:bg-stone-200 transition-all shadow-md cursor-pointer active:scale-98"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-stone-400 hover:text-white bg-[#1A1A1A] hover:bg-[#252525] border border-white/10 transition-colors cursor-pointer"
              aria-label="Close resume viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Sheet Container (Scrollable) */}
        <div className="p-4 sm:p-8 md:p-10 overflow-y-auto bg-[#050505] flex justify-center">
          
          {/* Printable 1:1 ATS Resume Sheet */}
          <div
            ref={resumeRef}
            id="printable-resume"
            className="w-full max-w-[800px] bg-white text-stone-950 p-8 sm:p-12 md:p-14 rounded-2xl shadow-2xl border border-stone-200 font-sans space-y-8 print:p-0 print:border-none print:shadow-none"
          >
            {/* Header / Contact */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-stone-950">
                {personalInfo.name}
              </h1>
              <p className="text-base sm:text-lg font-medium text-stone-800">
                {personalInfo.title}
              </p>
              <p className="text-xs sm:text-sm text-stone-600 pt-1 font-mono tracking-wide">
                {personalInfo.address} &nbsp;|&nbsp; {personalInfo.phone} &nbsp;|&nbsp; {personalInfo.email}
              </p>
            </div>

            {/* PROFESSIONAL SUMMARY */}
            <div className="space-y-2.5">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-stone-950 border-b border-stone-300 pb-1.5 font-mono">
                PROFESSIONAL SUMMARY
              </h2>
              <p className="text-xs sm:text-sm text-stone-800 leading-relaxed text-justify font-light">
                {personalInfo.summary}
              </p>
            </div>

            {/* EDUCATION */}
            <div className="space-y-2.5">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-stone-950 border-b border-stone-300 pb-1.5 font-mono">
                EDUCATION
              </h2>
              <div className="space-y-1">
                <div className="text-sm font-bold text-stone-950 font-serif">
                  {personalInfo.degree} – In Progress
                </div>
                <div className="text-xs sm:text-sm text-stone-800 font-medium">
                  {personalInfo.university}
                </div>
                <div className="text-xs sm:text-sm italic text-stone-600">
                  {personalInfo.college} – 2025 to 2028
                </div>
              </div>
            </div>

            {/* SKILLS */}
            <div className="space-y-2.5">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-stone-950 border-b border-stone-300 pb-1.5 font-mono">
                SKILLS
              </h2>
              <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-stone-800">
                <li><span className="font-semibold text-stone-950">Word Processing</span> (MS Word)</li>
                <li><span className="font-semibold text-stone-950">Spreadsheet Management</span> (MS Excel)</li>
                <li><span className="font-semibold text-stone-950">Presentation Design</span> (MS PowerPoint)</li>
                <li><span className="font-semibold text-stone-950">Time Management & Organization</span></li>
                <li><span className="font-semibold text-stone-950">Responsibility & Reliability</span></li>
              </ul>
            </div>

            {/* LANGUAGES */}
            <div className="space-y-2.5">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-stone-950 border-b border-stone-300 pb-1.5 font-mono">
                LANGUAGES
              </h2>
              <p className="text-xs sm:text-sm text-stone-800 font-medium tracking-wide">
                English &nbsp;|&nbsp; Hindi &nbsp;|&nbsp; German
              </p>
            </div>

            {/* Additional Academic Detail for Completeness */}
            <div className="space-y-2.5 pt-2 border-t border-stone-200">
              <h2 className="text-xs sm:text-sm font-bold uppercase tracking-widest text-stone-950 border-b border-stone-300 pb-1.5 font-mono">
                CORE COURSEWORK & DOMAINS
              </h2>
              <div className="grid grid-cols-2 gap-2 text-xs text-stone-700 font-light">
                <div>• Principles & Practice of Management</div>
                <div>• Financial Accounting & Costing</div>
                <div>• Business Statistics & Analytics</div>
                <div>• Organizational Behavior & HR</div>
                <div>• Marketing Management</div>
                <div>• Business Ethics & Communication</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
