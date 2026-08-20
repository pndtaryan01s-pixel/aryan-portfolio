import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Copy, 
  Check, 
  MessageSquare, 
  Download, 
  ExternalLink, 
  Sparkles,
  UserCheck
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface ContactSectionProps {
  onCopyText: (text: string, label: string) => void;
  copiedKey: string | null;
  onShowToast: (message: string, type?: 'success' | 'info' | 'error') => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ 
  onCopyText, 
  copiedKey,
  onShowToast
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Internship & Career Opportunity',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      onShowToast('Please fill in all required fields.', 'error');
      return;
    }

    setIsSubmitting(true);
    // Simulate sending message
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      onShowToast('Message prepared! Direct email client can also be launched.', 'success');
      
      // Auto open mailto link as convenience
      const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
      
      // We don't block the UI
      try {
        window.location.href = mailtoUrl;
      } catch (err) {
        // fallback
      }
    }, 600);
  };

  const downloadVCard = () => {
    const vcard = `BEGIN:VCARD
VERSION:3.0
N:Dubey;Aryan;;;
FN:Aryan Dubey
TITLE:Business Administration Student
ORG:Aravali College (YMCA University)
TEL;TYPE=CELL,VOICE:${personalInfo.phone}
EMAIL;TYPE=PREF,INTERNET:${personalInfo.email}
ADR;TYPE=HOME:;;${personalInfo.address};Faridabad;Haryana;;India
NOTE:Proficient in MS Excel, MS PowerPoint, MS Word, and Business Analytics.
END:VCARD`;

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Aryan_Dubey_Contact.vcf');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    onShowToast('Aryan Dubey contact card (.vcf) downloaded!', 'success');
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-[#0A0A0A] border-t border-white/[0.08]">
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
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#F5F5F5] tracking-tight">
            Connect & Collaborate
          </h2>
          <p className="text-base text-[#A3A3A3] mt-2 font-light">
            Interested in discussing an internship, project collaboration, or administrative role? Feel free to reach out.
          </p>
        </motion.div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Direct Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            
            {/* Email Card */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#121212] rounded-2xl p-5 border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:border-white/20 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-white/[0.08] text-white">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-400 font-mono">Email Address</div>
                    <div className="text-sm font-bold text-[#F5F5F5] font-mono">
                      {personalInfo.email}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onCopyText(personalInfo.email, 'email')}
                  className="p-2 rounded-xl text-stone-400 hover:text-white bg-[#1A1A1A] hover:bg-[#252525] border border-white/10 transition-colors cursor-pointer"
                  title="Copy email address"
                  aria-label="Copy email address"
                >
                  {copiedKey === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="pt-2 flex justify-end">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-xs font-semibold text-stone-200 hover:text-white hover:underline inline-flex items-center gap-1"
                >
                  <span>Open Email Client</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>

            {/* Phone Card */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#121212] rounded-2xl p-5 border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:border-white/20 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-white/[0.08] text-white">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-stone-400 font-mono">Direct Phone</div>
                    <div className="text-sm font-bold text-[#F5F5F5] font-mono">
                      {personalInfo.phone}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onCopyText(personalInfo.phone, 'phone')}
                  className="p-2 rounded-xl text-stone-400 hover:text-white bg-[#1A1A1A] hover:bg-[#252525] border border-white/10 transition-colors cursor-pointer"
                  title="Copy phone number"
                  aria-label="Copy phone number"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="pt-2 flex justify-end gap-3 text-xs">
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="font-semibold text-stone-200 hover:text-white hover:underline inline-flex items-center gap-1"
                >
                  <span>Call Directly</span>
                  <Phone className="w-3 h-3" />
                </a>
                <span className="text-stone-600">•</span>
                <a
                  href={`https://wa.me/919911844152?text=${encodeURIComponent('Hello Aryan, I viewed your portfolio and would like to connect.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-emerald-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>WhatsApp Message</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </motion.div>

            {/* Location Card */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#121212] rounded-2xl p-5 border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
            >
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-white/[0.08] text-white shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-stone-400 font-mono">Location & Base</div>
                  <div className="text-sm font-bold text-[#F5F5F5]">
                    {personalInfo.address}
                  </div>
                  <p className="text-xs text-stone-400 mt-1 font-light">
                    Delhi NCR Region • Available for on-site & hybrid opportunities
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Save vCard Button */}
            <motion.button
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={downloadVCard}
              id="download-vcard-btn"
              className="w-full py-3.5 px-4 rounded-2xl bg-[#141414] hover:bg-[#1E1E1E] border border-white/10 hover:border-white/20 text-stone-200 hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4 text-stone-400" />
              <span>Save Aryan Dubey to Contacts (.vcf)</span>
            </motion.button>

          </motion.div>

          {/* Right Message Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 bg-[#121212] rounded-3xl p-6 sm:p-8 border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
          >
            
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <div>
                <h3 className="text-xl font-serif font-bold text-[#F5F5F5]">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-stone-400 font-light mt-0.5">
                  Fill out the details below to dispatch an inquiry to Aryan.
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-[#1C1C1C] border border-white/[0.08] text-stone-200">
                <MessageSquare className="w-5 h-5" />
              </div>
            </div>

            {submitted ? (
              <div className="bg-emerald-950/40 border border-emerald-800/80 rounded-2xl p-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-900/80 text-emerald-300 flex items-center justify-center mx-auto border border-emerald-700/60">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-emerald-200 font-serif">
                  Message Prepared & Sent!
                </h4>
                <p className="text-xs text-emerald-300 max-w-md mx-auto font-light">
                  Thank you for reaching out. You can also contact Aryan directly at <strong className="underline font-mono">{personalInfo.email}</strong> or by phone.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-3 px-5 py-2.5 bg-white text-black rounded-xl text-xs font-bold hover:bg-stone-200 transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#181818] border border-white/10 text-white text-sm focus:outline-hidden focus:ring-1 focus:ring-white/40 focus:border-white/40 placeholder:text-stone-600 transition-all font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#181818] border border-white/10 text-white text-sm focus:outline-hidden focus:ring-1 focus:ring-white/40 focus:border-white/40 placeholder:text-stone-600 transition-all font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                    Opportunity / Inquiry Type
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#181818] border border-white/10 text-white text-sm focus:outline-hidden focus:ring-1 focus:ring-white/40 focus:border-white/40 transition-all font-sans"
                  >
                    <option value="Internship & Career Opportunity" className="bg-[#181818] text-white">Summer Internship Opportunity</option>
                    <option value="Entry-Level Management Role" className="bg-[#181818] text-white">Entry-Level Business Role</option>
                    <option value="Academic Project & Research" className="bg-[#181818] text-white">Academic Project Collaboration</option>
                    <option value="General Professional Inquiry" className="bg-[#181818] text-white">General Professional Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-stone-300 mb-1.5">
                    Message Details *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Provide brief context regarding the role or project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#181818] border border-white/10 text-white text-sm focus:outline-hidden focus:ring-1 focus:ring-white/40 focus:border-white/40 placeholder:text-stone-600 transition-all resize-none font-sans"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  id="contact-submit-btn"
                  className="w-full py-3.5 px-6 rounded-xl bg-white text-black font-bold text-sm hover:bg-stone-200 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 active:scale-98"
                >
                  {isSubmitting ? (
                    <span>Processing...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Dispatch Message</span>
                    </>
                  )}
                </button>

              </form>
            )}

          </motion.div>

        </div>

      </div>
    </section>
  );
};
