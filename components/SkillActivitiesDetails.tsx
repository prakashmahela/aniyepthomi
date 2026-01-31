import React from 'react';
import { ArrowLeft, Cpu, GraduationCap, Code, Cog, FlaskConical, Palette, Music, Megaphone, Leaf, Briefcase, Microscope } from 'lucide-react';

interface SkillActivitiesDetailsProps {
  onBack: () => void;
}

export const SkillActivitiesDetails: React.FC<SkillActivitiesDetailsProps> = ({ onBack }) => {
  const skillClusters = [
    {
      title: "Frontier Technology",
      icon: <Cpu size={20} className="text-blue-500" />,
      skills: [
        "Drone Aerodynamics & Flight Physics", "UAV Custom Assembly", "Python for Data Analysis", 
        "Machine Learning Ethics", "Generative AI Prompt Engineering", "3D Industrial Prototyping",
        "Arduino Hardware Interfacing", "Cyber-Security Fundamentals", "Network Topology Design",
        "AR/VR Asset Development", "Cloud Infrastructure Management", "Robotic Kinematics"
      ],
      color: "blue"
    },
    {
      title: "Sustainable Artisanship",
      icon: <Palette size={20} className="text-rose-500" />,
      skills: [
        "Advanced Naga Backstrap Weaving", "Modern Garment Architecture", "Textile Pigment Chemistry",
        "Organic Soap Fabrication", "Eco-Fragrance Formulation", "Precision Carpentry & Joinery",
        "Indigenous Pottery 2.0", "Sustainable Jewelry Design", "Natural Fibre Processing",
        "Heritage Motif Digitalization", "Bespoke Tailoring", "Traditional Dye Extraction"
      ],
      color: "rose"
    },
    {
      title: "Scientific Inquiry",
      icon: <Microscope size={20} className="text-emerald-500" />,
      skills: [
        "Hydroponic System Calibration", "Soil pH Optimization", "Indigenous Botanical Research",
        "Water Quality Analytics", "Microbiology Foundations", "Permaculture Site Planning",
        "Energy Audit Techniques", "Biodiversity Mapping", "Climate Data Interpretation",
        "Sustainable Irrigation Logic", "Waste-to-Energy Chemistry", "Organic Pest Management"
      ],
      color: "emerald"
    },
    {
      title: "Leadership & Expression",
      icon: <Megaphone size={20} className="text-amber-500" />,
      skills: [
        "Parliamentary Debate Structures", "Constitutional Law Foundations", "Public Narrative Coaching",
        "Persuasive Essay Composition", "Crisis Communication Logic", "Diplomatic Protocol",
        "Event Logistics Management", "Non-Profit Governance", "Conflict Resolution Frameworks",
        "Strategic Advocacy Planning", "Multi-stakeholder Negotiation", "Policy Research & Drafting"
      ],
      color: "amber"
    }
  ];

  return (
    <div className="pt-32 pb-24 px-6 animate-fade-in relative overflow-x-hidden min-h-screen">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-500/5 blur-[120px] rounded-full -z-10" />

      <div className="max-w-5xl mx-auto">
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-orange-500 font-bold mb-16 transition-all text-[11px] uppercase tracking-[0.3em] hover:opacity-70 bg-white/5 px-4 py-2 rounded-full border border-white/10"
        >
          <ArrowLeft size={14} />
          Back to Overview
        </button>

        <header className="mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <GraduationCap size={12} className="text-orange-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Total Skill Registry: 150+ Activities</span>
          </div>
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-tight tracking-tight">
            150+ <br />
            <span className="bg-gradient-to-r from-orange-400 to-rose-500 bg-clip-text text-transparent italic inline-block pb-4 pr-6">Skill Activities</span>
          </h1>
          <p className="text-slate-400 text-xl leading-relaxed max-w-4xl font-medium border-l-2 border-orange-500/30 pl-6">
            At Livingstone Foundation International, we reject the industrial model of education. Our curriculum is a living ecosystem of 150+ skill-based activities designed to produce graduates with the intellectual depth of a scholar and the practical agility of an engineer.
          </p>
        </header>

        <div className="space-y-24">
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white tracking-tight">The "Total Student" Framework</h2>
              <p className="text-slate-400 text-lg leading-relaxed font-light">
                Our revolutionary approach integrates vocational excellence directly into the academic path. We believe that a student's curiosity is best sparked when theory meets immediate physical application. This model ensures that every Naga student, regardless of their background, graduates with a portfolio of high-stakes skills that are globally competitive.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                  <span className="text-xs font-bold uppercase tracking-widest text-white">150+ Unique Learning Modules</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                  <span className="text-xs font-bold uppercase tracking-widest text-white">Industry-Certified Trainers</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                  <span className="text-xs font-bold uppercase tracking-widest text-white">Live-Project Assessment Model</span>
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-orange-500/10 blur-3xl opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="relative p-12 glass border border-white/10 rounded-[48px] overflow-hidden">
                <div className="text-6xl font-black text-white/5 absolute -top-4 -right-4 select-none">150+</div>
                <h3 className="text-2xl font-bold text-white mb-6">Curriculum Density</h3>
                <p className="text-slate-500 text-sm leading-relaxed italic">
                  "We track 12 performance vectors for every student, ensuring that their 'Head, Heart, and Hands' are perfectly synchronized. This density of documentation is unique in regional education."
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {skillClusters.map((cluster, idx) => (
                <div key={idx} className="relative p-[1px] rounded-[32px] overflow-hidden group">
                  {/* Subtle 3D Border Glow */}
                  <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0%,rgba(255,255,255,0.05)_25%,transparent_50%,rgba(255,255,255,0.05)_75%,transparent_100%)] group-hover:animate-rotate-slow transition-all duration-1000" />
                  
                  <div className="relative glass bg-[#020204]/90 p-8 md:p-10 rounded-[31px] border border-white/5 h-full">
                    <div className="flex items-center gap-4 mb-8">
                      <div className={`p-3 rounded-xl bg-${cluster.color}-500/10 border border-${cluster.color}-500/20 shadow-lg`}>
                        {cluster.icon}
                      </div>
                      <h3 className="text-xl font-bold text-white">{cluster.title}</h3>
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                      {cluster.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-3 group/item">
                          <div className={`w-1.5 h-1.5 rounded-full bg-${cluster.color}-500/30 group-hover/item:bg-${cluster.color}-500 transition-all`} />
                          <span className="text-sm text-slate-400 group-hover/item:text-slate-200 transition-colors font-medium">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="pt-20 border-t border-white/5">
             <div className="bg-white/5 p-12 rounded-[50px] border border-white/5 text-center relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                  <Briefcase size={120} />
                </div>
                <h2 className="text-3xl font-bold text-white mb-6">Career Mapping & Certification</h2>
                <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed mb-10">
                  Every skill activity is mapped to a professional competency level. Students graduate with a <strong>Mastery Transcript</strong> that documents their 100+ hours of vocational practice, providing them with an immediate competitive advantage for global university admissions and industrial careers.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                   <div className="px-6 py-2 bg-white text-slate-950 font-bold rounded-full text-xs uppercase tracking-widest">Industry Ready</div>
                   <div className="px-6 py-2 border border-white/10 text-white font-bold rounded-full text-xs uppercase tracking-widest">Global Standards</div>
                </div>
             </div>
          </section>
        </div>

        <div className="mt-40 pt-16 border-t border-white/10 text-center">
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.5em] font-black">
            Registry Index: LFI-SKILL-2024 | Office of the Director
          </p>
        </div>
      </div>
    </div>
  );
};