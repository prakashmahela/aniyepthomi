
import React from 'react';
import { ArrowLeft } from 'lucide-react';

export const FoundationDetails: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 relative overflow-x-hidden min-h-screen">
      {/* Premium Ambient Background Aura */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-500/10 blur-[150px] rounded-full -z-10 animate-aura" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-600/5 blur-[120px] rounded-full -z-10 animate-aura" style={{ animationDelay: '-5s' }} />
      
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-emerald-500 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10 shadow-lg animate-reveal">
          <ArrowLeft size={14} /> Back
        </button>

        <header className="mb-20 animate-reveal" style={{ animationDelay: '0.2s' }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Journey Chapter 01</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.05] tracking-tighter">
            Building <br />
            <span className="text-emerald-500 italic">Foundations</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium border-l-2 border-emerald-500/30 pl-6">
            The architectural and academic evolution of Livingstone Foundation International from a visionary school to a premier regional college.
          </p>
        </header>

        <div className="space-y-16 text-slate-300 text-lg leading-relaxed font-light">
          <section className="animate-reveal" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-4">
              <span className="text-emerald-500/50">#01</span> The Genesis of an Institution
            </h2>
            <p className="mb-8">
              The story of Livingstone Foundation International (LFI) is one of persistent expansion and unyielding quality. What began as a foundational primary school has transformed into a beacon of higher learning in Nagaland. This transition was not merely about increasing the number of classrooms or students; it was a strategic deepening of the academic curriculum to meet the rising aspirations of the Naga youth.
            </p>
            <p className="mb-8">
              Ani Yepthomi's vision was to create a continuous pipeline of excellence. By expanding into college-level education, LFI ensured that the values instilled during early childhood were carried through to professional preparation. This seamless academic journey allowed for a unique longitudinal impact, where students could grow from inquisitive toddlers into sophisticated scholars within the same nurturing environment.
            </p>
            <p>
              In the early 90s, the landscape of Nagaland was significantly different. Educational opportunities were centralized and often inaccessible to many. The decision to build in Dimapur was calculated—to create an accessible hub that could radiate excellence throughout the hill districts. Each brick laid in those early years was a commitment to a future where Naga students would no longer need to look outside for world-class standards.
            </p>
          </section>

          <section className="bg-white/5 p-12 rounded-[48px] border border-white/5 relative overflow-hidden animate-reveal shadow-2xl" style={{ animationDelay: '0.6s' }}>
             {/* Subtle liquid glow inside card */}
            <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-emerald-500/5 blur-[100px] animate-liquid pointer-events-none" />
            
            <h2 className="text-3xl font-bold text-white mb-8 relative z-10">Structural Excellence & Pedagogy</h2>
            <p className="mb-8 relative z-10">
              The physical infrastructure of LFI mirrors its academic ambition. Each new phase of building construction was designed with modern pedagogical needs in mind—large, airy classrooms, specialized labs for science and technology, and expansive communal spaces that encourage collaborative learning. The transition to a premier college involved the establishment of research-grade facilities that are rare in the region, setting a new benchmark for educational infrastructure in Northeast India.
            </p>
            <p className="mb-8 relative z-10">
              This structural foundation provides the canvas for our diverse academic offerings. From specialized streams in the arts and sciences to our innovative vocational clusters, the LFI campus is a microcosm of a global university. It is a space where the traditional hill-station aesthetic meets the precision of a modern research hub, providing students with an environment that is both comfortable and intellectually stimulating.
            </p>
            <p className="relative z-10 italic text-emerald-400 font-medium">
              "We don't just build classrooms; we build ecosystems where curiosity is the only currency."
            </p>
          </section>

          <section className="animate-reveal" style={{ animationDelay: '0.8s' }}>
            <h2 className="text-3xl font-bold text-white mb-8">A Legacy in Stone and Spirit</h2>
            <p className="mb-8">
              Ultimately, the foundation of LFI is built on the spirit of servant leadership. Every brick laid and every curriculum update made is a testament to the commitment of the Yepthomi family to the people of Nagaland. We are not just building a school or a college; we are building a permanent home for the intellectual and moral growth of our state. As we continue to expand, our foundation remains anchored in the values of humility, integrity, and absolute excellence.
            </p>
            <p className="mb-8">
              The evolution into a college represents the completion of a multi-generational dream. It allows us to provide a comprehensive academic ecosystem that supports research, innovation, and high-level critical thinking. This infrastructure serves as a stable platform from which our students can launch their global careers, carrying with them a piece of the Livingstone spirit.
            </p>
            <p>
              Looking back at the three decades of construction—both physical and academic—we see a pattern of consistency. We have never compromised on the quality of our materials or our teachers. This unyielding standard is what has earned us the trust of the Naga people and established us as a guardian of the future. The journey of building foundations is an ongoing one, as we continue to adapt our spaces to the evolving needs of the 21st century.
            </p>
          </section>

          <section className="animate-reveal" style={{ animationDelay: '1s' }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 glass rounded-3xl border border-emerald-500/10">
                <h4 className="text-emerald-500 font-black text-xs uppercase tracking-widest mb-4">Architectural Philosophy</h4>
                <p className="text-sm leading-relaxed text-slate-400">
                  Every building on campus is oriented to maximize natural light and airflow, reflecting our commitment to environmental harmony and student well-being.
                </p>
              </div>
              <div className="p-8 glass rounded-3xl border border-emerald-500/10">
                <h4 className="text-emerald-500 font-black text-xs uppercase tracking-widest mb-4">Academic Scaling</h4>
                <p className="text-sm leading-relaxed text-slate-400">
                  Our curriculum scales from foundational literacy in the primary wing to complex research methodologies in the college departments, ensuring zero learning gaps.
                </p>
              </div>
            </div>
          </section>
        </div>
        
        <div className="mt-24 pt-12 border-t border-white/5 text-center animate-reveal" style={{ animationDelay: '1.2s' }}>
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.5em] font-black">
            End of Record — Journey Series Chapter 01
          </p>
        </div>
      </div>
    </div>
  );
};
