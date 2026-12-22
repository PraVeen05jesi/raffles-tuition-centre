import type { ComponentType } from 'react';
import { SectionHead } from './SectionHead';
import { CurriculumMark } from './marks/CurriculumMark';
import { SmallGroupMark } from './marks/SmallGroupMark';
import { StepByStepMark } from './marks/StepByStepMark';
import { ExamReadinessMark } from './marks/ExamReadinessMark';
import { CulturalRootsMark } from './marks/CulturalRootsMark';
import './approach.css';

interface Principle {
  num: string;
  title: string;
  body: string;
  Mark: ComponentType;
}

const PRINCIPLES: readonly Principle[] = [
  {
    num: '01',
    title: 'Curriculum-Aligned Teaching',
    body: 'Lessons are carefully crafted in line with the Ministry of Education (MOE) and Cambridge syllabus.',
    Mark: CurriculumMark,
  },
  {
    num: '02',
    title: 'Small Group Learning',
    body: 'Ensuring every student receives personal attention.',
    Mark: SmallGroupMark,
  },
  {
    num: '03',
    title: 'Step-by-Step Guidance',
    body: 'Simplifying difficult topics into easy-to-understand concepts.',
    Mark: StepByStepMark,
  },
  {
    num: '04',
    title: 'Exam Readiness',
    body: 'Focused preparation with past-year papers, mock tests, and proven answering techniques.',
    Mark: ExamReadinessMark,
  },
  {
    num: '05',
    title: 'Language & Cultural Roots',
    body: 'For Tamil tuition, we not only teach the language but also promote cultural appreciation.',
    Mark: CulturalRootsMark,
  },
];

export function Approach() {
  return (
    <section id="approach" className="band" aria-labelledby="approach-heading">
      <div className="wrap">
        <SectionHead eyebrow="About us" heading="Our Approach" headingId="approach-heading">
          <p>
            Our goal is not only to help students achieve excellent results, but also to instill confidence, critical thinking, and a love for learning that will benefit them for life.
          </p>
          <p className="approach__mission">
            To empower students with knowledge, skills, and confidence through structured, personalised, and results-driven tuition, while instilling a strong love for learning and appreciation of culture.
          </p>
        </SectionHead>

        <ol className="principles" data-anim="principles-list">
          {PRINCIPLES.map(({ num, title, body, Mark }, index) => (
            <li
              key={num}
              className={`principle${index < 2 ? ' accent-rule' : ''}`}
              data-anim="principle-row"
            >
              {index === 0 && <span className="accent-rule-line" aria-hidden="true" data-anim="accent-rule" />}
              {index === 1 && (
                <span
                  className="accent-rule-line accent-rule-line--desktop-second"
                  aria-hidden="true"
                  data-anim="accent-rule"
                />
              )}
              <div className="principle__mark">
                <Mark />
              </div>
              <div>
                <p className="principle__num">{num}</p>
                <h3 className="principle__title">{title}</h3>
                <p className="principle__body">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
