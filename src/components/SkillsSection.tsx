import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  FileSpreadsheet, 
  Presentation, 
  FileText, 
  Clock, 
  ShieldCheck, 
  TrendingUp, 
  Check, 
  Layers, 
  Calculator, 
  Sparkles,
  ChevronRight,
  Eye
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'excel' | 'powerpoint' | 'word'>('excel');

  // Excel Interactive Simulator State
  const [revenue, setRevenue] = useState<number>(450000);
  const [cogs, setCogs] = useState<number>(180000);
  const [operatingExpenses, setOperatingExpenses] = useState<number>(120000);

  const grossProfit = revenue - cogs;
  const grossMargin = revenue > 0 ? ((grossProfit / revenue) * 100).toFixed(1) : '0';
  const netIncome = grossProfit - operatingExpenses;
  const netMargin = revenue > 0 ? ((netIncome / revenue) * 100).toFixed(1) : '0';

  const getSkillIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileSpreadsheet': return <FileSpreadsheet className="w-5 h-5 text-emerald-400" />;
      case 'Presentation': return <Presentation className="w-5 h-5 text-amber-400" />;
      case 'FileText': return <FileText className="w-5 h-5 text-sky-400" />;
      case 'Clock': return <Clock className="w-5 h-5 text-indigo-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-stone-200" />;
      default: return <Sparkles className="w-5 h-5 text-stone-200" />;
    }
  };

  return (
    <section id="skills" className="py-16 md:py-24 bg-[#050505]">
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
            Technical & Soft Skills
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F5F5] tracking-tight">
            Competencies & Tool Mastery
          </h2>
          <p className="text-base text-[#A3A3A3] mt-2 font-light">
            Structured skillsets across industry-standard productivity suites and management practices.
          </p>
        </motion.div>

        {/* Skill Category Cards */}
        <div className="space-y-12 mb-16">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: catIdx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div className="border-b border-white/10 pb-3">
                <h3 className="text-xl font-serif font-bold text-[#F5F5F5]">
                  {category.name}
                </h3>
                <p className="text-xs text-stone-400 mt-0.5 font-light">
                  {category.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {category.skills.map((skill, sIdx) => (
                  <motion.div
                    key={sIdx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.1 + (sIdx * 0.08), ease: [0.22, 1, 0.36, 1] }}
                    className="bg-[#0D0D0D] rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-2.5 rounded-xl bg-[#171717] border border-white/[0.08]">
                          {getSkillIcon(skill.iconName)}
                        </div>
                        <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-[#171717] text-stone-200 border border-white/10">
                          {skill.level}
                        </span>
                      </div>

                      <h4 className="text-base font-bold text-[#F5F5F5] mb-1.5">
                        {skill.name}
                      </h4>
                      <p className="text-xs text-stone-400 leading-relaxed mb-4 font-light">
                        {skill.description}
                      </p>
                    </div>

                    <div>
                      {/* Proficiency Bar */}
                      <div className="space-y-1.5 mb-4">
                        <div className="flex justify-between text-2xs font-mono font-semibold text-stone-400">
                          <span>Proficiency Metric</span>
                          <span>{skill.percentage}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-[#222222] rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.percentage}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, delay: 0.2 + (sIdx * 0.08), ease: [0.22, 1, 0.36, 1] }}
                            className="h-full bg-white rounded-full"
                          ></motion.div>
                        </div>
                      </div>

                      {/* Key highlights */}
                      <ul className="space-y-1.5 border-t border-white/[0.08] pt-3">
                        {skill.keyHighlights.map((hl, hIdx) => (
                          <li key={hIdx} className="text-2xs sm:text-xs text-stone-300 flex items-start gap-1.5 font-light">
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Tool Mastery Workbench */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[#0A0A0A] rounded-3xl p-6 sm:p-8 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
        >
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-stone-400">
                <Layers className="w-4 h-4" />
                Interactive Capability Sandbox
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#F5F5F5] mt-1">
                Practical Application Showcase
              </h3>
              <p className="text-xs sm:text-sm text-stone-400 font-light">
                Explore real-world simulated outputs demonstrating Aryan's hands-on proficiency in MS Office tools.
              </p>
            </div>

            {/* Tool Selection Tabs */}
            <div className="flex items-center gap-1.5 bg-[#141414] p-1.5 rounded-2xl border border-white/10 shrink-0">
              <button
                onClick={() => setActiveTab('excel')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'excel'
                    ? 'bg-white text-black shadow-md'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                <span>MS Excel Model</span>
              </button>

              <button
                onClick={() => setActiveTab('powerpoint')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'powerpoint'
                    ? 'bg-white text-black shadow-md'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                <Presentation className="w-4 h-4 text-amber-600" />
                <span>MS PowerPoint Deck</span>
              </button>

              <button
                onClick={() => setActiveTab('word')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'word'
                    ? 'bg-white text-black shadow-md'
                    : 'text-stone-400 hover:text-white'
                }`}
              >
                <FileText className="w-4 h-4 text-blue-600" />
                <span>MS Word Report</span>
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="pt-6">
            
            {/* EXCEL TAB */}
            {activeTab === 'excel' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-400 font-mono">
                  <span>Live Financial P&L Spreadsheet Model (Tweak input values to see real-time calculation)</span>
                  <span className="bg-[#171717] text-stone-300 border border-white/10 px-2 py-0.5 rounded text-2xs">Formula: =SUM(Revenue - COGS)</span>
                </div>

                {/* Interactive Sliders / Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#121212] p-4 rounded-2xl border border-white/10">
                  <div>
                    <label className="text-xs font-semibold text-stone-300 flex justify-between">
                      <span>Total Revenue (INR)</span>
                      <span className="font-mono font-bold text-white">₹{revenue.toLocaleString()}</span>
                    </label>
                    <input
                      type="range"
                      min="100000"
                      max="1000000"
                      step="25000"
                      value={revenue}
                      onChange={(e) => setRevenue(Number(e.target.value))}
                      className="w-full mt-2 accent-white cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-stone-300 flex justify-between">
                      <span>Cost of Goods Sold (COGS)</span>
                      <span className="font-mono font-bold text-white">₹{cogs.toLocaleString()}</span>
                    </label>
                    <input
                      type="range"
                      min="50000"
                      max={revenue}
                      step="10000"
                      value={cogs}
                      onChange={(e) => setCogs(Number(e.target.value))}
                      className="w-full mt-2 accent-amber-400 cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-stone-300 flex justify-between">
                      <span>Operating Expenses (OpEx)</span>
                      <span className="font-mono font-bold text-white">₹{operatingExpenses.toLocaleString()}</span>
                    </label>
                    <input
                      type="range"
                      min="20000"
                      max="400000"
                      step="10000"
                      value={operatingExpenses}
                      onChange={(e) => setOperatingExpenses(Number(e.target.value))}
                      className="w-full mt-2 accent-sky-400 cursor-pointer"
                    />
                  </div>
                </div>

                {/* Simulated Spreadsheet Grid */}
                <div className="bg-[#0D0D0D] rounded-2xl border border-white/10 overflow-x-auto shadow-2xl">
                  {/* Excel Sheet Header Bar */}
                  <div className="bg-[#0F291E] border-b border-emerald-800/40 text-emerald-200 px-4 py-2.5 text-xs font-semibold flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                      <span>Financial_Forecast_Model_v2.4.xlsx - Sheet1 [Active]</span>
                    </div>
                    <span className="text-2xs bg-emerald-950/80 border border-emerald-700/60 px-2 py-0.5 rounded font-mono text-emerald-300">MS EXCEL 2026 ENGINE</span>
                  </div>

                  <table className="w-full text-xs text-left">
                    <thead className="bg-[#171717] text-stone-400 font-mono border-b border-white/10">
                      <tr>
                        <th className="py-2 px-3 w-12 text-center bg-[#1A1A1A]">#</th>
                        <th className="py-2 px-4 font-semibold">Line Item (Account)</th>
                        <th className="py-2 px-4 font-semibold text-right">Computed Value</th>
                        <th className="py-2 px-4 font-semibold text-right">Margin / %</th>
                        <th className="py-2 px-4 font-semibold">Excel Formula Used</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] font-mono">
                      <tr className="hover:bg-white/[0.03]">
                        <td className="py-2.5 px-3 text-center bg-[#141414] text-stone-500">1</td>
                        <td className="py-2.5 px-4 font-sans font-medium text-stone-200">Gross Sales Revenue</td>
                        <td className="py-2.5 px-4 text-right font-bold text-white">₹{revenue.toLocaleString()}</td>
                        <td className="py-2.5 px-4 text-right text-stone-400">100.0%</td>
                        <td className="py-2.5 px-4 text-stone-500 text-2xs">=SUM(B3:B12)</td>
                      </tr>
                      <tr className="hover:bg-white/[0.03]">
                        <td className="py-2.5 px-3 text-center bg-[#141414] text-stone-500">2</td>
                        <td className="py-2.5 px-4 font-sans text-stone-300">Cost of Goods Sold (COGS)</td>
                        <td className="py-2.5 px-4 text-right text-rose-400 font-bold">-₹{cogs.toLocaleString()}</td>
                        <td className="py-2.5 px-4 text-right text-stone-400">{((cogs/revenue)*100).toFixed(1)}%</td>
                        <td className="py-2.5 px-4 text-stone-500 text-2xs">=VLOOKUP("COGS", MasterTbl, 3, FALSE)</td>
                      </tr>
                      <tr className="bg-emerald-950/40 font-semibold text-emerald-200">
                        <td className="py-2.5 px-3 text-center bg-emerald-950/80 text-emerald-400">3</td>
                        <td className="py-2.5 px-4 font-sans text-white">Gross Profit</td>
                        <td className="py-2.5 px-4 text-right font-bold text-emerald-300">₹{grossProfit.toLocaleString()}</td>
                        <td className="py-2.5 px-4 text-right font-bold text-emerald-300">{grossMargin}%</td>
                        <td className="py-2.5 px-4 text-emerald-400 text-2xs">=C1 - C2</td>
                      </tr>
                      <tr className="hover:bg-white/[0.03]">
                        <td className="py-2.5 px-3 text-center bg-[#141414] text-stone-500">4</td>
                        <td className="py-2.5 px-4 font-sans text-stone-300">Operating Expenses (Admin & S&M)</td>
                        <td className="py-2.5 px-4 text-right text-rose-400 font-bold">-₹{operatingExpenses.toLocaleString()}</td>
                        <td className="py-2.5 px-4 text-right text-stone-400">{((operatingExpenses/revenue)*100).toFixed(1)}%</td>
                        <td className="py-2.5 px-4 text-stone-500 text-2xs">=SUMIFS(ExpRange, Dept, "Admin")</td>
                      </tr>
                      <tr className="bg-white text-black font-bold">
                        <td className="py-2.5 px-3 text-center bg-stone-200 text-black">5</td>
                        <td className="py-2.5 px-4 font-sans">Net Operating Income</td>
                        <td className="py-2.5 px-4 text-right font-mono">₹{netIncome.toLocaleString()}</td>
                        <td className="py-2.5 px-4 text-right font-mono">{netMargin}%</td>
                        <td className="py-2.5 px-4 text-2xs font-mono text-stone-700">=C3 - C4</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* POWERPOINT TAB */}
            {activeTab === 'powerpoint' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-stone-400 font-mono">
                  <span>Executive Slide Storyboard Design Preview</span>
                  <span className="bg-amber-950/60 text-amber-300 border border-amber-800/60 px-2.5 py-0.5 rounded text-2xs">
                    16:9 WIDESCREEN PRESENTATION
                  </span>
                </div>

                <div className="bg-[#0D0D0D] text-white rounded-2xl p-6 sm:p-8 aspect-video flex flex-col justify-between border border-white/10 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

                  {/* Slide Top Bar */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div className="text-xs uppercase tracking-widest text-amber-400 font-mono font-semibold">
                      STRATEGY BRIEFING • ARYAN DUBEY
                    </div>
                    <div className="text-xs text-stone-400 font-mono">SLIDE 04 / 16</div>
                  </div>

                  {/* Slide Body */}
                  <div className="space-y-4 my-auto py-4">
                    <h4 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                      Competitive Differentiation & Value Proposition
                    </h4>
                    <p className="text-sm text-stone-300 max-w-2xl font-light">
                      Capitalizing on operational agility and digital inventory optimization to outpace conventional competitors in regional Indian markets.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                      <div className="bg-[#141414] p-4 rounded-xl border border-white/10">
                        <div className="text-amber-300 text-sm font-bold mb-1 font-mono">01. Cost Advantage</div>
                        <div className="text-xs text-stone-300 font-light">18% lower distribution overhead via streamlined supplier networks.</div>
                      </div>
                      <div className="bg-[#141414] p-4 rounded-xl border border-white/10">
                        <div className="text-emerald-400 text-sm font-bold mb-1 font-mono">02. Execution Speed</div>
                        <div className="text-xs text-stone-300 font-light">Standardized operational SOPs ensuring zero turnaround delays.</div>
                      </div>
                      <div className="bg-[#141414] p-4 rounded-xl border border-white/10">
                        <div className="text-sky-400 text-sm font-bold mb-1 font-mono">03. Target Fit</div>
                        <div className="text-xs text-stone-300 font-light">Customized product positioning for Tier-2 demographic growth.</div>
                      </div>
                    </div>
                  </div>

                  {/* Slide Footer */}
                  <div className="flex items-center justify-between text-2xs text-stone-400 pt-3 border-t border-white/10 font-mono">
                    <span>BBA Capstone Presentation • YMCA University Affiliation</span>
                    <span>Confidential & Academic Use</span>
                  </div>
                </div>
              </div>
            )}

            {/* WORD TAB */}
            {activeTab === 'word' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-stone-400 font-mono">
                  <span>Structured Executive Report & SOP Documentation Preview</span>
                  <span className="bg-sky-950/60 text-sky-300 border border-sky-800/60 px-2.5 py-0.5 rounded text-2xs">
                    FORMAL A4 REPORT STANDARD
                  </span>
                </div>

                <div className="bg-[#0E0E0E] text-stone-200 rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl space-y-6 max-w-3xl mx-auto">
                  {/* Document Header */}
                  <div className="flex justify-between items-start border-b-2 border-white pb-4 font-sans">
                    <div>
                      <div className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400">
                        STANDARD OPERATING PROCEDURE (SOP)
                      </div>
                      <h4 className="text-lg sm:text-xl font-serif font-bold text-white mt-1">
                        PROC-08: Administrative Inventory Intake & Quality Verification
                      </h4>
                    </div>
                    <div className="text-right text-2xs text-stone-400 font-mono">
                      <div>DOC ID: SOP-2026-08</div>
                      <div>AUTHOR: Aryan Dubey</div>
                    </div>
                  </div>

                  {/* Document Body */}
                  <div className="space-y-4 text-xs sm:text-sm font-sans leading-relaxed text-stone-300">
                    <div>
                      <h5 className="font-bold text-white uppercase text-xs tracking-wider mb-1 font-mono">
                        1.0 Purpose & Scope
                      </h5>
                      <p className="font-light">
                        This document establishes mandatory protocols for logging, inspecting, and cataloging incoming institutional assets to maintain full inventory integrity and financial audit readiness.
                      </p>
                    </div>

                    <div className="bg-[#171717] p-3.5 rounded-xl border-l-4 border-white text-xs text-stone-200">
                      <strong className="text-white">Policy Requirement:</strong> All intake batches exceeding ₹25,000 must undergo dual-custody physical verification within 24 hours of receipt.
                    </div>

                    <div>
                      <h5 className="font-bold text-white uppercase text-xs tracking-wider mb-1 font-mono">
                        2.0 Standard Verification Workflow
                      </h5>
                      <ol className="list-decimal list-inside space-y-1 text-xs text-stone-300 font-light">
                        <li>Match physical Bill of Lading with Vendor Purchase Order.</li>
                        <li>Log discrepancies into the MS Excel Asset Master Tracker.</li>
                        <li>Obtain digital sign-off from Department Head before storage allocation.</li>
                      </ol>
                    </div>
                  </div>

                  {/* Document Sign-off */}
                  <div className="pt-4 border-t border-white/10 flex justify-between items-center text-2xs font-mono text-stone-400">
                    <div>Status: Approved for Operational Release</div>
                    <div>Page 1 of 8</div>
                  </div>
                </div>
              </div>
            )}

          </div>

        </motion.div>

      </div>
    </section>
  );
};
