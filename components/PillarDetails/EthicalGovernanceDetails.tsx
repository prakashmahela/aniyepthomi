
import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export const EthicalGovernanceDetails: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="pt-32 pb-24 px-6 animate-fade-in relative overflow-x-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-500/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-rose-500 font-bold mb-12 hover:opacity-70 transition-all uppercase tracking-[0.3em] text-[10px] bg-white/5 px-4 py-2 rounded-full border border-white/10">
          <ArrowLeft size={14} /> Back
        </button>

        <header className="mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <ShieldCheck size={12} className="text-rose-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Institutional Pillar</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1] tracking-tight">
            Ethical <br />
            <span className="text-rose-500 italic">Governance</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium">
            Over three decades of institutional building in Nagaland, established on the uncompromising bedrock of transparency and moral integrity.
          </p>
        </header>

        <div className="space-y-12 text-slate-300 text-lg leading-relaxed font-light">
          <section>
            <h2 className="text-2xl font-bold text-white mb-6">The Architecture of Integrity</h2>
            <p className="mb-6">
              In a region often defined by complex socio-political dynamics, Ani Yepthomi has pioneered a model of institutional governance that prioritizes ethical transparency above all else. For Livingstone Foundation International, governance is not just a set of administrative rules; it is a living philosophy that dictates every interaction within the campus and with the wider community. This commitment to 'Servant Leadership' ensures that the institution remains a sanctuary of meritocracy and fair play, where the only currency that matters is character and capability.
            </p>
            <p className="mb-6">
              The pillar of Ethical Governance manifests in our robust financial transparency protocols, our merit-based recruitment of world-class faculty, and our open-door policy for student and parent feedback. By establishing high-stakes accountability mechanisms, Ani has ensured that the institution's growth is consistently aligned with its founding values. This has cultivated a deep-seated trust among the Naga people, making LFI a symbol of stability and hope. It is a system designed to be resilient against the pressures of nepotism and compromise that often plague emerging educational landscapes.
            </p>
            <p className="mb-6">
              Beyond the immediate administrative benefits, this focus on ethics serves as a silent mentor for the thousands of students who walk through our gates. By observing an organization that operates with absolute clarity and fairness, students internalize these values. They learn that success achieved through shortcut is hollow, and that true power lies in the ability to stand by one's principles when it is most difficult to do so. This is the "hidden curriculum" of LFI—the daily practice of integrity.
            </p>
          </section>

          <section className="bg-white/5 p-10 rounded-[40px] border border-white/5">
            <h2 className="text-2xl font-bold text-white mb-6">Transparency in Action</h2>
            <p className="mb-6">
              Our governance model is designed to be self-correcting. We hold regular 'Town Hall' style audits where administrative decisions are discussed with the faculty and student councils. This democratized approach to leadership ensures that every stakeholder feels a sense of shared ownership and responsibility. It also acts as a powerful educational tool, teaching students the complexities of institutional ethics and the importance of professional accountability in the real world.
            </p>
            <p className="mb-6">
              Furthermore, Ani Yepthomi's advocacy for ethical governance extends far beyond the school walls. She has been a consistent voice for systemic reform in regional education policy, lobbying for standardized quality benchmarks and ethical oversight in local academic institutions. By leading by example, LFI has influenced dozens of other organizations to adopt similar transparency frameworks, contributing to a broader cultural shift toward integrity in public life across Nagaland and the Northeast.
            </p>
            <p className="mb-6">
              This operational clarity extends to our student evaluation systems as well. We have implemented rigorous, multi-faceted assessment models that go beyond simple exam scores to measure true growth and ethical development. This ensures that our awards and accolades are always earned, never granted, reinforcing the value of hard work and honest achievement. Our governance is an ongoing dialogue between our vision and our daily reality, moderated by an unwavering moral compass.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-6">Long-Term Institutional Resilience</h2>
            <p className="mb-6">
              The ultimate goal of our governance strategy is to build an institution that outlasts its founders. By codifying our ethical standards into a permanent charter, we ensure that the Livingstone mission remains unshakeable, regardless of who is at the helm. This vision of sustainable, value-driven growth is what makes LFI more than just a school—it is a permanent citadel of light, built on a foundation that can never be compromised by the shifting winds of fortune or convenience.
            </p>
            <p className="mb-6">
              As we look toward the future, Ethical Governance remains our primary strategic advantage. In an era of misinformation and shifting values, the clarity of our purpose and the honesty of our operations act as a beacon for parents and students seeking a truly foundational education. We are not just building classrooms; we are building a legacy of trust that will support the leaders of Nagaland for generations to come. This is the promise of an institution that leads by its heart and governs by its word.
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
