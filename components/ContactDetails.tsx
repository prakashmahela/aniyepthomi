
import React, { useState } from 'react';
import { ArrowLeft, Send, CheckCircle2, Loader2, Mail, User, MessageSquare } from 'lucide-react';

interface ContactDetailsProps {
  onBack: () => void;
}

export const ContactDetails: React.FC<ContactDetailsProps> = ({ onBack }) => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    
    const recipient = 'ani.yepthomi@gmail.com';
    const bodyText = `Inquiry from: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    const subjectLine = `[LFI Inquiry] ${formData.subject}`;
    
    // Construct the Gmail Web Compose URL
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`;
    
    // Attempt to open Gmail in a new tab
    const gmailWindow = window.open(gmailUrl, '_blank');
    
    // Safety fallback: if popup is blocked or user isn't using Gmail web, provide a mailto backup
    if (!gmailWindow) {
      window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`;
    }
    
    // Transition to success state
    setTimeout(() => {
      setFormState('success');
    }, 1200);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-24 px-4 md:px-6 animate-fade-in relative overflow-x-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-500/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-rose-500 font-bold mb-10 md:mb-16 transition-all text-[10px] md:text-[11px] uppercase tracking-[0.3em] hover:opacity-70"
        >
          <ArrowLeft size={14} />
          Back to Overview
        </button>

        <header className="mb-10 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-4 md:mb-6">
            <Mail size={12} className="text-rose-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Direct Office Inquiry</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-white mb-6 md:mb-8 leading-[1.1] tracking-tight pr-6 md:pr-10 pb-2">
            Connect with <br />
            <span className="bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent italic inline-block">Ani Yepthomi</span>
          </h1>
          <p className="text-slate-400 text-base md:text-xl leading-relaxed max-w-3xl font-medium">
            Use the secure portal below to send your message directly to Ani Yepthomi's office.
          </p>
        </header>

        {formState === 'success' ? (
          <div className="py-12 md:py-20 glass rounded-[32px] md:rounded-[40px] border border-white/5 text-center animate-fade-in">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
              <CheckCircle2 className="text-emerald-500" size={32} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Message Prepared</h2>
            <p className="text-slate-400 text-sm md:text-lg max-w-sm mx-auto mb-8 leading-relaxed font-light px-6">
              Please ensure you hit 'Send' in the window that just opened.
            </p>
            <button 
              onClick={onBack}
              className="px-8 py-3.5 md:px-10 md:py-4 bg-white text-slate-950 font-bold rounded-2xl hover:scale-105 transition-all shadow-xl text-sm md:text-base"
            >
              Return to Overview
            </button>
          </div>
        ) : (
          <div className="relative p-[1px] rounded-[32px] md:rounded-[40px] overflow-hidden group">
            {/* Premium Animated Border */}
            <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0%,rgba(244,63,94,0.1)_30%,transparent_60%,rgba(251,146,60,0.1)_80%,transparent_100%)] animate-rotate-slow opacity-80 group-hover:animate-rotate-fast transition-all duration-700" />
            
            <div className="relative glass bg-slate-950/80 p-6 md:p-12 rounded-[31px] md:rounded-[39px] border border-white/5 group-hover:border-white/10 transition-all">
              <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                  <div className="space-y-2 md:space-y-3">
                    <label className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Full Name</label>
                    <div className="relative group/input">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within/input:text-rose-500 transition-colors" size={18} />
                      <input 
                        required
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your Name"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 md:py-5 pl-12 pr-4 text-white focus:outline-none focus:border-rose-500/50 focus:bg-white/10 transition-all placeholder:text-white/40"
                      />
                    </div>
                  </div>
                  <div className="space-y-2 md:space-y-3">
                    <label className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Email Address</label>
                    <div className="relative group/input">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within/input:text-rose-500 transition-colors" size={18} />
                      <input 
                        required
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="email@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 md:py-5 pl-12 pr-4 text-white focus:outline-none focus:border-rose-500/50 focus:bg-white/10 transition-all placeholder:text-white/40"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 md:space-y-3">
                  <label className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Subject</label>
                  <input 
                    required
                    type="text" 
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Subject of Inquiry"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 md:py-5 px-6 text-white focus:outline-none focus:border-rose-500/50 focus:bg-white/10 transition-all placeholder:text-white/40"
                  />
                </div>

                <div className="space-y-2 md:space-y-3">
                  <label className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 ml-1">Detailed Message</label>
                  <div className="relative group/input">
                    <MessageSquare className="absolute left-4 top-5 text-slate-500 group-focus-within/input:text-rose-500 transition-colors" size={18} />
                    <textarea 
                      required
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="How can we help discover your talent?"
                      rows={4}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 md:py-5 pl-12 pr-4 text-white focus:outline-none focus:border-rose-500/50 focus:bg-white/10 transition-all placeholder:text-white/40 resize-none text-sm md:text-base"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="w-full py-4 md:py-6 bg-gradient-to-r from-rose-500 to-orange-500 text-white font-black rounded-2xl shadow-xl shadow-rose-500/20 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-70 group/btn overflow-hidden relative text-sm md:text-base"
                >
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500" />
                  {formState === 'submitting' ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Opening Secure Channel...
                    </>
                  ) : (
                    <>
                      <span className="relative z-10">Send to Gmail</span>
                      <Send size={18} className="relative z-10 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
                <div className="flex items-center justify-center gap-2 pt-2 md:pt-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                  <p className="text-[9px] md:text-[10px] text-slate-500 uppercase tracking-[0.3em] font-black">
                    Direct Channel to ani.yepthomi@gmail.com
                  </p>
                </div>
              </form>
            </div>
          </div>
        )}
        
        <div className="mt-20 md:mt-40 pt-16 border-t border-white/10 text-center">
          <p className="text-slate-500 text-[9px] md:text-[10px] uppercase tracking-[0.5em] font-black">
            Communication Node — Office of Ani Yepthomi
          </p>
        </div>
      </div>
    </div>
  );
};
