
import React from 'react';
import { ArrowLeft } from 'lucide-react';

export const ExcellenceDetails: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 relative overflow-x-hidden min-h-screen">
      {/* Premium Ambient Background Aura */}
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-emerald-500/10 blur-[150px] rounded-full -z-10 animate-aura" />
      <div className="absolute bottom-0 left-[-200px] w-[800px] h-[800px] bg-emerald-400/5 blur-[120px] rounded-full -z-10 animate-aura" style={{ animationDelay: '-4s' }} />
      
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-emerald-500 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10 animate-reveal">
          <ArrowLeft size={14} /> Back
        </button>

        <header className="mb-20 animate-reveal" style={{ animationDelay: '0.2s' }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Journey Chapter 03</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.05] tracking-tighter">
            Global <br />
            <span className="text-emerald-500 italic">Excellence</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium border-l-2 border-emerald-500/30 pl-6">
            Strategic industrial partnerships and cutting-edge vocational training that ensure LFI students are prepared for the global stage.
          </p>
        </header>

        <div className="space-y-16 text-slate-300 text-lg leading-relaxed font-light">
          <section className="animate-reveal" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
              <span className="text-emerald-500/50">#03</span> The Industrial Advantage
            </h2>
            <p className="mb-8">
              Our "Global Excellence" pillar is anchored by our groundbreaking partnership with the Adani Group and other global industrial leaders. This collaboration has allowed us to establish a Tech Center of Excellence that is unique in the Northeast region. By providing students with access to industrial-grade tools and real-world projects, we are bridging the gap between theoretical education and global industrial standards.
            </p>
            <p className="mb-8">
              The goal is to ensure that every LFI graduate is "Future-Proof." Our vocational curriculum in AI, Robotics, and Drone technology is designed to provide students with the high-stakes skills required for the Fourth Industrial Revolution. We are not just teaching technology; we are teaching the creative application of tech to solve the specific infrastructure and environmental challenges of our region.
            </p>
            <p>
              In our labs, students don't just study robotics; they build autonomous systems designed to navigate the rugged Naga terrain. They don't just learn about AI; they train models to optimize local agricultural yields. This pragmatic focus on regional application ensures that their technical brilliance has a real, measurable impact on their home state. Excellence, at LFI, is always synonymous with utility and social responsibility.
            </p>
          </section>

          <section className="bg-white/5 p-12 rounded-[48px] border border-white/5 relative overflow-hidden animate-reveal shadow-2xl" style={{ animationDelay: '0.6s' }}>
            <div className="absolute top-[-50%] right-[-50%] w-[200%] h-[200%] bg-emerald-500/5 blur-[100px] animate-liquid pointer-events-none" />
            
            <h2 className="text-3xl font-bold text-white mb-8 relative z-10">Connecting the Hills to the Valley</h2>
            <p className="mb-8 relative z-10">
              Global Excellence means removing the geographic barriers of isolation. Through our connectivity programs, LFI students interact with experts from Silicon Valley, academic hubs in Europe, and industrial centers in Southeast Asia. These interactions dismantle the psychological barriers of "remoteness," teaching our students that their potential is limited only by their ambition, not their location.
            </p>
            <p className="mb-8 relative z-10">
              We also focus on industrial certifications that carry weight worldwide. By aligning our skill modules with global standards, we ensure that an LFI certification is a passport to professional success in any market. This strategic focus on employability and technical mastery is what makes LFI a premier choice for parents and students who are serious about their future. We are building a global talent hub right here in Nagaland.
            </p>
            <p className="relative z-10 italic text-emerald-400 font-medium">
              "We are building a bridge between tradition and the frontier."
            </p>
          </section>

          <section className="animate-reveal" style={{ animationDelay: '0.8s' }}>
            <h2 className="text-3xl font-bold text-white mb-8">A Borderless Vision of Success</h2>
            <p className="mb-8">
              The ultimate mission of this chapter is to produce students who are true global citizens. By providing them with world-class exposure early in their development, we foster a sophistication and a confidence that allows them to lead in any international setting. They represent Nagaland with pride and professional excellence, proving that our state is a reservoir of untapped potential that is ready to shape the world. This is the Livingstone promise: an education without borders.
            </p>
            <p className="mb-8">
              We have already seen our graduates secure positions in global tech giants, lead research in international universities, and launch innovative social enterprises. Their success is a testament to the efficacy of our model. By providing them with a high-stakes environment during their formative years, we remove the "fear of the unknown" that often hinders talented youth from remote regions. An LFI graduate walks into any boardroom with the same confidence as a graduate from London or New York.
            </p>
            <p>
              The journey of excellence is infinite. As technology evolves and global needs shift, we continue to update our frameworks. We are currently developing modules in quantum computing foundations and sustainable urban design, ensuring that our students are always at the leading edge. The "Global Excellence" chapter is an ongoing narrative of ambition, persistence, and the refusal to be limited by circumstance. We are shaping the architects of a modern, prosperous Nagaland.
            </p>
          </section>

          <section className="animate-reveal" style={{ animationDelay: '1s' }}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 glass rounded-2xl border border-emerald-500/10 text-center">
                <span className="text-3xl font-black text-white mb-2 block">10+</span>
                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Global Partners</p>
              </div>
              <div className="p-6 glass rounded-2xl border border-emerald-500/10 text-center">
                <span className="text-3xl font-black text-white mb-2 block">25+</span>
                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Tech Modules</p>
              </div>
              <div className="p-6 glass rounded-2xl border border-emerald-500/10 text-center">
                <span className="text-3xl font-black text-white mb-2 block">100%</span>
                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Future Ready</p>
              </div>
            </div>
          </section>
        </div>
        
        <div className="mt-24 pt-12 border-t border-white/5 text-center animate-reveal" style={{ animationDelay: '1.2s' }}>
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.5em] font-black">
            End of Record — Journey Series Chapter 03
          </p>
        </div>
      </div>
    </div>
  );
};
