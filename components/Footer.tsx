
import React from 'react';
import { GraduationCap, Twitter, Instagram, Globe, Linkedin } from 'lucide-react';
import { ViewState } from '../App';

interface FooterProps {
  onNavigate?: (view: ViewState) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Institution',
      links: [
        { name: 'About LFI', view: 'inst-about' },
        { name: 'Academics', view: 'inst-academics' },
        { name: 'Admissions', view: 'inst-admissions' },
        { name: 'Skill Center', view: 'skills' }
      ]
    },
    {
      title: 'Advocacy',
      links: [
        { name: 'Youth Parliament', view: 'adv-youth' },
        { name: 'Women Empowerment', view: 'adv-women' },
        { name: 'Environment', view: 'phil-environment' },
        { name: 'Mentorship', view: 'phil-mentorship' }
      ]
    },
    {
      title: 'Contact',
      links: [
        { name: 'Visit Now', url: 'https://maps.app.goo.gl/kyhyMk5Y3B3yfFvy6' }
      ]
    }
  ];

  return (
    <footer className="pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => onNavigate?.('main')}>
              <div className="w-8 h-8 accent-gradient rounded-lg flex items-center justify-center">
                <GraduationCap className="text-white" size={16} />
              </div>
              <span className="text-xl font-black tracking-tighter text-white uppercase">
                ANI <span className="bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">YEPTHOMI</span>
              </span>
            </div>
            <p className="text-slate-400 max-w-sm mb-8">
              Director of Livingstone Foundation International and mentor to the youth of Nagaland. Building a legacy through consistency and character.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {footerLinks.map((section, idx) => (
            <div key={idx}>
              <h5 className="text-white font-bold mb-6">{section.title}</h5>
              <ul className="space-y-4">
                {section.links.map((link: any, lIdx) => (
                  <li key={lIdx}>
                    {link.url ? (
                      <a 
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-white transition-colors text-sm text-left block"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <button 
                        onClick={() => onNavigate?.(link.view as ViewState)}
                        className="text-slate-400 hover:text-white transition-colors text-sm text-left"
                      >
                        {link.name}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-500 text-sm text-center md:text-left">
            © {currentYear} Ani Yepthomi & LFI. All rights reserved. Shaping the leaders of tomorrow.
          </p>
          <div className="flex items-center gap-8">
            <a href="#" className="text-slate-500 hover:text-white text-xs transition-colors">Privacy</a>
            <a href="#" className="text-slate-500 hover:text-white text-xs transition-colors">Terms</a>
            <a href="#" className="text-slate-500 hover:text-white text-xs transition-colors">LFI Portal</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
