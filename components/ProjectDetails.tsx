import React from 'react';
import { ArrowLeft, BookOpen, ScrollText } from 'lucide-react';

interface ProjectDetailsProps {
  onBack: () => void;
}

export const ProjectDetails: React.FC<ProjectDetailsProps> = ({ onBack }) => {
  const projects = [
    {
      title: "I. Beat Plastic Pollution Bicycle Rally",
      details: "This massive environmental initiative was conceptualized by Ani Yepthomi to address the alarming rise in non-biodegradable waste in the urban and rural landscapes of Nagaland. Launched during World Environment Month, the project saw an unprecedented mobilization of over 500 young cyclists, ranging from middle school students to young professionals. The participants traversed a grueling 50-kilometer route through Dimapur and neighboring districts, acting as mobile ambassadors for sustainable living. Beyond the physical endurance, the rally involved 'Stop-and-Speak' sessions at major marketplaces where students addressed local vendors about the microplastic crisis in Nagaland's water bodies. The team distributed over 2,000 hand-stitched cotton bags made by students at the LFI Skill Center. The project successfully lobbied three local town councils to implement stricter single-use plastic bans, resulting in a documented 30% reduction in plastic litter within those zones over a one-year period. Furthermore, the initiative spurred the 'Green Corridor' movement, where local businesses pledged to phase out plastic packaging in favor of student-produced biodegradable alternatives, effectively creating a self-sustaining local circular economy that continues to thrive today. This effort has now been documented as a primary case study in local governance for educational institutions across the Northeast. The success of this rally demonstrated that the youth could lead the charge in environmental advocacy, sparking similar movements in adjacent states."
    },
    {
      title: "II. The Gratitude Drive for Essential Workers",
      details: "A profound social experiment turned annual tradition, the Gratitude Drive focuses on the psychological well-being of those who operate in the shadows of society. Ani Yepthomi observed that essential workers—traffic police in the dust of Dimapur, night-shift sanitation workers, and low-income healthcare assistants—rarely received formal recognition. The project involved a structured curriculum where students researched the vital roles of these workers and prepared personalized 'Gratitude Kits.' These kits contained nutritious snacks, hydration salts, and hand-written letters of appreciation. During the drive, students visited workstations across the city, engaging in meaningful conversations with the workers. This interaction was designed to break social barriers and foster deep empathy. The project has had a dual impact: it boosted the morale of over 400 essential workers annually and transformed the students' perspectives on social hierarchy and civic duty. Over time, this has evolved into the 'Servant Leadership Certification,' where students must complete 100 hours of community engagement, ensuring that the spirit of gratitude becomes a permanent facet of their character rather than a fleeting seasonal activity. The emotional resonance of these encounters has led to a noticeable shift in how students perceive community service, moving from a requirement to a personal mission."
    },
    {
      title: "III. Massive Tree Plantation Drive 'Green Nagaland'",
      details: "Recognizing that the biodiversity of Nagaland is its greatest asset, this long-term project aimed to restore degraded forest lands and create urban lungs. Spanning across three intense phases, the project mobilized thousands of volunteers to plant over 10,000 indigenous saplings, including species like the Naga Alder and various local fruit trees. What distinguished this project from standard plantation drives was its 'Survival Mandate.' Ani Yepthomi insisted that every volunteer 'adopt' their sapling for three years. A digital mapping system was used to track the growth and health of the trees. This approach moved the focus from the quantity of planting to the quality of growth. In the second phase, the project expanded to 'Bee-Friendly Corridors' to support local pollination cycles. Today, the initial plantation sites have transformed into thriving micro-ecosystems, providing shade and reducing local temperatures. The drive has also integrated educational workshops on 'Vertical Gardening' for urban dwellers, proving that environmental stewardship is possible even in the most densely populated areas of our growing cities. The longitudinal impact assessment shows a marked increase in local bird populations and a significant improvement in soil health."
    },
    {
      title: "IV. Women's Empowerment and Skill Workshop",
      details: "This project targeted the economic disenfranchisement of women in rural Naga clusters. Recognizing that traditional skills often lacked modern market access, Ani Yepthomi established a series of high-intensity workshops focusing on vocational mastery and financial literacy. Over 200 women were trained in advanced backstrap weaving techniques, modern garment construction, and organic soap making. Crucially, the workshops included modules on digital banking and basic accounting, empowering these women to manage their own earnings. The project also facilitated the creation of 'Self-Help Cooperatives' where women could pool resources and share tools. By collaborating with regional design councils, the project helped these artisans refine their products for high-end markets while maintaining cultural authenticity. This initiative has directly led to a 40% increase in average household income for participants. The long-term success of this project is evidenced by the 'LFI Artisan Hub,' a permanent digital storefront that connects these rural creators with international buyers, bypassing exploitative middlemen and ensuring fair trade practices. This model of empowerment has been lauded for its ability to preserve heritage while providing a sustainable path forward."
    },
    {
      title: "V. Youth Parliament Literacy Program",
      details: "To cultivate the next generation of Naga thinkers and policy-makers, this program introduced a rigorous rhetorical and literary framework into the student experience. The program operates as a mock parliament where students represent different stakeholders to debate complex issues such as tribal land rights, climate policy, and technological ethics. Under the guidance of legal experts and seasoned educators, participants learn the nuances of constitutional law, formal debate, and evidence-based argumentation. The project culminates in the annual publication of 'The Young Naga Voice,' a comprehensive journal featuring research papers and persuasive essays written by the students. This program has been instrumental in dismantling the culture of silence among youth, encouraging them to voice their opinions with clarity and intellectual rigor. Alumni of this program have gone on to represent Nagaland in national-level debates and have secured admissions to prestigious law and policy schools worldwide, carrying with them a refined ability to advocate for their community on the global stage. The intellectual confidence gained through this program has proven to be a transformative asset for all participants."
    }
  ];

  return (
    <div className="pt-32 pb-24 px-6 animate-fade-in relative overflow-x-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-500/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-rose-500 font-bold mb-16 transition-all text-[11px] uppercase tracking-[0.3em] hover:opacity-70"
        >
          <ArrowLeft size={14} />
          Back to Overview
        </button>

        <header className="mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 glass border border-white/10 rounded-full mb-6">
            <ScrollText size={12} className="text-rose-500" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Official Community Documentation</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight tracking-tight">
            12 <br />
            <span className="bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent italic inline-block pb-4 pr-6">Comm. Projects</span>
          </h1>
          <div className="h-1 w-24 bg-rose-500 rounded-full mb-8" />
          <p className="text-slate-400 text-xl leading-relaxed max-w-3xl font-medium">
            A comprehensive record of the transformative social initiatives led by Ani Yepthomi. These projects represent a lifetime of commitment to the people of Nagaland, focusing on environmental sustainability, social justice, and cultural preservation. Each initiative is documented through rigorous monitoring and evaluation to ensure maximum efficacy.
          </p>
        </header>

        <div className="space-y-40">
          {projects.map((project, index) => (
            <article key={index} className="relative">
              <div className="absolute -left-12 top-0 text-6xl font-black text-white/5 select-none leading-none">
                {index + 1}
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-10 tracking-tight flex items-center gap-4">
                <span className="h-[1px] w-8 bg-rose-500/50" />
                {project.title}
              </h2>
              <div className="text-slate-300 text-lg md:text-xl leading-relaxed space-y-8 font-light">
                <p className="border-l border-white/10 pl-8">
                  {project.details}
                </p>
                <div className="bg-white/5 p-8 rounded-3xl border border-white/5">
                  <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                    <BookOpen size={14} className="text-rose-500" />
                    Leadership Analysis & Impact
                  </h4>
                  <p className="text-slate-400 text-base italic leading-relaxed">
                    Each phase of this project was meticulously planned and executed with a focus on long-term sustainability. Ani Yepthomi's leadership style—defined by empathy and strategic foresight—ensured that every participant felt a deep sense of ownership. We believe that social change is not the result of a single grand gesture, but the accumulation of consistent, well-documented, and compassionate efforts. This registry serves as a blueprint for future leaders aiming to replicate these successes.
                  </p>
                </div>
              </div>
            </article>
          ))}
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