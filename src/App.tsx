import Navigation from './components/Navigation';
import ScrollProgress from './components/ui/ScrollProgress';
import ParticleField from './components/ui/ParticleField';
import AmbientBackdrop from './components/ui/AmbientBackdrop';
import CustomCursor from './components/ui/CustomCursor';
import PageIntro from './components/ui/PageIntro';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Research from './sections/Research';
import Community from './sections/Community';
import Contact from './sections/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-void-black">
      <PageIntro />
      <AmbientBackdrop />
      <ParticleField />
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
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
