import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { StatSection } from './components/StatSection';
import { LegacyPillars } from './components/LegacyPillars';
import { StepSection } from './components/StepSection';
import { Footer } from './components/Footer';
import { ImageGallery } from './components/ImageGallery';
import { ProjectDetails } from './components/ProjectDetails';
import { SkillActivitiesDetails } from './components/SkillActivitiesDetails';
import { StudentImpactDetails } from './components/StudentImpactDetails';
import { YearsOfServiceDetails } from './components/YearsOfServiceDetails';
import { MissionDetails } from './components/MissionDetails';
import { ContactDetails } from './components/ContactDetails';
import { PartnerDetails } from './components/PartnerDetails';
import { VolunteerDetails } from './components/VolunteerDetails';
import { HolisticEduDetails } from './components/PhilosophyDetails/HolisticEduDetails';
import { TechExcellenceDetails } from './components/PhilosophyDetails/TechExcellenceDetails';
import { CharacterBuildingDetails } from './components/PhilosophyDetails/CharacterBuildingDetails';
import { MentorshipDetails } from './components/PhilosophyDetails/MentorshipDetails';
import { EnvironmentalismDetails } from './components/PhilosophyDetails/EnvironmentalismDetails';
import { CommunityServiceDetails } from './components/PhilosophyDetails/CommunityServiceDetails';
import { EthicalGovernanceDetails } from './components/PillarDetails/EthicalGovernanceDetails';
import { GlobalConnectivityDetails } from './components/PillarDetails/GlobalConnectivityDetails';
import { RapidInnovationDetails } from './components/PillarDetails/RapidInnovationDetails';
import { StrategicMentorshipDetails } from './components/PillarDetails/StrategicMentorshipDetails';
import { FoundationDetails } from './components/JourneyDetails/FoundationDetails';
import { CharacterDetails } from './components/JourneyDetails/CharacterDetails';
import { ExcellenceDetails } from './components/JourneyDetails/ExcellenceDetails';

// New Subpages
import { AboutLfi } from './components/InstitutionDetails/AboutLfi';
import { Academics } from './components/InstitutionDetails/Academics';
import { Admissions } from './components/InstitutionDetails/Admissions';
import { YouthParliament } from './components/AdvocacyDetails/YouthParliament';
import { WomenEmpowerment } from './components/AdvocacyDetails/WomenEmpowerment';

