import { SectionHead } from './SectionHead';
import './testimonials.css';

interface Testimonial {
  text: string;
  speaker: string;
  context: string;
}

const TESTIMONIALS: readonly Testimonial[] = [
  {
    text: '“My daughter used to struggle with Tamil composition and oral. After just a few months in this programme, she not only improved her grades but also became more confident in speaking Tamil at home. The small group classes really helped her get personalised attention.”',
    speaker: 'Parent of P6 Student',
    context: 'PSLE Tamil · Central, SG',
  },
  {
    text: '“The teacher explained grammar and essay writing in a way that finally made sense to me. The past-year paper practice was very helpful—I went from borderline passes to a solid B within a term!”',
    speaker: 'Secondary 3 Student',
    context: 'O-Level Tamil · Central, SG',
  },
  {
    text: '“My son always had difficulty expressing his ideas in writing. This programme gave him step-by-step methods for planning and writing stories. Now, his school teacher has praised his composition writing, and his confidence has grown so much.”',
    speaker: 'Parent of Primary 5 Student',
    context: 'Central, SG',
  },
  {
    text: '“The comprehension strategies I learnt here really improved my scores. I now know exactly how to identify key points and structure my answers. The teacher’s feedback on my essays was very detailed and useful for my exams.”',
    speaker: 'Secondary 4 Student',
    context: 'IGCSE English',
  },
  {
    text: '“My daughter used to panic whenever she saw word problems. Here, she learnt model-drawing and other problem-solving strategies. Her confidence has improved tremendously, and she actually enjoys solving Maths questions now.”',
    speaker: 'Parent of Primary 6 Student',
    context: 'PSLE Maths',
  },
  {
    text: '“Before joining, I was constantly failing my Algebra. The teacher broke down every step clearly and gave me lots of practice with exam questions. I just got my mid-year results—I passed with a B, my best grade in years!”',
    speaker: 'Secondary 3 Student',
    context: 'O-Level Maths',
  },
];

export function Testimonials() {
  return (
    <section id="feedback" className="band band--field" aria-labelledby="feedback-heading">
      <div className="wrap">
        <SectionHead eyebrow="Student feedback" heading="What parents tell us" headingId="feedback-heading">
          <p>
            Six remarks from the parents and students who sit in these classes, in their own words.
          </p>
        </SectionHead>

        <div className="feedback" data-anim="feedback-list">
          {TESTIMONIALS.map((item, index) => (
            <blockquote
              key={`${item.speaker}-${item.context}`}
              className={`quote${index < 2 ? ' accent-rule' : ''}`}
              data-anim="quote-item"
            >
              {index === 0 && (
                <span className="accent-rule-line" aria-hidden="true" data-anim="accent-rule" />
              )}
              {index === 1 && (
                <span
                  className="accent-rule-line accent-rule-line--desktop-second"
                  aria-hidden="true"
                  data-anim="accent-rule"
                />
              )}
              <p className="quote__text">{item.text}</p>
              <footer className="quote__meta">
                <span className="quote__speaker">{item.speaker}</span>
                <span className="quote__context">{item.context}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
