import { useRef } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FactsBand } from './components/FactsBand';
import { Approach } from './components/Approach';
import { Courses } from './components/Courses';
import { Timetable } from './components/Timetable';
import { Teachers } from './components/Teachers';
import { Testimonials } from './components/Testimonials';
import { Fees } from './components/Fees';
import { Enquiry } from './components/Enquiry';
import { useProspectusMotion } from './lib/useGsap';

export function App() {
  const motionRootRef = useRef<HTMLDivElement>(null);
  useProspectusMotion(motionRootRef);

  return (
    <>
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <Header />
      <div ref={motionRootRef}>
        <main id="top">
          <Hero />
          <FactsBand />
          <Approach />
          <Courses />
          <Timetable />
          <Teachers />
          <Testimonials />
          <Fees />
        </main>
        <Enquiry />
      </div>
    </>
  );
}

export default App;
