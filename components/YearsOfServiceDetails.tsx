import React from 'react';
import { ArrowLeft, History, Rocket } from 'lucide-react';

interface YearsOfServiceDetailsProps {
  onBack: () => void;
}

export const YearsOfServiceDetails: React.FC<YearsOfServiceDetailsProps> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 animate-fade-in relative overflow-x-hidden">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-emerald-500 font-bold mb-16 transition-all text-[11px] uppercase tracking-[0.3em] hover:opacity-70"
        >
          <ArrowLeft size={14} />
          Back to Overview
        </button>

        <header className="mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <History size={12} className="text-emerald-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Institutional Timeline Archive | 1994-Present</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-white mb-8 leading-tight tracking-tight">
            30+ <br />
            <span className="bg-gradient-to-r from-emerald-400 to-sky-500 bg-clip-text text-transparent italic inline-block pb-4 pr-6">Years of Service</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium">
            A detailed chronological documentation of Ani Yepthomi’s journey in educational leadership, social advocacy, and institutional building in Nagaland. This timeline reflects the evolution of a vision from a single rented classroom to a multi-campus educational ecosystem.
          </p>
        </header>

        <div className="space-y-40">
           <section className="relative pl-12 border-l border-white/10">
              <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-emerald-500" />
              <h2 className="text-sm font-black text-emerald-500 uppercase tracking-[0.3em] mb-4">1990 — 1999</h2>
              <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">Foundations of Purpose & Extreme Resilience</h3>
              <p className="text-slate-400 text-lg leading-relaxed mb-6 font-light">
                The journey of Livingstone Foundation International began in a small, humble rented room in Dimapur with a handful of students and an immense, seemingly impossible dream. In the early 90s, Nagaland was at a critical crossroads, facing significant socio-political challenges and a desperate need for modern educational infrastructure that respected local culture while embracing global knowledge. Ani Yepthomi saw an opportunity to create something fundamentally different: an institution that treated character building as equally important as academic success.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed font-light mb-6">
                Resources were scarce, and the socio-political climate was often volatile. Ani took on every conceivable role—from designing the core curriculum and teaching primary classes to personally managing dormitories and counseling students through deep personal and social crises. This hands-on foundation is what gave LFI its unique familial atmosphere—a culture where every student is seen and valued as an individual. By the late 90s, the first permanent campus was established in Dimapur, laying the physical groundwork for decades of exponential growth. This period was marked by an unwavering commitment to the community, even in the face of immense obstacles.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed font-light mb-6">
                This era was defined by the 'Learn to Serve' motto. Ani spent her evenings visiting the homes of prospective students in remote villages, convincing parents of the transformative power of holistic education. Her perseverance during these early years established LFI as a trusted name in Naga households, synonymous with integrity, personal attention, and a refusal to compromise on quality. The success of the early batches of students served as a powerful testament to the efficacy of her vision, attracting families from across the state and beyond.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed font-light">
                By 1999, the institution had gained regional recognition for its innovative approach, particularly its focus on character development and sports. The foundational years proved that a small, dedicated team could create a world-class educational experience in a challenging environment. This decade was about building the trust and the institutional capacity that would allow for the massive expansions of the following decades.
              </p>
           </section>

           <section className="relative pl-12 border-l border-white/10">
              <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-sky-500" />
              <h2 className="text-sm font-black text-sky-500 uppercase tracking-[0.3em] mb-4">2000 — 2014</h2>
              <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">Consolidation of Excellence & The Digital Shift</h3>
              <p className="text-slate-400 text-lg leading-relaxed font-light mb-6">
                The turn of the millennium marked the transition of LFI into a regional center of excellence. Ani's focus turned to elevating institutional standards to a national level, becoming one of the first schools in Nagaland to fully integrate digital tools and computer literacy into the daily classroom experience. This period saw the introduction of a smart-classroom infrastructure and a sophisticated teacher-training program that brought in educational experts from across India to mentor the local faculty. The goal was to ensure that Naga students were not only academically competitive but also technologically fluent.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed font-light mb-6">
                It was during this period that Ani began her extensive social advocacy work on a larger scale. She realized the institution could not exist in a vacuum and launched community outreach programs for rural literacy, public health awareness, and women's rights advocacy. LFI became more than just a school; it became a civic hub where social issues were debated and addressed through student-led interventions. The institution received its first round of major national accolades during these years, cementing Ani's reputation as a visionary educationist who could successfully bridge the gap between traditional Naga values and modern global standards.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed font-light mb-6">
                A key milestone in this era was the establishment of the 'Livingstone Sports Academy,' which produced several state and national-level athletes in diverse disciplines. Ani's belief that 'a healthy body houses a healthy mind' led to a significant investment in world-class sports infrastructure, making LFI a pioneer in physical education in the Northeast. This period also saw the expansion of the campus to accommodate a growing student body and the introduction of advanced science and humanities streams, offering students a wider range of career paths.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed font-light">
                By 2014, the institution had established itself as a premier educational brand in the region. The consolidation of excellence was not just about academic results, but about creating a nurturing environment where students could discover their passions and develop a sense of purpose. The digital shift had become a fundamental part of the pedagogy, preparing students for an increasingly connected world while maintaining their cultural identity.
              </p>
           </section>

           <section className="relative pl-12 border-l border-white/10">
              <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-rose-500" />
              <h2 className="text-sm font-black text-rose-500 uppercase tracking-[0.3em] mb-4">2015 — Present</h2>
              <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">The Future Frontier & Global Strategic Partnerships</h3>
              <p className="text-slate-400 text-lg leading-relaxed font-light mb-6">
                The current era is marked by rapid expansion and the pursuit of technological sovereignty for Naga youth. The establishment of the LFI Skill Center and the groundbreaking partnership with the Adani Group for a Tech Center of Excellence represent the realization of a long-term dream: to provide Naga youth with the sophisticated tools and knowledge required for the Fourth Industrial Revolution. This decade has been about moving from digital literacy to technological creation, empowering students to build the solutions for tomorrow's challenges.
              </p>
              <div className="p-8 bg-white/5 rounded-3xl border border-white/10 flex items-start gap-6 mb-8">
                <Rocket className="text-rose-500 shrink-0" size={32} />
                <div>
                  <h4 className="text-white font-bold mb-2 uppercase tracking-widest text-[10px]">Strategic Vision 2030</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Despite the high-tech focus on AI, Robotics, Drones, and Advanced Fabrication, Ani Yepthomi is still found leading plastic pollution rallies and personally planting trees in rural communities. Her core belief that "one does not need a position to serve" remains the heartbeat of the institution. As we look toward 2030, the focus is on achieving complete institutional sustainability and launching the Livingstone Foundation University.
                  </p>
                </div>
              </div>
              <p className="text-slate-400 text-lg leading-relaxed font-light mb-6">
                In recent years, the institution has also focused on fostering a spirit of entrepreneurship among its students. The LFI Incubation Hub provides mentorship and resources for student-led startups, encouraging them to create value for their communities. This era is also defined by strong global partnerships, including student and faculty exchange programs with international universities, providing a truly global perspective to the local educational experience.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed font-light">
                Today, LFI stands as a beacon of progress in the Northeast, serving as a model for how educational institutions can act as powerful engines for systematic social change. Ani Yepthomi continues to lead with the same humility, passion, and ground-level involvement that she brought to that small rented room 30 years ago, proving that consistency matters most.
              </p>
           </section>
        </div>

        <div className="mt-40 pt-16 border-t border-white/10 text-center">
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.5em] font-black">
            Registry Index No. 049-NAGALAND-LFI | Documenting 30 Years of Service
          </p>
        </div>
      </div>
    </div>
  );
};