
import React from 'react';
import { ArrowLeft, Zap } from 'lucide-react';

export const RapidInnovationDetails: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 animate-fade-in relative overflow-x-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-yellow-500/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-yellow-500 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10">
          <ArrowLeft size={14} /> Back
        </button>

        <header className="mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <Zap size={12} className="text-yellow-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Institutional Pillar</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            Rapid <br />
            <span className="text-yellow-500 italic">Innovation</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium">
            Agile pedagogical shifts that ensure Livingstone Foundation International remains at the absolute frontier of modern educational technology.
          </p>
        </header>

        <div className="space-y-12 text-slate-300 text-lg leading-relaxed font-light">
          <section>
            <h2 className="text-2xl font-bold text-white mb-6">Pivoting at the Speed of Change</h2>
            <p className="mb-6">
              In an age of exponential technological acceleration, an educational institution that stands still is effectively moving backward. Ani Yepthomi has instilled a culture of 'Rapid Innovation' at LFI, ensuring that we are consistently the first in the region to adopt and master transformative tools. From pioneering digital classrooms in the early 2000s to our current high-stakes integration of Artificial Intelligence and Robotics, our focus is on providing students with the skills required for the Fourth Industrial Revolution. We don't just teach technology; we teach the mindset required to thrive in a state of constant flux.
            </p>
            <p className="mb-6">
              Innovation at LFI is not about following trends; it is about strategic foresight. We deconstruct emerging technologies to understand their fundamental impact on society and the economy. This allows us to build a curriculum that is not only technically advanced but also ethically grounded. Our students are taught to be 'Creators of Tech,' not just users, empowered to build the solutions required for Nagaland's unique geographic and infrastructure challenges. We believe that the next breakthrough in regional problem-solving will be born in our labs.
            </p>
            <p className="mb-6">
              This pillar also demands a high level of agility from our faculty. We have implemented a continuous 'Teacher-as-Innovator' program where our educators are regularly upskilled in new methodologies and technologies. This ensures that the classroom experience is always vibrant and relevant. By fostering a culture of experimentation among our staff, we create an environment where new ideas can be tested and scaled rapidly. Innovation is our institutional metabolic rate, keeping us healthy and ahead of the curve.
            </p>
          </section>

          <section className="bg-white/5 p-10 rounded-[40px] border border-white/5">
            <h2 className="text-2xl font-bold text-white mb-6">The Lab of the Future</h2>
            <p className="mb-6">
              The Rapid Innovation pillar is physically manifested in our state-of-the-art Skill Center and our partnership with the Adani Group for a Tech Center of Excellence. Here, students interact with industrial-grade 3D printers, drone assembly kits, and high-performance computing clusters. We foster a 'Maker Mindset,' where failure is seen as a necessary part of the iterative design process. This hands-on immersion in frontier science produces graduates who are intensely adaptable and intellectually agile, capable of dismantling complex problems into solvable components.
            </p>
            <p className="mb-6">
              Furthermore, we use innovation to solve local problems. Our students lead projects in precision agriculture using UAVs to monitor crop health in terraced farms, community-scale renewable energy solutions for remote villages, and localized waste-to-wealth systems that turn campus refuse into marketable products. By applying global tech to local realities, we prove that Nagaland can be a hub of innovation. This approach provides students with a powerful competitive advantage, as they graduate with a portfolio of real-world projects that demonstrate their technical mastery and their commitment to social good.
            </p>
            <p className="mb-6">
              We are also exploring the frontiers of immersive learning through Virtual and Augmented Reality. By creating digital simulations of complex industrial environments or historical sites, we provide our students with experiences that would otherwise be geographically or financially impossible. This democratization of high-end exposure is a key part of our innovation strategy. We are removing the barriers of the physical world through the power of the digital one, ensuring that an LFI student's potential is never limited by their surroundings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-6">Future-Proofing the Next Generation</h2>
            <p className="mb-6">
              The ultimate goal of our Innovation pillar is to ensure that every LFI graduate is 'Future-Proof.' We are not just preparing them for the jobs of today, but for the unforeseen challenges of tomorrow. By mastering the core principles of innovation—critical thinking, rapid iteration, and technical excellence—they are equipped to navigate any disruption with confidence and creativity. They carry with them a toolkit of cognitive and technical skills that will remain relevant regardless of how the world changes.
            </p>
            <p className="mb-6">
              As we move forward, we are focusing on the ethics of innovation. We teach our students to ask not just "Can we build this?" but "Should we build this?". This moral layer ensures that their technical brilliance is always channeled toward the benefit of humanity. We are producing innovators who lead with empathy, ensuring that the technology of tomorrow is built on the values of today. This is the Livingstone promise: an education that is as deep in its values as it is high in its technology.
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
