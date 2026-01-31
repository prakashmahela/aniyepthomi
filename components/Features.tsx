import React, { useEffect, useRef, useState } from 'react';
import { BookMarked, Cpu, UserCheck, Recycle, Bike, Award } from 'lucide-react';

interface FeaturesProps {
  onFeatureClick?: (id: string) => void;
}

export const Features: React.FC<FeaturesProps> = ({ onFeatureClick }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      id: 'phil-holistic',
      icon: <BookMarked className="text-white" size={26} />,
      title: 'Holistic Education',
      description: 'Moving beyond textbooks to integrate 150+ skill-based activities for complete student development.',
      cardBg: 'bg-rose-600', // Premium Red
      accent: 'bg-white/20'
    },
    {
      id: 'phil-tech',
      icon: <Cpu className="text-white" size={26} />,
      title: 'Tech Center of Excellence',
      description: 'Pioneered AI and Drone Technology education in partnership with industry leaders like Adani Group.',
      cardBg: 'bg-blue-700', // Deep Royal Blue
      accent: 'bg-white/20'
    },
    {
      id: 'phil-character',
      icon: <UserCheck className="text-white" size={26} />,
      title: 'Character Building',
      description: 'Believing that youth worth is defined by integrity and character, not just physical strength.',
      cardBg: 'bg-amber-500', // Luxury Yellow / Gold
      accent: 'bg-black/10' // Darker accent for contrast against yellow
    },
    {
      id: 'phil-mentorship',
      icon: <Award className="text-white" size={26} />,
      title: 'Mentorship',
      description: 'Dedicated to discovering and publishing young talent, motivating new voices in literature and art.',
      cardBg: 'bg-purple-600', // Royal Purple
      accent: 'bg-white/20'
    },
    {
      id: 'phil-environment',
      icon: <Bike className="text-white" size={26} />,
      title: 'Environmentalism',
      description: 'Leading "Beat Plastic Pollution" bicycle rallies and massive tree plantation drives across Nagaland.',
      cardBg: 'bg-teal-600', // Vivid Teal
      accent: 'bg-white/20'
    },
    {
      id: 'phil-service',
      icon: <Recycle className="text-white" size={26} />,
      title: 'Community Service',
      description: 'Initiating gratitude drives for local heroes like traffic police and essential service workers.',
      cardBg: 'bg-indigo-600', // Deep Indigo
      accent: 'bg-white/20'
    },
  ];

  return (
    <section ref={sectionRef} className="py-16 md:py-24 px-4 md:px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div 
          className={`text-center mb-10 md:mb-20 transition-all duration-1000 cubic-bezier(0.22, 1, 0.36, 1) ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <h2 className="text-[10px] md:text-[11px] font-black text-indigo-500 uppercase tracking-[0.5em] mb-4">Core Philosophy</h2>
          <h3 className="text-3xl md:text-6xl font-black text-white max-w-3xl mx-auto leading-[1.1] tracking-tight">
            Education that touches the <span className="text-indigo-500">heart</span> and <span className="text-indigo-500">mind</span>
          </h3>
        </div>

        {/* Grid updated with 3D perspective class */}
        <div className="grid grid-cols-2 gap-3 md:gap-8 max-w-5xl mx-auto features-grid">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              onClick={() => onFeatureClick?.(feature.id)}
              className={`relative p-[1px] rounded-[18px] md:rounded-[32px] overflow-hidden group cursor-pointer shadow-xl md:shadow-2xl feature-card-container transition-all duration-1000 cubic-bezier(0.34, 1.56, 0.64, 1) ${
                isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-24 scale-90 rotate-x-12'
              } ${isVisible ? 'animate-float-subtle' : ''}`}
              style={{ 
                transitionDelay: `${idx * 120}ms`,
                animationDelay: `${idx * 0.4}s`,
                animationDuration: '8s'
              }}
            >
              {/* Premium Animated Border - Visible even in non-hover state */}
              <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0%,rgba(255,255,255,0.25)_30%,transparent_60%,rgba(255,255,255,0.1)_80%,transparent_100%)] animate-rotate-slow opacity-30 group-hover:opacity-100 group-hover:animate-rotate-fast transition-all duration-700" />
              
              {/* Main Card Content - 3D Transform enabled */}
              <div className={`relative h-full p-4 md:p-10 rounded-[17px] md:rounded-[31px] ${feature.cardBg} transition-all duration-500 overflow-hidden border border-white/10 group-hover:border-white/30 feature-card feature-card-${idx}`}>
                
                {/* Modern Noise Texture */}
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-150 contrast-150 mix-blend-overlay" />
                
                {/* Premium Inner Depth Shadow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-black/20 opacity-60" />
                
                {/* Dynamic Shine Layer */}
                <div className="absolute -right-20 -bottom-20 w-40 md:w-80 h-40 md:h-80 bg-white/10 blur-[50px] md:blur-[90px] group-hover:scale-125 transition-transform duration-1000" />

                <div className="relative z-10 flex flex-col items-start h-full">
                  {/* Icon Container - Smaller for 2-column mobile */}
                  <div className={`w-8 h-8 md:w-16 md:h-16 rounded-[12px] md:rounded-[22px] ${feature.accent} backdrop-blur-md flex items-center justify-center mb-3 md:mb-8 group-hover:scale-110 transition-transform shadow-lg border border-white/20 overflow-hidden`}>
                    <div className="scale-50 md:scale-100 transition-transform">
                      {feature.icon}
                    </div>
                  </div>
                  
                  <h4 className="text-sm md:text-2xl font-black text-white mb-2 md:mb-4 tracking-tighter leading-tight drop-shadow-sm min-h-[2.5em] md:min-h-0">
                    {feature.title}
                  </h4>
                  
                  <p className={`leading-relaxed text-[10px] md:text-base font-medium line-clamp-3 md:line-clamp-none ${feature.id === 'phil-character' ? 'text-black/70' : 'text-white/90'}`}>
                    {feature.description}
                  </p>
                  
                  {/* Interactive Hint */}
                  <div className="mt-auto pt-4 md:pt-8 flex items-center gap-2 md:gap-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 hidden sm:flex">
                    <span className={`text-[9px] md:text-[10px] font-black uppercase tracking-widest ${feature.id === 'phil-character' ? 'text-black' : 'text-white'}`}>Explore</span>
                    <div className={`w-4 md:w-8 h-[2px] md:h-[2.5px] rounded-full ${feature.id === 'phil-character' ? 'bg-black' : 'bg-white'}`} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};