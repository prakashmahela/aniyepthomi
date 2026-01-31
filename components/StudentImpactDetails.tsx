import React from 'react';
import { ArrowLeft, Users, ShieldCheck, Heart } from 'lucide-react';

interface StudentImpactDetailsProps {
  onBack: () => void;
}

export const StudentImpactDetails: React.FC<StudentImpactDetailsProps> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 animate-fade-in relative overflow-x-hidden">
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-pink-500 font-bold mb-16 transition-all text-[11px] uppercase tracking-[0.3em] hover:opacity-70"
        >
          <ArrowLeft size={14} />
          Back to Overview
        </button>

        <header className="mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <Users size={12} className="text-pink-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Social Audit 1994-2024</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black text-white mb-8 leading-tight tracking-tight">
            5,000+ <br />
            <span className="bg-gradient-to-r from-pink-400 to-rose-600 bg-clip-text text-transparent italic inline-block pb-4 pr-6">Student Impact</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium">
            A comprehensive analysis of the multi-generational impact of Ani Yepthomi’s educational vision, documenting how 5,000 individual journeys have collectively uplifted the socio-economic and intellectual landscape of Nagaland over three decades.
          </p>
        </header>

        <div className="space-y-32 text-slate-300 text-lg font-light leading-relaxed">
          <section className="relative">
             <div className="flex items-start gap-8">
                <div>
                   <h2 className="text-3xl font-bold text-white mb-8 tracking-tight">The Human Scale of Transformation</h2>
                   <p className="mb-8">
                     At Livingstone Foundation International, we reject the notion that students are mere data points in an annual report. For Ani Yepthomi, the number 5,000 represents a vast, intricate network of human potential that has been carefully nurtured through personalized mentorship and a deep understanding of the local context. These individuals come from extremely diverse backgrounds—from the affluent urban centers of Dimapur to the most remote hill villages where basic amenities are still a rarity. Our mission has always been to level the playing field, ensuring that geography is never destiny and that every Naga child has a seat at the table of global progress.
                   </p>
                   <p className="mb-8">
                     The impact of our educational model is longitudinal. We track our students not just until they secure a university placement, but for decades into their professional lives. This data allows us to see how an LFI education transforms entire family trajectories. Often, an LFI student is the 'pioneer'—the first in their family to pursue higher education abroad, to enter a high-tech profession, or to launch a scalable business venture. This 'First-Generation Success' creates a powerful ripple effect that inspires siblings, uplifts entire village communities, and challenges long-standing socio-economic barriers.
                   </p>
                   <p className="mb-8">
                     Our internal audits show that over 85% of our alumni secure professional roles within six months of graduation, a testament to the efficacy of our skill-based curriculum and career counseling services. However, the most rewarding metric is the 'Return Rate'—the growing number of alumni who return to Nagaland after completing their global education to launch local initiatives in technology, healthcare, and sustainable agriculture. This effectively reverses the 'Brain Drain' and contributes significantly to the state's GDP and intellectual capital. The alumni network remains one of our most potent tools for regional development.
                   </p>
                   <p>
                     Furthermore, the impact extends beyond the students themselves. Through our community outreach and student-led projects, we have touched the lives of thousands of community members. From providing basic healthcare in remote areas to leading environmental preservation campaigns, our students act as force multipliers for social good. This holistic impact is what defines the Livingstone legacy—a commitment to excellence that is inextricably linked to a commitment to the community.
                   </p>
                </div>
             </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-10 glass rounded-[40px] border border-white/5 space-y-6 hover:bg-white/[0.03] transition-colors">
              <div className="w-12 h-12 bg-pink-500/10 rounded-2xl flex items-center justify-center">
                <ShieldCheck size={24} className="text-pink-500" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-tighter">Equity & Democratized Access</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                One of Ani Yepthomi’s most significant contributions is the democratization of high-quality education in a region that has historically faced systemic exclusion. Through a robust, transparent scholarship program, we have ensured that economic status is never a barrier to excellence. To date, over 800 students from marginalized communities have received 100% scholarships, covering tuition, boarding, and all vocational materials. We believe that the next great leader for Nagaland could be sitting in a remote village school right now; our job is to find them and provide the platform they deserve.
              </p>
            </div>
            <div className="p-10 glass rounded-[40px] border border-white/5 space-y-6 hover:bg-white/[0.03] transition-colors">
              <div className="w-12 h-12 bg-rose-500/10 rounded-2xl flex items-center justify-center">
                <Heart size={24} className="text-rose-500" />
              </div>
              <h3 className="text-xl font-black text-white uppercase tracking-tighter">Cultural Resilience & Service</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                LFI graduates are recognized across the country for their 'Servant Leadership' and their profound cultural groundedness. Perhaps the most significant impact of our institution is the strengthening of the social fabric of Nagaland. A massive 90% of our alumni report active involvement in community service projects in their respective localities. By instilling a sense of responsibility alongside academic ambition, we ensure that our graduates remain anchored in their identity as Nagas while becoming global citizens of the highest caliber.
              </p>
            </div>
          </div>

          <section className="bg-white/5 p-12 rounded-[50px] border border-white/5">
             <h2 className="text-3xl font-bold text-white mb-8 tracking-tight">Long-Term Vision & Alumni Network</h2>
             <p className="text-slate-400 mb-10 leading-relaxed">
               We believe that the true measure of our impact will be seen in the next 50 years. As our alumni move into senior leadership roles in the civil service, international diplomacy, technology, and the arts, they carry with them the core values of humility, integrity, and hard work instilled in them during their formative years at LFI. We have already seen the first generation of 'LFI Grandchildren'—the children of our early alumni—joining the institution, creating a multi-generational legacy of excellence that is unique in the region. Our Global Alumni Portal now connects thousands of professionals across five continents, fostering a spirit of collaboration and mutual support that spans across tribal and national borders.
             </p>
             <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row gap-8 items-center justify-between">
                <div>
                   <p className="text-white font-bold">Ani Yepthomi | Director</p>
                   <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Institutional Impact Evaluation Office</p>
                </div>
                <div className="text-right">
                   <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Impact Status 2024</p>
                   <p className="text-xs font-bold text-pink-500 italic">"The legacy of a teacher is written in the lives of the students."</p>
                </div>
             </div>
          </section>
        </div>
      </div>
    </div>
  );
};