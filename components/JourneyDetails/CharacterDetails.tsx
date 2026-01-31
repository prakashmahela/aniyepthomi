
import React from 'react';
import { ArrowLeft } from 'lucide-react';

export const CharacterDetails: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 relative overflow-x-hidden min-h-screen">
      {/* Premium Ambient Background Aura */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-emerald-500/5 blur-[150px] rounded-full -z-10 animate-aura" />
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-emerald-400/5 blur-[120px] rounded-full -z-10 animate-aura" style={{ animationDelay: '-3s' }} />
      
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-emerald-500 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10 animate-reveal">
          <ArrowLeft size={14} /> Back
        </button>

        <header className="mb-20 animate-reveal" style={{ animationDelay: '0.2s' }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Journey Chapter 02</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.05] tracking-tighter">
            Character <br />
            <span className="text-emerald-500 italic">First</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium border-l-2 border-emerald-500/30 pl-6">
            Prioritizing the moral and ethical development of the student as the primary measure of educational success.
          </p>
        </header>

        <div className="space-y-16 text-slate-300 text-lg leading-relaxed font-light">
          <section className="animate-reveal" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
              <span className="text-emerald-500/50">#02</span> The Moral Imperative
            </h2>
            <p className="mb-8">
              In the pursuit of academic excellence, the development of character is often relegated to an elective. At Livingstone Foundation International, it is the core requirement. Ani Yepthomi has long advocated that a brilliant mind without a moral compass is a danger to society. Our "Character First" pillar ensures that every student graduates with a deep-seated integrity that informs their every decision, regardless of their professional path.
            </p>
            <p className="mb-8">
              This is achieved through a structured "Servant Leadership" curriculum that challenges students to engage with their community in meaningful ways. By participating in social outreach, gratitude drives, and peer mentorship programs, students learn that true worth is found in how one treats others, especially those in less fortunate positions. This "hidden curriculum" is what produces graduates who are not just successful, but profoundly respected.
            </p>
            <p>
              We believe that integrity is not a static state but a muscle that must be exercised daily. Our students are placed in situations where they must choose between convenience and conscience. Through these repeated small victories, they build a resilient moral identity. In a world increasingly defined by shortcuts, we produce individuals who value the long, honest road. This is the cornerstone of a stable and prosperous Nagaland.
            </p>
          </section>

          <section className="bg-white/5 p-12 rounded-[48px] border border-white/5 relative overflow-hidden animate-reveal shadow-2xl" style={{ animationDelay: '0.6s' }}>
            <div className="absolute top-[-50%] right-[-50%] w-[200%] h-[200%] bg-emerald-500/5 blur-[100px] animate-liquid pointer-events-none" />
            
            <h2 className="text-3xl font-bold text-white mb-8 relative z-10">Living the Values</h2>
            <p className="mb-8 relative z-10">
              Character building at LFI is not about lecturing; it is about modeling. Our faculty are chosen as much for their personal integrity as their academic prowess. By observing leaders who operate with transparency, humility, and consistency, students internalize these values naturally. We foster an environment where "the truest reward is the legacy left behind," teaching our youth to build lives that stand for something greater than individual gain.
            </p>
            <p className="mb-8 relative z-10">
              This focus on character also results in a uniquely cohesive campus culture. Bullying and exclusionary practices are replaced by empathy and mutual support. Students are encouraged to celebrate the successes of their peers, fostering a sense of shared excellence that prepares them for the collaborative demands of the modern world. We are building a community of guardians for the future of Nagaland.
            </p>
            <p className="relative z-10 italic text-emerald-400 font-medium">
              "To lead others, one must first master the art of leading oneself."
            </p>
          </section>

          <section className="animate-reveal" style={{ animationDelay: '0.8s' }}>
            <h2 className="text-3xl font-bold text-white mb-8">The Long-Term Impact</h2>
            <p className="mb-8">
              The ultimate validation of our "Character First" pillar is seen in the lives of our alumni. Whether they are serving in the highest offices of the civil service, running successful social enterprises, or leading innovative tech firms, LFI graduates are known for their unwavering ethical standards. They are the leaders who cannot be bought and the advocates who will not be silenced. This is the true legacy of Ani Yepthomi—a generation of Naga leaders who lead with their hearts and their minds in perfect alignment.
            </p>
            <p className="mb-8">
              We track the 'ethical footprint' of our graduates through our alumni association. The data shows a remarkable trend: LFI alumni are significantly more likely to engage in community service and local governance than their peers from other institutions. This proves that character is a transferable skill—once internalized, it applies to every domain of life. We are not just building successful professionals; we are building a more compassionate society.
            </p>
            <p>
              Looking forward, the "Character First" mandate remains our primary defense against the complexities of a globalized world. As our youth face new ethical dilemmas in the digital age, their internal moral compass will be their most valuable asset. We continue to refine our mentorship programs to address these modern challenges, ensuring that the Livingstone spirit remains as relevant tomorrow as it was thirty years ago.
            </p>
          </section>

          <section className="animate-reveal" style={{ animationDelay: '1s' }}>
            <div className="p-8 border border-emerald-500/20 rounded-[32px] bg-emerald-500/5 flex flex-col md:flex-row gap-8 items-center">
              <div className="text-center md:text-left">
                <h4 className="text-white font-bold text-xl mb-2">The 'Gratitude Registry'</h4>
                <p className="text-slate-400 text-sm">
                  Every student maintains a journal of daily reflections on service and integrity, forming a documented history of their moral growth during their years at LFI.
                </p>
              </div>
              <div className="w-full md:w-px h-px md:h-20 bg-emerald-500/20" />
              <div className="text-center md:text-left">
                <h4 className="text-white font-bold text-xl mb-2">Pillar Certification</h4>
                <p className="text-slate-400 text-sm">
                  Graduation from LFI includes a 'Character Commendation' based on peer and mentor evaluations of a student's commitment to our core moral pillars.
                </p>
              </div>
            </div>
          </section>
        </div>
        
        <div className="mt-24 pt-12 border-t border-white/5 text-center animate-reveal" style={{ animationDelay: '1.2s' }}>
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.5em] font-black">
            End of Record — Journey Series Chapter 02
          </p>
        </div>
      </div>
    </div>
  );
};
