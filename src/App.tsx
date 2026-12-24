import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion';
import { Faq } from './sections/Faq';
import { Features } from './sections/Features';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { HowItWorks } from './sections/HowItWorks';
import { Nav } from './sections/Nav';
import { Premium } from './sections/Premium';

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <Nav />
        <main id="content" tabIndex={-1}>
          <Hero />
          <HowItWorks />
          <Features />
          <Premium />
          <Faq />
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}
