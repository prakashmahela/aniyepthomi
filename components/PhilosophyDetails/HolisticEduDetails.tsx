
import React from 'react';
import { ArrowLeft, BookOpen, Brain, Heart, Target, Lightbulb, Compass, Award } from 'lucide-react';

export const HolisticEduDetails: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 animate-fade-in relative overflow-x-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-500/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-rose-500 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10">
          <ArrowLeft size={14} /> Back to Philosophy
        </button>

        <header className="mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <BookOpen size={12} className="text-rose-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Foundational Doctrine</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            Holistic <br />
            <span className="text-rose-500 italic">Education</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium">
            At Livingstone Foundation International, education is not a process of filling a bucket, but of lighting a fire. We move beyond the narrow corridors of traditional rote learning to touch every facet of a student's being.
          </p>
        </header>

        <div className="space-y-16">
          <section className="bg-slate-900/50 border border-white/5 p-10 rounded-[40px] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-[0.03]">
              <Brain size={120} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="w-8 h-[2px] bg-rose-500" />
              The Head, Heart, and Hands
            </h2>
            <div className="space-y-6 text-slate-300 text-lg leading-relaxed font-light">
              <p>
                Our pedagogy is anchored in the "Total Student" model. We believe that for a child to navigate the 21st century, intellectual brilliance must be tempered with emotional depth and practical agility. This is why we have integrated over 150 skill-based activities into our daily curriculum.
              </p>
              <p>
                The <strong>Head</strong> represents our commitment to academic rigor, critical thinking, and cognitive mastery. The <strong>Heart</strong> focuses on building empathy, resilience, and a solid moral compass. The <strong>Hands</strong> represent the vocational excellence—the ability to take a concept from the mind and manifest it in the physical world.
              </p>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-indigo-900/20 border border-indigo-500/20 p-8 rounded-[32px] group hover:bg-indigo-900/30 transition-all">
              <Brain className="text-indigo-400 mb-6 group-hover:scale-110 transition-transform" size={40} />
              <h3 className="text-xl font-bold text-white mb-3">Cognitive Mastery</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Developing advanced critical thinking through inquiry-based learning. We encourage students to ask 'Why?' and 'How?' rather than simply accepting 'What?'. This fosters a deep-seated intellectual curiosity that lasts a lifetime.
              </p>
            </div>
            <div className="bg-emerald-900/20 border border-emerald-500/20 p-8 rounded-[32px] group hover:bg-emerald-900/30 transition-all">
              <Heart className="text-emerald-400 mb-6 group-hover:scale-110 transition-transform" size={40} />
              <h3 className="text-xl font-bold text-white mb-3">Emotional Wealth</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Character building is the bedrock of our institution. We foster empathy, social intelligence, and resilience, ensuring that our graduates have the emotional strength to lead through any crisis with grace and humility.
              </p>
            </div>
            <div className="bg-amber-900/20 border border-amber-500/20 p-8 rounded-[32px] group hover:bg-amber-900/30 transition-all">
              <Target className="text-amber-400 mb-6 group-hover:scale-110 transition-transform" size={40} />
              <h3 className="text-xl font-bold text-white mb-3">Strategic Purpose</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                We help students discover their individual 'Why'. By aligning their natural aptitudes with global needs, we ensure that their professional journey is not just successful, but deeply meaningful.
              </p>
            </div>
            <div className="bg-rose-900/20 border border-rose-500/20 p-8 rounded-[32px] group hover:bg-rose-900/30 transition-all">
              <Award className="text-rose-400 mb-6 group-hover:scale-110 transition-transform" size={40} />
              <h3 className="text-xl font-bold text-white mb-3">Ethical Leadership</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Integrity is non-negotiable. We teach our students that leadership is a responsibility, not a rank. Our graduates are trained to be servants of the people, leading by example and upholding the highest moral standards.
              </p>
            </div>
          </div>

          <section className="p-12 border border-white/5 rounded-[40px] bg-white/[0.02]">
            <h2 className="text-3xl font-bold text-white mb-8">A Future-Proof Framework</h2>
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed font-light">
              <p>
                Ani Yepthomi's vision of Holistic Education is a living, breathing framework that evolves with the times. Whether it's integrating Artificial Intelligence or practicing traditional Naga craftsmanship, the goal remains the same: to produce individuals who are complete.
              </p>
              <p>
                By the time a student leaves LFI, they are not just ready for university; they are ready for life. They carry with them a toolkit of skills, a reservoir of emotional strength, and a clarity of purpose that sets them apart as the next generation of transformational leaders in Nagaland and the world.
              </p>
            </div>
          </section>
        </div>
        
        <div className="mt-24 pt-12 border-t border-white/5 text-center">
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.5em] font-black">
            End of Doctrine — Holistic Education Series 
          </p>
        </div>
      </div>
    </div>
  );
};
