
import React from 'react';
import { ArrowLeft, Cpu, Zap, Radio, Rocket, Shield, Globe, Terminal } from 'lucide-react';

export const TechExcellenceDetails: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 animate-fade-in relative overflow-x-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-blue-500 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10">
          <ArrowLeft size={14} /> Back to Philosophy
        </button>

        <header className="mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <Cpu size={12} className="text-blue-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Future-Ready Mandate</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            Tech Center of <br />
            <span className="text-blue-500 italic">Excellence</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium">
            Bridging the gap between rural Nagaland and the global Silicon Valley. We aren't just teaching students to use tools; we are empowering them to build the future.
          </p>
        </header>

        <div className="space-y-16">
          <section className="bg-slate-900/50 border border-white/5 p-10 rounded-[40px] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-[0.03]">
              <Terminal size={120} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="w-8 h-[2px] bg-blue-500" />
              Strategic Global Partnerships
            </h2>
            <div className="space-y-6 text-slate-300 text-lg leading-relaxed font-light">
              <p>
                Our partnership with the <strong>Adani Group</strong> has pioneered a first-of-its-kind Tech Center in the Northeast. This isn't a computer lab; it's an innovation hub where high-stakes technology meets local problem-solving.
              </p>
              <p>
                By providing students with access to industrial-grade 3D printers, drone assembly kits, and AI development environments, we are democratizing excellence. We believe that the next breakthrough in UAV tech or machine learning could come from the hills of Nagaland if the right resources are available.
              </p>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-blue-950 p-8 rounded-3xl border border-blue-500/30 flex flex-col group hover:bg-blue-900/50 transition-all">
              <Zap className="text-blue-400 mb-4 group-hover:animate-pulse" size={32} />
              <h3 className="text-xl font-bold text-white mb-2">AI Mastery</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                From neural network foundations to ethical AI governance. Students learn to build algorithms that respect cultural nuances.
              </p>
            </div>
            <div className="bg-blue-950 p-8 rounded-3xl border border-blue-500/30 flex flex-col group hover:bg-blue-900/50 transition-all">
              <Rocket className="text-blue-400 mb-4 group-hover:-translate-y-1 transition-transform" size={32} />
              <h3 className="text-xl font-bold text-white mb-2">Drone Ops</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Designing, assembling, and piloting UAVs for agricultural mapping, disaster response, and logistics in mountainous terrain.
              </p>
            </div>
            <div className="bg-blue-950 p-8 rounded-3xl border border-blue-500/30 flex flex-col group hover:bg-blue-900/50 transition-all">
              <Radio className="text-blue-400 mb-4 group-hover:scale-110 transition-transform" size={32} />
              <h3 className="text-xl font-bold text-white mb-2">Robotics</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Industrial automation and precision engineering. Building robots that can handle the complexities of modern manufacturing.
              </p>
            </div>
          </div>

          <section className="p-12 glass rounded-[40px] border border-white/5 relative bg-gradient-to-br from-blue-900/10 to-transparent">
            <h2 className="text-3xl font-bold text-white mb-8">Turning Consumers into Creators</h2>
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed font-light">
              <p>
                The philosophy of the Tech Center is rooted in <strong>Technological Sovereignty</strong>. We want our students to understand that they aren't just users of a global machine; they are its architects. 
              </p>
              <p>
                By mastering these frontier technologies, our students are prepared to return to their communities and solve systemic issues in agriculture, healthcare, and infrastructure. This is how we move Nagaland from the periphery of the tech world to its very center.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-6 pt-10 border-t border-white/5">
              <div className="flex items-center gap-2">
                <Shield className="text-blue-500" size={18} />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Ethics in Tech</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="text-blue-500" size={18} />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Global Standards</span>
              </div>
            </div>
          </section>
        </div>
        
        <div className="mt-24 pt-12 border-t border-white/5 text-center">
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.5em] font-black">
            End of Doctrine — Tech Center Archive 
          </p>
        </div>
      </div>
    </div>
  );
};
