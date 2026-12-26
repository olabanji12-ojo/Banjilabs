import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectShowcase } from './components/ProjectShowcase';
import { About } from './components/About';
import { TrainingProgramme } from './components/TrainingProgramme';
import { Instructor } from './components/Instructor';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import heroImage from './assets/banji-labs-hero.png';
import aboutImage from './assets/students-training.webp';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-svh bg-white text-ink">
        <Navbar />
        <main>
          <Hero
            illustrationSrc={heroImage}
            illustrationAlt="Smiling student wearing a VR headset, exploring creative possibilities with AI"
          />
          <ProjectShowcase />
          <About
            imageSrc={aboutImage}
            imageAlt="Secondary school students collaborating around a laptop during a practical AI training session"
          />
          <TrainingProgramme />
          <Instructor />
          <Pricing />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
