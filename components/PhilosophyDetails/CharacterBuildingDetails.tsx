
import React from 'react';
import { ArrowLeft, UserCheck, Shield, Star, Heart, Anchor, Scale, Landmark } from 'lucide-react';

export const CharacterBuildingDetails: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 animate-fade-in relative overflow-x-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-amber-500 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10">
          <ArrowLeft size={14} /> Back to Philosophy
        </button>

        <header className="mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <UserCheck size={12} className="text-amber-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Moral Core Mandate</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            Character <br />
            <span className="text-amber-500 italic">First</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium">
            "A person's worth is defined by their character, not their bank balance or their degree." We believe that integrity is the only foundation upon which a successful life can be built.
          </p>
        </header>

        <div className="space-y-16">
          <section className="bg-amber-950/20 border border-amber-500/20 p-10 rounded-[40px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-[0.03] group-hover:scale-110 transition-transform">
              <Anchor size={120} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="w-8 h-[2px] bg-amber-500" />
              The True North
            </h2>
            <div className="space-y-6 text-slate-300 text-lg leading-relaxed font-light">
              <p className="italic">
                "Pain and purpose walk together. But it is character that decides the destination."
              </p>
              <p>
                Character is not a subject taught once a week; it is the atmosphere of our institution. We teach our students that leadership begins with self-governance. If you cannot lead yourself through a moment of temptation, you cannot lead a nation through a moment of crisis.
              </p>
              <p>
                We foster a culture of <strong>Humility</strong> and <strong>Consistency</strong>. We prove to our youth that strength is not found in physical dominance, but in the moral courage to do the right thing when no one is watching.
              </p>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-900 border border-white/5 p-8 rounded-[32px] hover:border-amber-500/30 transition-all">
              <Shield className="text-amber-500 mb-6" size={32} />
              <h3 className="text-xl font-bold text-white mb-3">Integrity</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                The absolute alignment of words and actions. We challenge our students to live lives of transparency, where their private character matches their public persona.
              </p>
            </div>
            <div className="bg-slate-900 border border-white/5 p-8 rounded-[32px] hover:border-amber-500/30 transition-all">
              <Star className="text-amber-500 mb-6" size={32} />
              <h3 className="text-xl font-bold text-white mb-3">Consistency</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Leadership is not a grand gesture; it is the accumulation of small, faithful actions. We teach the power of the '1% better every day' mindset.
              </p>
            </div>
            <div className="bg-slate-900 border border-white/5 p-8 rounded-[32px] hover:border-amber-500/30 transition-all">
              <Scale className="text-amber-500 mb-6" size={32} />
              <h3 className="text-xl font-bold text-white mb-3">Justice</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                A commitment to fairness and the protection of the marginalized. Our students are trained to be voices for the voiceless in their communities.
              </p>
            </div>
            <div className="bg-slate-900 border border-white/5 p-8 rounded-[32px] hover:border-amber-500/30 transition-all">
              <Landmark className="text-amber-500 mb-6" size={32} />
              <h3 className="text-xl font-bold text-white mb-3">Civic Duty</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                A deep understanding of their role in society. We teach that we are all caretakers of our state, responsible for its progress and its people.
              </p>
            </div>
          </div>

          <section className="p-12 border border-white/5 rounded-[40px] bg-white/[0.02]">
            <h2 className="text-3xl font-bold text-white mb-8">Mentoring the Soul</h2>
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed font-light">
              <p>
                In a world that prizes speed and superficial success, we are building something that lasts. Character is the anchor that prevents a life from being swept away by the trends of the moment.
              </p>
              <p>
                Ani Yepthomi's "Character Building" philosophy is about producing leaders who cannot be bought, whose opinions cannot be coerced, and whose commitment to the truth is unwavering. This is the ultimate gift we give to our students and to the future of Nagaland.
              </p>
            </div>
            <div className="mt-10 pt-10 border-t border-white/5 flex items-center gap-4">
              <Heart className="text-rose-500" size={20} />
              <p className="text-xs font-black uppercase tracking-widest text-slate-500">Building a Legacy of Trust</p>
            </div>
          </section>
        </div>
        
        <div className="mt-24 pt-12 border-t border-white/5 text-center">
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.5em] font-black">
            End of Doctrine — Character First Archive 
          </p>
        </div>
      </div>
    </div>
  );
};
