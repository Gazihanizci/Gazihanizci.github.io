import { lazy, Suspense } from 'react';
import Navigation from './components/Navigation';
import ScrollProgress from './components/ui/ScrollProgress';
import CustomCursor from './components/ui/CustomCursor';
import PageIntro from './components/ui/PageIntro';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Research from './sections/Research';
import Community from './sections/Community';
import Certificates from './sections/Certificates';
import Contact from './sections/Contact';
import { useScrollChoreography } from './hooks/useScrollChoreography';

const ComputationalStage = lazy(() => import('./components/3d/ComputationalStage'));

export default function App() {
  useScrollChoreography();

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#F1F1EF]">
      <div className="film-grain pointer-events-none fixed inset-0 z-[90]" aria-hidden="true" />
      <PageIntro />
      <Suspense fallback={null}>
        <ComputationalStage />
      </Suspense>
      <CustomCursor />
      <ScrollProgress />
      <Navigation />
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Research />
        <Community />
        <Certificates />
        <Contact />
      </main>
    </div>
  );
}
