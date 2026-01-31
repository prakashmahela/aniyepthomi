
import React from 'react';
import { ArrowLeft, Award, PenTool, Mic2, Users, Search, Target, Sparkles, Book } from 'lucide-react';

export const MentorshipDetails: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 animate-fade-in relative overflow-x-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-500/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-purple-500 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10">
          <ArrowLeft size={14} /> Back to Philosophy
        </button>

        <header className="mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <Award size={12} className="text-purple-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Discovery & Advocacy</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            Mentorship & <br />
            <span className="text-purple-500 italic">Discovery</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium">
            Every child is a masterpiece waiting to be discovered. Our mission is to act as the catalyst that identifies hidden talents and polishes them for the world to see.
          </p>
        </header>

        <div className="space-y-16">
          <section className="bg-purple-950/20 border border-purple-500/20 p-10 rounded-[40px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-[0.03] group-hover:scale-110 transition-transform">
              <Search size={120} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="w-8 h-[2px] bg-purple-500" />
              The Art of Discovery
            </h2>
            <div className="space-y-6 text-slate-300 text-lg leading-relaxed font-light">
              <p>
                Traditional education often ignores the outlier—the child who thinks in metaphors, the one who codes for fun, or the one with a voice that can command a room. Ani Yepthomi believes that these 'outlier talents' are Nagaland's most precious resources.
              </p>
              <p>
                Through our <strong>Discovery Labs</strong>, we observe students in diverse environments—from debating halls to art studios. We don't just look for high marks; we look for the spark of passion, the persistence of a creator, and the unique perspective of a future leader.
              </p>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-purple-900/30 p-8 rounded-3xl border border-purple-500/20 text-center flex flex-col items-center group hover:bg-purple-900/50 transition-all">
              <PenTool className="text-purple-400 mb-4 group-hover:-translate-y-1 transition-transform" size={32} />
              <h4 className="text-white font-bold text-lg mb-2">Literary Arts</h4>
              <p className="text-slate-500 text-xs leading-relaxed">Publishing young Naga authors and fostering a culture of rigorous intellectual inquiry.</p>
            </div>
            <div className="bg-purple-900/30 p-8 rounded-3xl border border-purple-500/20 text-center flex flex-col items-center group hover:bg-purple-900/50 transition-all">
              <Mic2 className="text-purple-400 mb-4 group-hover:scale-110 transition-transform" size={32} />
              <h4 className="text-white font-bold text-lg mb-2">Public Voice</h4>
              <p className="text-slate-500 text-xs leading-relaxed">Coaching future orators and diplomats through mock parliaments and global debate forums.</p>
            </div>
            <div className="bg-purple-900/30 p-8 rounded-3xl border border-purple-500/20 text-center flex flex-col items-center group hover:bg-purple-900/50 transition-all">
              <Sparkles className="text-purple-400 mb-4 group-hover:animate-pulse" size={32} />
              <h4 className="text-white font-bold text-lg mb-2">Creative Talent</h4>
              <p className="text-slate-500 text-xs leading-relaxed">Nurturing musicians, artists, and designers through specialized masterclasses and exhibitions.</p>
            </div>
          </div>

          <section className="p-12 border border-white/5 rounded-[40px] bg-white/[0.02]">
            <h2 className="text-3xl font-bold text-white mb-8">Bridging the Talent Gap</h2>
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed font-light">
              <p>
                Mentorship is a long-term contract of trust. We don't just give advice; we provide the platforms. Whether it's facilitating admissions to global universities or helping a student publish their first book, our advocacy is relentless.
              </p>
              <p>
                Ani Yepthomi's Mentorship philosophy ensures that every LFI student feels seen. By providing high-level exposure and strategic coaching, we move our youth from the fear of the unknown to the confidence of the global stage. 
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-4 pt-10 border-t border-white/5">
              <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full">
                <Users size={14} className="text-purple-500" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Peer Networks</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full">
                <Target size={14} className="text-purple-500" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Goal Alignment</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full">
                <Book size={14} className="text-purple-500" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Lifelong Support</span>
              </div>
            </div>
          </section>
        </div>
        
        <div className="mt-24 pt-12 border-t border-white/5 text-center">
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.5em] font-black">
            End of Doctrine — Discovery Archive 
          </p>
        </div>
      </div>
    </div>
  );
};
