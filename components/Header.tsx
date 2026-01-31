import React, { useState, useEffect } from 'react';
import { Menu, X, GraduationCap, Send, Sun, Moon } from 'lucide-react';
import { ViewState } from '../App';

interface HeaderProps {
  isScrolled: boolean;
  onNavigate: (view: ViewState) => void;
  isLightMode: boolean;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isScrolled, onNavigate, isLightMode, onToggleTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navLinks: { name: string; view: ViewState }[] = [
    { name: 'Education', view: 'skills' },
    { name: 'Leadership', view: 'mission' },
    { name: 'Projects', view: 'projects' },
    { name: 'Social Impact', view: 'impact' },
    { name: 'Legacy', view: 'service' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ease-in-out ${
        mobileMenuOpen 
          ? `h-screen inset-0 ${isLightMode ? 'bg-slate-50' : 'bg-slate-950'}` 
          : `${isScrolled ? 'py-4 glass border-b border-white/10' : 'py-6 bg-transparent'}`
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between relative z-[110]">
        {/* Logo */}
        <div 
          onClick={() => {
            onNavigate('main');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="w-10 h-10 accent-gradient rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-indigo-500/20">
            <GraduationCap className="text-white" size={20} />
          </div>
          <span className={`text-2xl font-black tracking-tighter uppercase transition-colors duration-300 ${
            mobileMenuOpen || (isScrolled && !isLightMode) || (!isScrolled && !isLightMode) 
              ? 'text-white' 
              : 'text-slate-900'
          }`}>
            ANI <span className="bg-gradient-to-r from-indigo-500 to-emerald-500 bg-clip-text text-transparent">YEPTHOMI</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => onNavigate(link.view)}
              className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors"
            >
              {link.name}
            </button>
          ))}
          
          <div className="flex items-center gap-4 border-l border-white/10 pl-8">
            <button 
              onClick={onToggleTheme}
              className="p-2.5 rounded-full glass hover:bg-white hover:text-slate-950 transition-all text-white"
              aria-label="Toggle Theme"
            >
              {isLightMode ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            
            <button 
              onClick={() => onNavigate('contact')}
              className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white text-sm font-bold rounded-full hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20 active:scale-95 header-contact-btn"
            >
              Contact
              <Send size={14} />
            </button>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden relative z-[110]">
          <button 
            onClick={onToggleTheme}
            className="p-2 rounded-full glass text-white"
          >
            {isLightMode ? <Moon size={20} className={mobileMenuOpen ? 'text-slate-900' : (isScrolled ? 'text-white' : 'text-white')} /> : <Sun size={20} className="text-white" />}
          </button>
          <button 
            className={`transition-colors duration-300 ${
              mobileMenuOpen 
                ? (isLightMode ? 'text-slate-900' : 'text-white') 
                : (isLightMode && !isScrolled ? 'text-slate-900' : 'text-white')
            }`} 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Content */}
      <div 
        className={`md:hidden transition-all duration-500 ease-in-out ${
          mobileMenuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-10 invisible h-0 overflow-hidden'
        }`}
      >
        <div className="h-[calc(100vh-80px)] flex flex-col px-6 pt-16 pb-10 overflow-y-auto">
          <nav className="flex flex-col gap-6">
            {navLinks.map((link, idx) => (
              <button 
                key={link.name} 
                className={`text-3xl font-black text-left border-b transition-all duration-500 ${
                  mobileMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
                } ${isLightMode ? 'text-slate-900 border-slate-200' : 'text-white border-white/10'} pb-6`}
                style={{ transitionDelay: `${mobileMenuOpen ? idx * 50 : 0}ms` }}
                onClick={() => {
                  onNavigate(link.view);
                  setMobileMenuOpen(false);
                }}
              >
                {link.name}
              </button>
            ))}
          </nav>
          <div className="mt-auto space-y-6 pt-10">
            <button 
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('contact');
              }}
              className="w-full flex items-center justify-center gap-3 px-6 py-5 bg-indigo-600 text-white text-xl font-bold rounded-2xl shadow-xl shadow-indigo-600/20 active:scale-95 header-contact-btn"
            >
              Send Enquiry
              <Send size={20} />
            </button>
            <p className={`text-center text-[10px] font-black uppercase tracking-[0.4em] ${isLightMode ? 'text-slate-400' : 'text-slate-600'}`}>
              LFI | Educational Leadership
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};