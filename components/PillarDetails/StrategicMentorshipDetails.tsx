
import React from 'react';
import { ArrowLeft, Rocket } from 'lucide-react';

export const StrategicMentorshipDetails: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 animate-fade-in relative overflow-x-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-500/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-pink-500 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10">
          <ArrowLeft size={14} /> Back
        </button>

        <header className="mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <Rocket size={12} className="text-pink-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Institutional Pillar</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            Strategic <br />
            <span className="text-pink-500 italic">Mentorship</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium">
            Building the next generation of Naga leaders through deep, personalized coaching that transcends traditional student-teacher dynamics.
          </p>
        </header>

        <div className="space-y-12 text-slate-300 text-lg leading-relaxed font-light">
          <section>
            <h2 className="text-2xl font-bold text-white mb-6">Mentoring the Outliers</h2>
            <p className="mb-6">
              Ani Yepthomi believes that every child is a potential masterpiece waiting to be discovered. Her philosophy of 'Strategic Mentorship' focuses on identifying the unique spark in every student—be it in literature, technology, civil service, or the arts—and providing the high-level advocacy and resources required to polish it into a global-standard talent. This is not just about academic coaching; it is about the long-term stewardship of a human soul, guiding them through the complexities of ambition, identity, and social responsibility.
            </p>
            <p className="mb-6">
              Our mentorship model is based on the 'Discovery Lab' approach. We observe students in diverse, high-pressure environments—from high-stakes debating forums to collaborative tech sprints and artistic exhibitions. By tracking their natural aptitudes and personality traits over years, we are able to provide a personalized roadmap for their professional and personal growth. This ensures that LFI graduates leave with a profound clarity of purpose and the confidence required to lead their communities with grace. We are not manufacturing students; we are revealing leaders.
            </p>
            <p className="mb-6">
              This process requires our mentors to be more than just teachers; they are life-coaches who understand the cultural and personal contexts of their students. We invest heavily in training our staff to recognize latent talent and to provide the specific type of encouragement or challenge that each individual requires. This high-touch approach creates a bond of trust that often lasts long after graduation, turning the institution into a lifelong support system for its alumni. Mentorship is the thread that binds the Livingstone family together across generations.
            </p>
          </section>

          <section className="bg-white/5 p-10 rounded-[40px] border border-white/5">
            <h2 className="text-2xl font-bold text-white mb-6">The Legacy of Success</h2>
            <p className="mb-6">
              The success of this pillar is documented in the thousands of LFI alumni who are now leading Nagaland's progress. We have mentored hundreds of students into prestigious civil service roles, dozens of entrepreneurs who have launched successful local startups, and award-winning artists who are bringing Naga culture to global stages. Our mentors act as persistent advocates, facilitating admissions to world-class universities and connecting students with global industry leaders. We believe that a mentor's job is to open doors that the student didn't even know existed.
            </p>
            <p className="mb-6">
              Furthermore, we foster a culture of 'Peer Mentorship.' Senior students are trained to act as coaches and guides for their juniors, creating a self-sustaining cycle of excellence and accountability. This reinforces the core value of servant leadership, teaching students that their success is only truly meaningful when it is used to uplift others. By the time they graduate, every LFI student has both received and provided significant mentorship, preparing them for the collaborative and empathetic demands of modern global leadership.
            </p>
            <p className="mb-6">
              Our 'Strategic Mentorship' also involves connecting students with high-impact internship opportunities through our network of industrial partners. This allows them to apply their skills in real-world settings while still under the guidance of their mentors. This bridge between education and professional life is critical in ensuring that our graduates are not just knowledgeable, but also highly employable and professionally savvy. We are building a talent pipeline that directly feeds into the most critical sectors of our state's economy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-6">Building the Future Guardians</h2>
            <p className="mb-6">
              The ultimate goal of Strategic Mentorship is to produce 'Guardians of the Future.' We are building a network of high-integrity leaders who are committed to the long-term welfare of Nagaland and the world. By providing them with a moral compass alongside their professional skills, we ensure that they remain anchored in humility and service regardless of how high they rise. This is the ultimate gift of the Livingstone mission: a legacy of leaders who lead by love and logic, transforming society from the inside out.
            </p>
            <p className="mb-6">
              As we expand our reach, we are digitizing our mentorship frameworks to ensure that even our alumni in remote areas can access the guidance they need. Our 'Livingstone Leaders Portal' connects students with mentors across the globe, facilitating a borderless exchange of knowledge and opportunity. This ensures that the LFI experience is not limited by time or geography. Once you are a part of this mission, you have a network for life. We are building a permanent citadel of light, one mentored leader at a time.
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
