import coursePrimaryUrl from '../assets/images/course-primary.jpg';
import courseSecondaryUrl from '../assets/images/course-secondary.jpg';
import { SectionHead } from './SectionHead';
import './courses.css';

interface CourseData {
  id: string;
  title: string;
  price: string;
  originalPrice: string;
  image: string;
  imageAlt: string;
  specs: readonly { label: string; value: string }[];
  copy: string;
  modules: readonly string[];
}

const COURSES: readonly CourseData[] = [
  {
    id: 'primary',
    title: 'Tamil Tuition Primary (Singapore)',
    price: '$200',
    originalPrice: '$300',
    image: coursePrimaryUrl,
    imageAlt: 'Two primary students reading a Tamil workbook together',
    specs: [
      { label: 'Lessons', value: '10 per course' },
      { label: 'Each lesson', value: '90 minutes' },
      { label: 'Capacity', value: '5 students' },
      { label: 'Level', value: 'Primary, all levels' },
    ],
    copy: 'Our Tamil tuition programme is designed for students in Singapore, covering both MOE syllabus and Cambridge curriculum (IGCSE & A-Levels). We aim to build strong language foundations in grammar, vocabulary, comprehension, essay writing, and oral communication, while fostering confidence and appreciation for Tamil.',
    modules: [
      'Vocabulary Building & Sentence Construction',
      'Reading Comprehension & Oral Communication',
      'Composition Writing (Narrative & Situational)',
      'Practice with MOE Past-Year Papers',
    ],
  },
  {
    id: 'secondary',
    title: 'Tamil Tuition Secondary (Singapore)',
    price: '$300',
    originalPrice: '$400',
    image: courseSecondaryUrl,
    imageAlt: 'Two secondary students working through a textbook together',
    specs: [
      { label: 'Lessons', value: '10 per course' },
      { label: 'Each lesson', value: '90 minutes' },
      { label: 'Capacity', value: '5 students' },
      { label: 'Level', value: 'Secondary, all levels' },
    ],
    copy: 'Our Secondary Tamil programme is tailored for students preparing for O-Level Tamil, IGCSE Tamil, and higher secondary assessments. The curriculum builds upon foundational skills and develops advanced proficiency in grammar, comprehension, essay writing, literature appreciation, and oral communication. We place strong emphasis on exam strategies, critical thinking, and confidence in both written and spoken Tamil, aligned with MOE and Cambridge standards.',
    modules: [
      'Advanced Grammar & Vocabulary Development',
      'Comprehension & Critical Reading',
      'Essay Writing & Situational Tasks',
      'Oral Communication & Literature Appreciation',
      'Exam Preparation with Past-Year Papers',
    ],
  },
];

export function Courses() {
  return (
    <section id="courses" className="band" aria-labelledby="courses-heading">
      <div className="wrap">
        <SectionHead
          eyebrow="Programmes"
          heading="Our Courses"
          headingId="courses-heading"
          marginNote="Ten lessons to a course"
        >
          <p>
            Two Tamil programmes, both taught in small groups and aligned to the MOE syllabus and the Cambridge curriculum. Primary covers PSLE preparation; Secondary covers O-Level and IGCSE.
          </p>
        </SectionHead>

        <div data-anim="courses-list">
          {COURSES.map((course, index) => (
            <article
              key={course.id}
              className={`course${index === 0 ? ' accent-rule' : ''}`}
              data-anim="course-block"
            >
              {index === 0 && (
                <span className="accent-rule-line" aria-hidden="true" data-anim="accent-rule" />
              )}
              <div className="course__left">
                <figure className="course__photo">
                  <img
                    src={course.image}
                    alt={course.imageAlt}
                    width={1024}
                    height={768}
                    loading="lazy"
                  />
                </figure>
                <div className="course__meta">
                  <h3 className="course__title">{course.title}</h3>
                  <p className="course__price">
                    <span>{course.price}</span>
                    <span className="sr">, usual price </span>
                    <s>{course.originalPrice}</s>
                  </p>
                  {/* AUDIT #21: The period the rate covers, and the lessons it includes, are not stated on the current site. Keep this comment. Do not add "per month", "per term" or "per course" anywhere. */}
                  <ul className="course__specs">
                    {/* AUDIT #18 / #19: The site's "Duration 6 hours" and "Delivery Private 1-1" contradict the 90-minute Saturday class and the 5-student capacity, so they are omitted. Keep this comment; do not reinstate either claim. */}
                    {course.specs.map((spec) => (
                      <li key={spec.label} data-anim="spec-row">
                        <span className="course__spec-label">{spec.label}</span>
                        <span className="course__spec-value">{spec.value}</span>
                        <span className="row-rule" aria-hidden="true" data-anim="row-rule" />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="course__right">
                <p className="course__copy">{course.copy}</p>
                <ol className="course__modules">
                  {course.modules.map((mod) => (
                    <li key={mod}>{mod}</li>
                  ))}
                </ol>
                <a className="course__link" href="#contact">
                  <span>Ask about this course</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
