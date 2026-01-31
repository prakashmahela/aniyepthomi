
import React, { useState } from 'react';
import { X, Send, CheckCircle2, Loader2, Mail, User, MessageSquare } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    
    // Simulating a submission to Ani Yepthomi's office
    // In a real production app, this would hit a backend API that sends the email
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setFormState('success');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md animate-fade-in" 
        onClick={onClose}
      />
      
      {/* Modal Container */}
      <div className="relative w-full max-w-2xl group">
        {/* Thinner Premium Animated Border */}
        <div className="absolute inset-[-1px] rounded-[32px] overflow-hidden">
          <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent,#f43f5e,transparent_25%,#fb923c,transparent_50%,#ec4899,transparent_75%,#f43f5e)] animate-rotate-slow" />
        </div>

        <div className="relative glass bg-[#050507]/90 rounded-[31px] p-8 md:p-12 shadow-2xl border border-white/5 max-h-[90vh] overflow-y-auto">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors p-2 glass rounded-full"
          >
            <X size={20} />
          </button>

          {formState === 'success' ? (
            <div className="py-12 text-center animate-fade-in">
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                <CheckCircle2 className="text-emerald-500" size={40} />
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">Message Received</h2>
              <p className="text-slate-400 text-lg max-w-sm mx-auto mb-10 leading-relaxed">
                Thank you for reaching out. Your enquiry has been sent directly to Ani Yepthomi's office. We will get back to you shortly.
              </p>
              <button 
                onClick={onClose}
                className="px-10 py-4 bg-white text-slate-950 font-bold rounded-2xl hover:scale-105 transition-all"
              >
                Return to Site
              </button>
            </div>
          ) : (
            <>
              <div className="mb-10">
                <h2 className="text-3xl md:text-4xl font-black text-white mb-4 tracking-tight">Direct Inquiry</h2>
                <p className="text-slate-400">Please fill out the form below to connect with Ani Yepthomi.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Your Name</label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-rose-500 transition-colors" size={18} />
                      <input 
                        required
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-rose-500/50 focus:bg-white/10 transition-all placeholder:text-slate-700"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Email Address</label>
                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-rose-500 transition-colors" size={18} />
                      <input 
                        required
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-rose-500/50 focus:bg-white/10 transition-all placeholder:text-slate-700"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Subject</label>
                  <input 
                    required
                    type="text" 
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Mentorship, Speaking, or Institutional Inquiry"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-rose-500/50 focus:bg-white/10 transition-all placeholder:text-slate-700"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Message</label>
                  <div className="relative group">
                    <MessageSquare className="absolute left-4 top-4 text-slate-600 group-focus-within:text-rose-500 transition-colors" size={18} />
                    <textarea 
                      required
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="How can we help you?"
                      rows={5}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-rose-500/50 focus:bg-white/10 transition-all placeholder:text-slate-700 resize-none"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={formState === 'submitting'}
                  className="w-full py-5 bg-gradient-to-r from-rose-500 to-orange-500 text-white font-black rounded-2xl shadow-xl shadow-rose-500/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:hover:scale-100"
                >
                  {formState === 'submitting' ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Sending Enquiry...
                    </>
                  ) : (
                    <>
                      Submit Message
                      <Send size={18} />
                    </>
                  )}
                </button>
                <p className="text-[10px] text-center text-slate-600 uppercase tracking-widest">
                  Secure transmission to ani.yepthomi@lfi.edu.in
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
