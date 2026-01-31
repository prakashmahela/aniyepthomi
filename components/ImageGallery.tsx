
import React from 'react';

export const ImageGallery: React.FC = () => {
  // 6 unique landscape images per row (repeated for infinite scroll)
  const row1 = [
    'https://i.ibb.co/j9SztSxm/Whats-App-Image-2026-01-22-at-12-20-41-PM-1.jpg',
    'https://i.ibb.co/RGBWyY3p/Whats-App-Image-2026-01-22-at-12-20-41-PM.jpg',
    'https://i.ibb.co/v49W9BfX/Whats-App-Image-2026-01-22-at-12-20-40-PM-1.jpg',
    'https://i.ibb.co/GvX0jDQ7/Whats-App-Image-2026-01-22-at-12-20-40-PM.jpg',
    'https://i.ibb.co/gLz80nP2/Whats-App-Image-2026-01-22-at-12-20-39-PM-1.jpg',
    'https://i.ibb.co/dw5pJ0YQ/Whats-App-Image-2026-01-22-at-12-20-39-PM.jpg',
  ];

  const row2 = [
    'https://i.ibb.co/XZx7mszS/Whats-App-Image-2026-01-22-at-12-20-38-PM-2.jpg',
    'https://i.ibb.co/0pw7XGvh/Whats-App-Image-2026-01-22-at-12-20-38-PM-1.jpg',
    'https://i.ibb.co/s9r2zPcm/Whats-App-Image-2026-01-22-at-12-20-38-PM.jpg',
    'https://i.ibb.co/Kp34JcjZ/Whats-App-Image-2026-01-22-at-12-20-37-PM-2.jpg',
    'https://i.ibb.co/3yqxGzjp/Whats-App-Image-2026-01-22-at-12-20-37-PM-1.jpg',
    'https://i.ibb.co/3JznSrz/Whats-App-Image-2026-01-22-at-12-20-37-PM.jpg',
  ];

  return (
    <section className="py-20 overflow-hidden bg-slate-950/20">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center md:text-left">
        <h2 className="text-[10px] font-black text-rose-500 uppercase tracking-[0.5em] mb-3">Visual Legacy</h2>
        <h3 className="text-3xl md:text-4xl font-black text-white">Capturing moments of service.</h3>
      </div>

      <div className="space-y-6">
        {/* Row 1 - Scrolling Left */}
        <div className="flex w-fit animate-marquee hover:[animation-play-state:paused] gap-4 px-4">
          {[...row1, ...row1].map((img, idx) => (
            <div 
              key={`r1-${idx}`} 
              className="relative shrink-0 w-[240px] md:w-[360px] aspect-[16/10] p-[1.5px] rounded-[20px] overflow-hidden group"
            >
              {/* Premium Animated Border */}
              <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0%,rgba(244,63,94,0.3)_25%,transparent_50%,rgba(251,146,60,0.15)_75%,transparent_100%)] animate-rotate-slow opacity-100 transition-all duration-700" />
              <div className="relative h-full w-full glass bg-slate-900 rounded-[19px] overflow-hidden border border-white/5">
                <img 
                  src={img} 
                  alt={`LFI Service ${idx + 1}`} 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" 
                />
              </div>
            </div>
          ))}
        </div>

        {/* Row 2 - Scrolling Right */}
        <div className="flex w-fit animate-marquee-reverse hover:[animation-play-state:paused] gap-4 px-4">
          {[...row2, ...row2].map((img, idx) => (
            <div 
              key={`r2-${idx}`} 
              className="relative shrink-0 w-[240px] md:w-[360px] aspect-[16/10] p-[1.5px] rounded-[20px] overflow-hidden group"
            >
              {/* Premium Animated Border */}
              <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0%,rgba(251,146,60,0.3)_25%,transparent_50%,rgba(244,63,94,0.15)_75%,transparent_100%)] animate-rotate-slow opacity-100 transition-all duration-700" />
              <div className="relative h-full w-full glass bg-slate-900 rounded-[19px] overflow-hidden border border-white/5">
                <img 
                  src={img} 
                  alt={`LFI Impact ${idx + 1}`} 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105" 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
