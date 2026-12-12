import { useRef } from 'react';
import { AdmissionCta } from './components/AdmissionCta';
import { CourseHighlights } from './components/CourseHighlights';
import { CourseSyllabus } from './components/CourseSyllabus';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IdeaToOutput } from './components/IdeaToOutput';
import { BeforeAfterDemo } from './components/BeforeAfterDemo';
import { MiniAIChallenge } from './components/MiniAIChallenge';
import { ProjectGallery } from './components/ProjectGallery';
import { PromptPlayground } from './components/PromptPlayground';
import { VenueAndInfo } from './components/VenueAndInfo';
import { WhatYouLearn } from './components/WhatYouLearn';
import { WhoCanJoin } from './components/WhoCanJoin';
import { useScrollMotion } from './hooks/useScrollMotion';

export function App() {
  const mainRef = useRef(null);
  useScrollMotion(mainRef);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main id="main-content" ref={mainRef}>
        <HeroSection />
        <CourseHighlights />
        <PromptPlayground />
        <WhatYouLearn />
        <ProjectGallery />
        <IdeaToOutput />
        <CourseSyllabus />
        <BeforeAfterDemo />
        <MiniAIChallenge />
        <WhoCanJoin />
        <VenueAndInfo />
        <AdmissionCta />
        <FaqSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default App;
