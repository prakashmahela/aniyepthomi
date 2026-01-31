import React from 'react';
import { Play, Sparkles, Heart, Users, BookOpen, Quote } from 'lucide-react';

interface HeroProps {
  onMissionClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onMissionClick }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full mb-6 border border-white/10 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-slate-300">Director, LFI Nagaland</span>
            <Sparkles size={12} className="text-orange-400" />
          </div>
          
          <h1 className="text-5xl md:text-7xl xl:text-8xl font-black mb-8 leading-[1.1] tracking-tight text-white">
            Leading with <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">Purpose</span>, Serving with Love
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-xl leading-relaxed">
            "Pain and purpose walk together." Ani Yepthomi is a visionary educationist dedicated to character-building and holistic youth development in the heart of Nagaland.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            {/* Primary Action Button with Animated Border */}
            <div className="relative p-[1.5px] rounded-2xl overflow-hidden group/btn w-fit animate-pulse-subtle">
              <div className="absolute inset-[-200%] bg-[conic-gradient(from_0deg,transparent_0%,rgba(244,63,94,0.6)_25%,transparent_50%,rgba(251,146,60,0.4)_75%,transparent_100%)] animate-rotate-slow pointer-events-none" />
              <button 
                onClick={onMissionClick}
                className="relative px-8 py-3 md:px-10 md:py-4 bg-white text-slate-950 text-xs md:text-base font-extrabold rounded-[15px] hover:bg-slate-50 transition-all flex items-center justify-center whitespace-nowrap hero-primary-btn"
              >
                Explore Our Mission
              </button>
            </div>

            {/* Secondary Action Button with Animated Border */}
            <div className="relative p-[1.5px] rounded-2xl overflow-hidden group/btn w-fit animate-pulse-subtle">
              <div className="absolute inset-[-200%] bg-[conic-gradient(from_0deg,transparent_0%,rgba(255,255,255,0.2)_25%,transparent_50%,rgba(244,63,94,0.3)_75%,transparent_100%)] animate-rotate-slow pointer-events-none" />
              <a 
                href="https://youtu.be/wAS-1SX7fFs?si=PJMfaoaECYSJ8mh_" 
                target="_blank" 
                rel="noopener noreferrer"
                className="relative px-8 py-3 md:px-10 md:py-4 glass text-white text-xs md:text-base font-extrabold rounded-[15px] flex items-center justify-center gap-3 transition-all whitespace-nowrap hero-secondary-btn"
              >
                <div className="w-5 h-5 md:w-8 md:h-8 rounded-full bg-rose-500/20 flex items-center justify-center">
                  <Play size={10} className="fill-white md:w-[14px] md:h-[14px]" />
                </div>
                Watch Vision Film
              </a>
            </div>
          </div>

          <div className="mt-12 flex items-center gap-6 pt-12 border-t border-white/5">
            <div className="flex items-center gap-2">
              <Users className="text-rose-500" size={20} />
              <span className="text-sm text-slate-500">
                Mentoring the <span className="text-white font-bold">Next Generation</span> of Leaders
              </span>
            </div>
          </div>
        </div>

        {/* Right Side - Image Card with Premium Visuals */}
        <div className="relative flex items-center justify-center lg:justify-end">
          
          {/* BACKGROUND LIGHT EFFECTS */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none z-0">
            <div className="absolute inset-0 bg-rose-500/10 blur-[120px] rounded-full opacity-50" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] 
              bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-500/20 via-transparent to-transparent 
              blur-[80px] opacity-0 group-hover:opacity-100 transition-all duration-1000 transform scale-75 group-hover:scale-100" />
          </div>
          
          {/* WRAPPER WITH IDLE ANIMATION */}
          <div className="relative z-10 w-full max-w-[380px] group animate-float-subtle">
            
            {/* Background Glow */}
            <div className="absolute -inset-10 bg-gradient-to-tr from-rose-500/20 to-orange-500/0 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />

            {/* PREMIUM ANIMATED BORDER CONTAINER */}
            <div className="relative p-[1px] rounded-[40px] overflow-hidden">
                {/* Border Animation Background */}
                <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0%,rgba(255,255,255,0.2)_25%,transparent_50%,rgba(244,63,94,0.4)_75%,transparent_100%)] animate-rotate-slow opacity-80 group-hover:animate-rotate-fast group-hover:opacity-100 transition-all duration-700" />
                
                {/* INNER CONTENT CARD */}
                <div className="relative glass p-3 rounded-[39px] border border-white/10 shadow-2xl shadow-rose-500/10 transform transition-all duration-700 group-hover:scale-[1.01] group-hover:shadow-[0_0_50px_rgba(244,63,94,0.3)] bg-slate-950/60">
                  {/* Main Image Container */}
                  <div className="relative overflow-hidden rounded-[32px] aspect-[4/5] bg-slate-900">
                    <img 
                      src="https://i.ibb.co/b56LBsyj/Whats-App-Image-2026-01-16-at-2-09-53-PM.jpg" 
                      alt="Ani Yepthomi - Leadership" 
                      className="w-full h-full object-cover transition-all duration-1000 scale-110 group-hover:scale-100"
                    />
                    
                    {/* Image Overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent opacity-80" />
                    
                    {/* Premium Moving Shine */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1500 ease-in-out pointer-events-none" />
                  </div>
                </div>
            </div>

            {/* FLOATING DECORATIVE ELEMENTS */}
            <div className="absolute -top-4 -right-4 glass p-3 rounded-2xl shadow-2xl animate-float z-20 border border-white/20 group-hover:border-rose-500 transition-colors backdrop-blur-2xl">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-orange-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(251,146,60,0.3)]">
                  <BookOpen className="text-orange-500" size={16} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter">Mentorship</p>
                  <p className="text-white text-xs font-bold">150+ Skills</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-4 glass p-3 rounded-2xl shadow-2xl animate-[float_5s_ease-in-out_infinite_1s] z-20 border border-white/20 group-hover:border-pink-500 transition-colors backdrop-blur-2xl">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-pink-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(236,72,153,0.3)]">
                  <Heart className="text-pink-500" size={16} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-medium uppercase tracking-tighter">Impact</p>
                  <p className="text-white text-xs font-bold">5k+ Lives</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};