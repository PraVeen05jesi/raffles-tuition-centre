import heroLessonUrl from '../assets/images/hero-lesson.jpg';
import heroLesson640Jpg from '../assets/images/responsive/hero-lesson-640w.jpg';
import heroLesson640Webp from '../assets/images/responsive/hero-lesson-640w.webp';
import heroLesson1024Webp from '../assets/images/responsive/hero-lesson-1024w.webp';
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
            srcSet={`${heroLesson640Webp} 640w, ${heroLesson1024Webp} 1024w`}
            sizes="(max-width: 1000px) 100vw, 49vw"
          />
          <img
            src={heroLessonUrl}
            srcSet={`${heroLesson640Jpg} 640w, ${heroLessonUrl} 1024w`}
            sizes="(max-width: 1000px) 100vw, 49vw"
            alt="A Tamil lesson in progress: a teacher at the whiteboard and a class of primary students at their desks"
            width={1024}
            height={512}
            data-anim="hero-photo"
          />
        </picture>
      </figure>
    </section>
  );
}
