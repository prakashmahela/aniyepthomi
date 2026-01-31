
import React from 'react';
import { ArrowLeft, Recycle, Heart, Users, HandHeart, MessageCircle, Gift, Star } from 'lucide-react';

export const CommunityServiceDetails: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 animate-fade-in relative overflow-x-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-indigo-500 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10">
          <ArrowLeft size={14} /> Back to Philosophy
        </button>

        <header className="mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <Recycle size={12} className="text-indigo-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Servant Leadership Mandate</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            Community <br />
            <span className="text-indigo-500 italic">Service</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium">
            "One does not need a position to serve." We teach our students that the highest form of leadership is service to those who are often invisible to society.
          </p>
        </header>

        <div className="space-y-16">
          <section className="bg-indigo-900/10 border border-indigo-500/20 p-10 rounded-[40px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-[0.03] group-hover:scale-110 transition-transform">
              <HandHeart size={120} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <div className="w-8 h-[2px] bg-indigo-500" />
              Gratitude in Motion
            </h2>
            <div className="space-y-6 text-slate-300 text-lg leading-relaxed font-light">
              <p>
                Our flagship initiative, the <strong>"Gratitude Drive for Essential Workers"</strong>, aims to break social barriers. Students prepare personalized appreciation kits for traffic police, sanitation workers, and low-income healthcare assistants. 
              </p>
              <p>
                This isn't just about giving snacks or supplies; it's about the <strong>Conversation</strong>. By looking these workers in the eye and saying 'Thank You', our students learn the value of every individual's contribution to the fabric of our state. This dismantles the poison of social hierarchy early in a child's development.
              </p>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 glass rounded-[32px] border border-indigo-500/20 group hover:bg-indigo-900/40 transition-all">
              <Heart className="text-indigo-400 mb-6 group-hover:scale-110 transition-transform" size={40} />
              <h3 className="text-xl font-bold text-white mb-3">Empathy Training</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                We bridge the socio-economic gap through regular visits to remote villages. Students learn the realities of rural life and work together with local youth on sustainable development projects.
              </p>
            </div>
            <div className="p-8 glass rounded-[32px] border border-indigo-500/20 group hover:bg-indigo-900/40 transition-all">
              <Users className="text-indigo-400 mb-6 group-hover:scale-110 transition-transform" size={40} />
              <h3 className="text-xl font-bold text-white mb-3">Collective Welfare</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                From flood relief to urban cleanliness drives, our students act as organized task forces for the public good. We teach them that the community's problems are their problems.
              </p>
            </div>
            <div className="p-8 glass rounded-[32px] border border-indigo-500/20 group hover:bg-indigo-900/40 transition-all">
              <Gift className="text-indigo-400 mb-6 group-hover:animate-bounce" size={40} />
              <h3 className="text-xl font-bold text-white mb-3">Resource Sharing</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                LFI students manage an 'Exchange Hub' where books, vocational tools, and clothes are repurposed for those in need, fostering a culture of generosity and shared ownership.
              </p>
            </div>
            <div className="p-8 glass rounded-[32px] border border-indigo-500/20 group hover:bg-indigo-900/40 transition-all">
              <MessageCircle className="text-indigo-400 mb-6 group-hover:animate-pulse" size={40} />
              <h3 className="text-xl font-bold text-white mb-3">Civic Dialogue</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Students lead town-hall style discussions on civic issues, involving local elders and administration to find evidence-based solutions for community challenges.
              </p>
            </div>
          </div>

          <section className="p-12 border border-white/5 rounded-[40px] bg-white/[0.02] relative overflow-hidden">
            <h2 className="text-3xl font-bold text-white mb-8">The Hallmark of Leadership</h2>
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed font-light">
              <p>
                Ani Yepthomi's Community Service philosophy is about training <strong>Servants</strong> who happen to be <strong>Leaders</strong>. We believe that if a student can sweep the street or serve a meal with dignity, they are ready to govern.
              </p>
              <p>
                By making service a mandatory facet of the LFI experience, we ensure that our graduates remain anchored in humility. They enter the world not asking 'What can I get?', but 'How can I serve?'. This is how we build a stronger, more compassionate Nagaland.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-4 pt-10 border-t border-white/5">
              <Star className="text-indigo-500" size={18} />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">A Life of Purpose & Service</span>
            </div>
          </section>
        </div>
        
        <div className="mt-24 pt-12 border-t border-white/5 text-center">
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.5em] font-black">
            End of Doctrine — Community Service Archive 
          </p>
        </div>
      </div>
    </div>
  );
};
