import heroLesson800Jpg from '../assets/images/responsive/hero-lesson-800w.jpg';
import heroLesson1200Jpg from '../assets/images/responsive/hero-lesson-1200w.jpg';
import heroLesson1600Jpg from '../assets/images/responsive/hero-lesson-1600w.jpg';
import heroLesson800Webp from '../assets/images/responsive/hero-lesson-800w.webp';
import heroLesson1200Webp from '../assets/images/responsive/hero-lesson-1200w.webp';
import heroLesson1600Webp from '../assets/images/responsive/hero-lesson-1600w.webp';
import { TamilSpecimenMark } from './marks/TamilSpecimenMark';
import './hero.css';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__copy">
        <div className="hero__inner">
          <p className="eyebrow hero__eyebrow" data-anim="hero-enter">
            MOE &amp; Cambridge · Primary &amp; Secondary · Singapore
          </p>
          <h1 id="hero-heading" className="hero__title" data-anim="h1-lines">
            Primary and Secondary <em>Tamil tuition</em> in Singapore
          </h1>
          <p className="hero__standfirst" data-anim="hero-enter">
            From Struggles to Success, One Lesson at a Time
          </p>
          <p className="hero__lede" data-anim="hero-enter">
            At Raffles Tuition Centre, we believe that every child has the potential to excel when given the right guidance, environment, and support. Established in Singapore, our centre is dedicated to providing high-quality tuition aligned with both MOE and Cambridge curricula.
          </p>
          <div className="hero__ctas" data-anim="hero-enter">
            <a className="hero__cta-primary" href="#contact">
              Enquire about a place
            </a>
            <a className="hero__cta-secondary" href="#timetable">
              See the Saturday timetable
            </a>
          </div>
        </div>
        <div className="hero__specimen" aria-hidden="true">
          <TamilSpecimenMark />
        </div>
      </div>

      <figure className="hero__media">
        <picture>
          <source
            type="image/webp"
            srcSet={`${heroLesson800Webp} 800w, ${heroLesson1200Webp} 1200w, ${heroLesson1600Webp} 1600w`}
            sizes="(max-width: 1000px) 100vw, 1600px"
          />
          <img
            src={heroLesson1600Jpg}
            srcSet={`${heroLesson800Jpg} 800w, ${heroLesson1200Jpg} 1200w, ${heroLesson1600Jpg} 1600w`}
            sizes="(max-width: 1000px) 100vw, 1600px"
            alt="A Tamil lesson in progress: a teacher at the whiteboard and a class of primary students at their desks"
            width={1600}
            height={800}
            data-anim="hero-photo"
          />
        </picture>
      </figure>
    </section>
  );
}
