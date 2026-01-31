
import React from 'react';
import { ArrowLeft, Rocket, Flag, History, Target, Shield, Heart, Star, Sparkles, Globe, Zap } from 'lucide-react';

interface MissionDetailsProps {
  onBack: () => void;
}

export const MissionDetails: React.FC<MissionDetailsProps> = ({ onBack }) => {
  const completedMissions = [
    {
      year: "1994",
      title: "The Genesis Mission: Character Before Curriculum",
      description: "In an era dominated by rote-learning and standardized testing, the Genesis Mission was a radical pivot towards holistic human development. Founded in a single rented room, this mission established the cornerstone of Livingstone Foundation International: the belief that a student's moral compass is the most critical asset for their future. We moved beyond textbooks to create a sanctuary where intellectual curiosity and integrity were nurtured simultaneously. This foundational era proved that character-driven education could produce leaders who weren't just academically brilliant, but socially responsible.",
      impact: "Laid the pedagogical groundwork for over 5,000 future graduates and established a regional blueprint for character-based schooling."
    },
    {
      year: "2010",
      title: "Digital Sovereignty: The Silicon Hills Initiative",
      description: "Recognizing the dawn of the Fourth Industrial Revolution, the Silicon Hills Initiative aimed to prevent the digital exclusion of Naga youth. We launched the region's first high-capacity Computer-Aided Learning (CAL) laboratories. This wasn't just about hardware; it was about fostering digital sovereignty. We introduced coding, data literacy, and information architecture into the primary curriculum long before it was a national standard. This mission bridged the gap between remote rural clusters and the global IT boom, ensuring our students could compete on the world stage from their own hills.",
      impact: "Successfully trained 2,500+ students in advanced digital literacy, resulting in the highest regional placement rate in tech-sector careers."
    },
    {
      year: "2018",
      title: "The Green Nagaland Mandate: Ecological Resilience",
      description: "Environmental stewardship shifted from a classroom theory to a massive civic movement. The Green Nagaland Mandate mobilized thousands of students to address the systemic plastic crisis in urban Dimapur and surrounding districts. Through high-visibility bicycle rallies and 'Beat Plastic' campaigns, our students lobbied local municipal councils for policy shifts. We didn't just protest; we provided solutions by establishing the LFI Artisanal Center to produce biodegradable cloth bags as a direct replacement for single-use plastics. This mission proved that the youth could be the primary drivers of legislative and behavioral change in environmental policy.",
      impact: "Documented 30% reduction in plastic waste in target zones and planted 10,000+ indigenous saplings with a 95% survival rate."
    },
    {
      year: "2021",
      title: "Project Resilience: Hybrid Learning & Mental Equity",
      description: "In the face of the unprecedented global pandemic, Project Resilience was launched to ensure that no child was left behind. We rapidly deployed a sophisticated hybrid learning infrastructure that combined synchronous digital classrooms with localized learning kits for students in areas with zero connectivity. Beyond academics, this mission prioritized the psychological well-being of the youth, launching the 'Counselors in the Cloud' program. We transformed our campus into a relief hub, demonstrating that an educational institution is, at its heart, a pillar of community support during crises.",
      impact: "Achieved zero learning loss across the student body and provided mental health support to over 1,500 families during the lockdown."
    }
  ];

  const futureMissions = [
    {
      target: "2025",
      title: "Frontier Technology: The Naga Tech Renaissance",
      description: "The next phase of our mission involves the full integration of AI, Drone Technology, and Advanced Robotics into our Skill Center. In strategic partnership with global industrial leaders like the Adani Group, we are establishing a 'Laboratory of the Future'. This mission aims to empower Naga youth to become creators of technology, not just consumers. From precision agriculture drones to AI-driven local language translation tools, our students will lead the charge in solving regional challenges through frontier science.",
      focus: "Artificial Intelligence, Robotics, and UAV Engineering."
    },
    {
      target: "2027",
      title: "Artisanal Industrialization: Empowering Women",
      description: "This mission focuses on the economic sovereignty of rural Naga women. By blending traditional backstrap weaving techniques with modern supply chain logistics and digital marketing, we are establishing a permanent 'Artisan Global Export Hub'. We will provide the technology, training, and infrastructure for 500+ women to scale their traditional crafts for the international high-fashion market. This is a mission of cultural preservation through economic empowerment, ensuring heritage is a viable future, not a fading past.",
      focus: "Global Commerce, Digital Logistics, and Heritage Preservation."
    },
    {
      target: "2030",
      title: "The Livingstone University Vision",
      description: "The culmination of three decades of service will be the transition of our institution into a world-class research university. The mission of Livingstone Foundation University will be to act as a central hub for Southeast Asian research and indigenous knowledge. We envision an institution where traditional wisdom meets modern scientific inquiry—a place where the next generation of global policy-makers, scientists, and philosophers will be forged. This is our final mandate: to build a permanent citadel of light and learning in the heart of Nagaland.",
      focus: "Higher Research, Global Policy, and Indigenous Sciences."
    }
  ];

  return (
    <div className="pt-24 md:pt-32 pb-24 px-6 animate-fade-in relative overflow-x-hidden selection:bg-rose-500 selection:text-white">
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-rose-500/5 blur-[180px] rounded-full -z-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        {/* Compact Back Button */}
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-rose-500 font-bold mb-12 transition-all text-[10px] uppercase tracking-[0.4em] hover:opacity-70 bg-white/5 px-4 py-2 rounded-full border border-white/10"
        >
          <ArrowLeft size={12} />
          Back to vision
        </button>

        <header className="mb-32 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 glass border border-white/10 rounded-full mb-8">
            <Target size={14} className="text-rose-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Master Strategic Roadmap</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.05] tracking-tight">
            Institutional <br />
            <span className="bg-gradient-to-r from-rose-500 via-orange-500 to-pink-500 bg-clip-text text-transparent italic">Impact Journey</span>
          </h1>
          <p className="text-slate-400 text-lg md:text-2xl leading-relaxed max-w-3xl font-medium">
            Documenting thirty years of pedagogical revolution and the blueprint for the next century of Naga leadership.
          </p>
        </header>

        {/* COMPLETED MISSIONS SECTION */}
        <div className="mb-40">
          <div className="flex items-center gap-6 mb-16">
            <h2 className="text-sm font-black text-white uppercase tracking-[0.6em] flex items-center gap-4 whitespace-nowrap">
              <div className="p-2 bg-rose-500/10 rounded-lg"><History size={16} className="text-rose-500" /></div>
              Heritage of Impact
            </h2>
            <div className="h-[1px] w-full bg-gradient-to-r from-white/10 to-transparent" />
          </div>

          <div className="grid gap-12">
            {completedMissions.map((m, i) => (
              <div key={i} className="relative p-[1.5px] rounded-[32px] overflow-hidden group">
                {/* Premium Animated Border */}
                <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0%,rgba(244,63,94,0.3)_25%,transparent_50%,rgba(251,146,60,0.15)_75%,transparent_100%)] animate-rotate-slow opacity-100 transition-all duration-1000" />
                
                <div className="relative glass bg-[#020204]/95 p-8 md:p-12 rounded-[31px] border border-white/5 flex flex-col gap-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 pb-8">
                    <div className="text-6xl font-black text-white/5 select-none font-mono">
                      {m.year}
                    </div>
                    <div className="flex flex-col md:items-end">
                       <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-2">{m.title}</h3>
                       <div className="flex items-center gap-2 text-rose-500">
                          <Zap size={14} />
                          <span className="text-[10px] font-black uppercase tracking-widest">Successful Completion</span>
                       </div>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <p className="text-slate-300 text-lg leading-relaxed font-light">
                      {m.description}
                    </p>
                    <div className="p-6 bg-rose-500/5 rounded-2xl border border-rose-500/10 flex items-start gap-4">
                       <div className="mt-1"><Sparkles size={16} className="text-rose-500" /></div>
                       <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-rose-500 mb-1">Measured Result</p>
                          <p className="text-slate-400 text-sm italic">{m.impact}</p>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FUTURE MISSIONS SECTION */}
        <div className="mb-40">
          <div className="flex items-center gap-6 mb-16">
            <h2 className="text-sm font-black text-white uppercase tracking-[0.6em] flex items-center gap-4 whitespace-nowrap">
              <div className="p-2 bg-orange-500/10 rounded-lg"><Rocket size={16} className="text-orange-500" /></div>
              Upcoming Horizons
            </h2>
            <div className="h-[1px] w-full bg-gradient-to-r from-white/10 to-transparent" />
          </div>

          <div className="grid gap-12">
            {futureMissions.map((m, i) => (
              <div key={i} className="relative p-[1.5px] rounded-[32px] overflow-hidden group">
                {/* Premium Animated Border */}
                <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0%,rgba(251,146,60,0.3)_25%,transparent_50%,rgba(236,72,153,0.15)_75%,transparent_100%)] animate-rotate-slow opacity-100 transition-all duration-1000" />
                
                <div className="relative glass bg-[#020204]/95 p-8 md:p-12 rounded-[31px] border border-white/5 flex flex-col gap-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/5 pb-8">
                    <div className="text-6xl font-black text-orange-500/5 select-none font-mono">
                      {m.target}
                    </div>
                    <div className="flex flex-col md:items-end">
                       <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-2">{m.title}</h3>
                       <div className="flex items-center gap-2 text-orange-500">
                          <Globe size={14} />
                          <span className="text-[10px] font-black uppercase tracking-widest text-orange-500/80">Active Development</span>
                       </div>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <p className="text-slate-300 text-lg leading-relaxed font-light">
                      {m.description}
                    </p>
                    <div className="p-6 bg-orange-500/5 rounded-2xl border border-orange-500/10 flex items-start gap-4">
                       <div className="mt-1"><Star size={16} className="text-orange-500" /></div>
                       <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-orange-500 mb-1">Strategic Focus</p>
                          <p className="text-slate-400 text-sm italic">{m.focus}</p>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Philosophy Summary */}
        <section className="p-12 md:p-20 glass rounded-[60px] border border-white/5 relative overflow-hidden text-center bg-gradient-to-b from-white/[0.02] to-transparent">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rose-500/50 to-transparent opacity-50" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-8 tracking-tighter italic">"Consistency is the Hallmark of Leadership."</h2>
            <p className="text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-light">
              Every mission detailed in this roadmap is a testament to the belief that real change requires a lifetime of dedication. At LFI Nagaland, we don't just set goals; we build legacies. Our missions are designed to be self-sustaining, community-driven, and globally relevant.
            </p>
            <div className="flex items-center justify-center gap-12 mt-16 opacity-40">
              <div className="flex flex-col items-center gap-3">
                <Shield size={24} />
                <span className="text-[8px] font-black uppercase tracking-[0.4em] text-white">Integrity</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <Heart size={24} />
                <span className="text-[8px] font-black uppercase tracking-[0.4em] text-white">Empathy</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <Star size={24} />
                <span className="text-[8px] font-black uppercase tracking-[0.4em] text-white">Excellence</span>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-40 pt-16 border-t border-white/10 text-center">
          <p className="text-slate-500 text-[9px] uppercase tracking-[0.6em] font-black">
            End of Strategic Overview — Archive Ref: LFI-MISSION-2030
          </p>
        </div>
      </div>
    </div>
  );
};
