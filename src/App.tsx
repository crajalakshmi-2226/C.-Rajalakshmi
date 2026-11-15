import { AboutEducationSection } from './components/AboutEducationSection';
import { BackgroundPortrait } from './components/BackgroundPortrait';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { CustomCursor } from './components/CustomCursor';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SectionDivider } from './components/SectionDivider';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  return (
    <div className="relative min-h-screen bg-black text-zinc-100">
      <CustomCursor />
      <IntroLoader />
      <BackgroundPortrait />
      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <SectionDivider />
          <AboutEducationSection />
          <SectionDivider />
          <ExperienceSection />
          <SectionDivider />
          <SkillsSection />
          <SectionDivider />
          <ProjectsSection />
          <SectionDivider />
          <CredentialsSection />
          <SectionDivider />
          <ContactSection />
        </main>
      </div>
    </div>
  );
}
