
import React from 'react';
import { ArrowLeft, Globe2 } from 'lucide-react';

export const GlobalConnectivityDetails: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 animate-fade-in relative overflow-x-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-orange-500 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10">
          <ArrowLeft size={14} /> Back
        </button>

        <header className="mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <Globe2 size={12} className="text-orange-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Institutional Pillar</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            Global <br />
            <span className="text-orange-500 italic">Connectivity</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium">
            Bridging the geographic and intellectual gap between the hills of Nagaland and the world's most prestigious academic and industrial hubs.
          </p>
        </header>

        <div className="space-y-12 text-slate-300 text-lg leading-relaxed font-light">
          <section>
            <h2 className="text-2xl font-bold text-white mb-6">Expanding the Horizon</h2>
            <p className="mb-6">
              Ani Yepthomi has always believed that a Naga student should be as comfortable in a global boardroom as they are in their ancestral village. To achieve this, she has spent decades building a massive network of international partnerships that facilitate student exchange programs, faculty collaborations, and shared research initiatives. This global perspective is woven into the very fabric of the LFI experience, ensuring that our youth are prepared for a borderless professional landscape where the ability to collaborate across cultures is the ultimate competitive advantage.
            </p>
            <p className="mb-6">
              Global Connectivity is about more than just travel; it is about the exchange of ideas and the collision of cultures. Through our 'International Dialogue' series, we bring in global experts in science, policy, and the arts to interact with our students. These interactions dismantle the psychological barriers of isolation, teaching our youth that their voices are not just valid, but necessary in global conversations about climate change, technology, and social justice. We believe that an educated mind is one that has been challenged by perspectives vastly different from its own.
            </p>
            <p className="mb-6">
              Our strategy involves a dual-track approach: bringing the world to LFI and sending LFI to the world. We host visiting scholars and volunteers from diverse nations, providing our students with a 'micro-global' environment right on campus. Simultaneously, we support our students in participating in international conferences, debating championships, and specialized training programs abroad. This constant motion creates a dynamic intellectual environment where the local and the global are in a state of productive tension and synthesis.
            </p>
          </section>

          <section className="bg-white/5 p-10 rounded-[40px] border border-white/5">
            <h2 className="text-2xl font-bold text-white mb-6">Strategic Partnerships & Advocacy</h2>
            <p className="mb-6">
              Our Connectivity pillar is anchored by high-level collaborations with institutions in Europe, Southeast Asia, and North America. These partnerships provide our students with access to global scholarships, specialized vocational training, and high-impact internships. Ani Yepthomi acts as a persistent advocate for the Naga youth on international platforms, consistently highlighting their unique resilience and creative potential to global educators and industrial leaders. She works tirelessly to ensure that LFI is recognized as a gateway to the potential of the entire Northeast region.
            </p>
            <p className="mb-6">
              Furthermore, we leverage technology to maintain a 24/7 connection with our global alumni network. This 'Digital Bridge' ensures that every current student has access to a mentor who has already successfully navigated the complexities of international higher education and global careers. This multi-generational support system is what allows LFI graduates to punch far above their weight on the global stage, representing Nagaland with unprecedented clarity and confidence. The network acts as a safety net and a launching pad for our students as they venture into unfamiliar territories.
            </p>
            <p className="mb-6">
              We also focus on industrial connectivity. By partnering with global tech giants and manufacturing leaders, we ensure our vocational curriculum is aligned with the needs of the global market. This ensures that an LFI certification carries weight not just locally, but globally. Our students graduate with a portfolio that demonstrates their ability to work within global standards, making them highly sought after by recruiters worldwide. We are turning Nagaland into a talent hub for the world.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-6">A Borderless Vision</h2>
            <p className="mb-6">
              The ultimate goal of our Global Connectivity pillar is to produce students who are true global citizens. By exposing them to diverse worldviews early in their development, we foster a deep-seated empathy and a sophisticated cultural intelligence. This ensures that when they lead, they do so with a perspective that is broad, inclusive, and profoundly informed. They become ambassadors of Naga culture, carrying our values of hospitality and resilience into the global consciousness.
            </p>
            <p className="mb-6">
              As the world becomes increasingly interconnected, the ability to navigate complexity is the hallmark of a true leader. LFI students are trained to see the threads that connect a local challenge in Nagaland to global shifts in economy and environment. This bird's-eye view, combined with their ground-level commitment, is what makes them uniquely capable of driving systemic change. We are not just educating individuals; we are building a global network of transformational leaders who will shape the future of our state and the world.
            </p>
          </section>
        </div>
        
        <div className="mt-24 pt-12 border-t border-white/5 text-center">
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.5em] font-black">
            End of Record — Strategic Impact Series
          </p>
        </div>
      </div>
    </div>
  );
};
