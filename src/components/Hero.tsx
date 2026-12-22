import heroLessonUrl from '../assets/images/hero-lesson.jpg';
import './hero.css';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero__copy">
        <div className="hero__inner">
          <p className="eyebrow hero__eyebrow" data-anim="hero-enter">
            MOE &amp; Cambridge · Primary &amp; Secondary · Singapore
          </p>
          <h1 id="hero-heading" className="hero__title" data-anim="hero-enter">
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
      </div>

      <figure className="hero__media">
        <img
          src={heroLessonUrl}
          alt="A Tamil lesson in progress: a teacher at the whiteboard and a class of primary students at their desks"
          width={1024}
          height={512}
          data-anim="hero-photo"
        />
      </figure>
    </section>
  );
}