export type ViewState = 
  | 'main' 
  | 'projects' 
  | 'skills' 
  | 'impact' 
  | 'service' 
  | 'mission' 
  | 'contact'
  | 'partner'
  | 'volunteer'
  | 'phil-holistic'
  | 'phil-tech'
  | 'phil-character'
  | 'phil-mentorship'
  | 'phil-environment'
  | 'phil-service'
  | 'pillar-ethical'
  | 'pillar-global'
  | 'pillar-innovation'
  | 'pillar-mentorship'
  | 'journey-foundations'
  | 'journey-character'
  | 'journey-excellence'
  | 'inst-about'
  | 'inst-academics'
  | 'inst-admissions'
  | 'adv-youth'
  | 'adv-women';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [view, setView] = useState<ViewState>('main');
  const [isLightMode, setIsLightMode] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (view !== 'main') {
      window.scrollTo(0, 0);
    }
  }, [view]);

  useEffect(() => {
    if (isLightMode) {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, [isLightMode]);

  const renderContent = () => {
    switch (view) {
      case 'projects':
        return <ProjectDetails onBack={() => setView('main')} />;
      case 'skills':
        return <SkillActivitiesDetails onBack={() => setView('main')} />;
      case 'impact':
        return <StudentImpactDetails onBack={() => setView('main')} />;
      case 'service':
        return <YearsOfServiceDetails onBack={() => setView('main')} />;
      case 'mission':
        return <MissionDetails onBack={() => setView('main')} />;
      case 'contact':
        return <ContactDetails onBack={() => setView('main')} />;
      case 'partner':
        return <PartnerDetails onBack={() => setView('main')} />;
      case 'volunteer':
        return <VolunteerDetails onBack={() => setView('main')} />;
      case 'phil-holistic':
        return <HolisticEduDetails onBack={() => setView('main')} />;
      case 'phil-tech':
        return <TechExcellenceDetails onBack={() => setView('main')} />;
      case 'phil-character':
        return <CharacterBuildingDetails onBack={() => setView('main')} />;
      case 'phil-mentorship':
        return <MentorshipDetails onBack={() => setView('main')} />;
      case 'phil-environment':
        return <EnvironmentalismDetails onBack={() => setView('main')} />;
      case 'phil-service':
        return <CommunityServiceDetails onBack={() => setView('main')} />;
      case 'pillar-ethical':
        return <EthicalGovernanceDetails onBack={() => setView('main')} />;
      case 'pillar-global':
        return <GlobalConnectivityDetails onBack={() => setView('main')} />;
      case 'pillar-innovation':
        return <RapidInnovationDetails onBack={() => setView('main')} />;
      case 'pillar-mentorship':
        return <StrategicMentorshipDetails onBack={() => setView('main')} />;
      case 'journey-foundations':
        return <FoundationDetails onBack={() => setView('main')} />;
      case 'journey-character':
        return <CharacterDetails onBack={() => setView('main')} />;
      case 'journey-excellence':
        return <ExcellenceDetails onBack={() => setView('main')} />;
      case 'inst-about':
        return <AboutLfi onBack={() => setView('main')} />;
      case 'inst-academics':
        return <Academics onBack={() => setView('main')} />;
      case 'inst-admissions':
        return <Admissions onBack={() => setView('main')} />;
      case 'adv-youth':
        return <YouthParliament onBack={() => setView('main')} />;
      case 'adv-women':
        return <WomenEmpowerment onBack={() => setView('main')} />;
      default:
        return (
          <>
            <Hero onMissionClick={() => setView('mission')} />
            <StatSection 
              onStatClick={(statLabel) => {
                if (statLabel === 'Comm. Projects') setView('projects');
                if (statLabel === 'Skill Activities') setView('skills');
                if (statLabel === 'Student Impact') setView('impact');
                if (statLabel === 'Years of Service') setView('service');
              }} 
            />
            <Features onFeatureClick={(id) => setView(id as ViewState)} />
            <ImageGallery />
            <LegacyPillars onPillarClick={(id) => setView(id as ViewState)} />
            <StepSection onStepClick={(id) => setView(id as ViewState)} />
            
            <section className="py-24 px-6 relative overflow-hidden">
              {/* Premium Background Aura - Non Hover State */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 blur-[140px] rounded-full -z-10 animate-aura" />

              <div className="max-w-6xl mx-auto relative p-[1px] rounded-[32px] overflow-hidden group animate-float-subtle">
                <div className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0%,rgba(99,102,241,0.2)_30%,transparent_60%,rgba(16,185,129,0.15)_80%,transparent_100%)] animate-rotate-slow opacity-100 group-hover:animate-rotate-fast transition-all duration-1000" />
                
                <div className="relative glass bg-[#020204]/95 rounded-[31px] p-12 md:p-20 text-center overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[80px] rounded-full" />
                  <div className="relative z-10">
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight text-white">"The truest reward is the legacy left behind."</h2>
                    <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
                      Join us in our mission to touch lives and build a future where every young Naga voice finds its strength through humility and consistency.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                      <button 
                        onClick={() => setView('partner')}
                        className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-full hover:bg-indigo-700 transition-colors w-full sm:w-auto partner-btn"
                      >
                        Partner with LFI
                      </button>
                      <button 
                        onClick={() => setView('volunteer')}
                        className="px-8 py-4 border border-slate-700 font-bold rounded-full hover:bg-slate-800 transition-colors w-full sm:w-auto text-white volunteer-btn"
                      >
                        Volunteer Today
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className={`min-h-screen selection:bg-indigo-500 selection:text-white transition-all duration-500`}>
      <div className="fixed top-[-15%] left-[-10%] w-[60%] h-[60%] bg-indigo-950/10 blur-[140px] rounded-full z-[-1]" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[45%] h-[45%] bg-emerald-950/10 blur-[140px] rounded-full z-[-1]" />
      
      <Header 
        isScrolled={scrolled} 
        onNavigate={(v) => setView(v)}
        isLightMode={isLightMode}
        onToggleTheme={() => setIsLightMode(!isLightMode)}
      />
      
      <main>
        {renderContent()}
      </main>

      <Footer onNavigate={(v) => setView(v)} />
    </div>
  );
};

export default App;