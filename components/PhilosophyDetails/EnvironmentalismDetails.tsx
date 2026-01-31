
import React from 'react';
import { ArrowLeft, Bike, Leaf, Droplets, Recycle, Map, Globe, Shield } from 'lucide-react';

export const EnvironmentalismDetails: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 animate-fade-in relative overflow-x-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-teal-500 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10">
          <ArrowLeft size={14} /> Back to Philosophy
        </button>

        <header className="mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <Leaf size={12} className="text-teal-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Ecological Mandate</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            Environmental <br />
            <span className="text-teal-500 italic">Stewardship</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium">
            Nagaland's biodiversity is its heritage. We teach our students that we are not the owners of this land, but its temporary caretakers for the generations to come.
          </p>
        </header>

        <div className="space-y-16">
          <section className="bg-teal-900/10 border border-teal-500/20 p-10 rounded-[40px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-[0.03] group-hover:scale-110 transition-transform">
              <Globe size={120} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="w-8 h-[2px] bg-teal-500" />
              Action Over Words
            </h2>
            <div className="space-y-6 text-slate-300 text-lg leading-relaxed font-light">
              <p>
                Environmentalism at LFI is not a textbook theory; it is a boots-on-the-ground reality. From our <strong>"Beat Plastic Pollution"</strong> bicycle rallies that mobilize hundreds of youth across Dimapur to our massive tree plantation drives, we lead through visible action.
              </p>
              <p>
                Ani Yepthomi believes that every sapling planted is a promise made. This is why we implemented the <strong>"Survival Mandate"</strong>—every student 'adopts' their tree for three years, ensuring that our drives result in thriving micro-forests, not just photo opportunities.
              </p>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 glass rounded-[32px] border border-teal-500/20 group hover:bg-teal-950/40 transition-all">
              <Bike className="text-teal-500 mb-6 group-hover:rotate-12 transition-transform" size={40} />
              <h3 className="text-xl font-bold text-white mb-3">Green Rallies</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Mobilizing the youth through bicycle rallies to address the microplastic crisis in Nagaland's water bodies. We distributed over 2,000 student-made cotton bags to replace single-use plastics.
              </p>
            </div>
            <div className="p-8 glass rounded-[32px] border border-teal-500/20 group hover:bg-teal-950/40 transition-all">
              <Leaf className="text-teal-500 mb-6 group-hover:scale-110 transition-transform" size={40} />
              <h3 className="text-xl font-bold text-white mb-3">Massive Plantation</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Over 10,000 indigenous saplings have been planted across degraded forest lands. Our data shows a 95% survival rate through our personalized adoption and tracking system.
              </p>
            </div>
            <div className="p-8 glass rounded-[32px] border border-teal-500/20 group hover:bg-teal-950/40 transition-all">
              <Recycle className="text-teal-500 mb-6 group-hover:animate-spin-slow" size={40} />
              <h3 className="text-xl font-bold text-white mb-3">Waste Architecture</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Integrating waste management into the school experience. Students learn to upcycle waste into artisanal products, creating a self-sustaining local circular economy.
              </p>
            </div>
            <div className="p-8 glass rounded-[32px] border border-teal-500/20 group hover:bg-teal-950/40 transition-all">
              <Droplets className="text-teal-500 mb-6 group-hover:animate-bounce" size={40} />
              <h3 className="text-xl font-bold text-white mb-3">Water Security</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Educating the community on rainwater harvesting and the preservation of local spring-sheds—vital for the survival of mountainous Naga villages.
              </p>
            </div>
          </div>

          <section className="p-12 border border-white/5 rounded-[40px] bg-white/[0.02] relative overflow-hidden">
            <h2 className="text-3xl font-bold text-white mb-8">The Future is Green</h2>
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed font-light">
              <p>
                Our Environmentalism philosophy is about restoring the balance between progress and preservation. We prove that Nagaland can modernize its infrastructure without destroying its natural beauty. 
              </p>
              <p>
                Ani Yepthomi leads by example—you will often find her with her hands in the soil, planting trees alongside the students. This ground-level involvement is what makes our stewardship so potent. We aren't just saving the planet; we are saving our home.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-8 pt-10 border-t border-white/5">
              <div className="flex items-center gap-2">
                <Map className="text-teal-500" size={18} />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Local Impact</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="text-teal-500" size={18} />
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Heritage Protection</span>
              </div>
            </div>
          </section>
        </div>
        
        <div className="mt-24 pt-12 border-t border-white/5 text-center">
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.5em] font-black">
            End of Doctrine — Environmental Stewardship Archive 
          </p>
        </div>
      </div>
    </div>
  );
};
