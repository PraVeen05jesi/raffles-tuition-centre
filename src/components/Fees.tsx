import { SectionHead } from './SectionHead';
import { PayPlan } from './PayPlan';
import './fees.css';

const TERMS = [
  { num: '01', text: 'Parents are required to pay one month’s tuition fees upfront at the time of enrolment.' },
  { num: '02', text: 'Subsequent fees can be topped up on a monthly basis.' },
  { num: '03', text: 'There is no long-term commitment – parents may choose to discontinue at any time.' },
  { num: '04', text: 'To terminate tuition, simply notify the centre at least 1 week in advance.' },
] as const;

export function Fees() {
  return (
    <section id="fees" className="band" aria-labelledby="fees-heading">
      <div className="wrap">
        <SectionHead eyebrow="Fees" heading="Fee & Termination Policy" headingId="fees-heading">
          <p>
            Nothing is locked in. One month is paid at enrolment, the rest month by month, and a week’s notice is all it takes to stop.
          </p>
        </SectionHead>

        <PayPlan />

        <ol className="terms" data-anim="terms-list">
          {TERMS.map((term, index) => (
            <li
              key={term.num}
              className={`term${index < 2 ? ' accent-rule' : ''}`}
              data-anim="term-row"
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
              {index >= 2 && (
                <span className="row-rule row-rule--top" aria-hidden="true" data-anim="row-rule" />
              )}
              <span className="term__num">{term.num}</span>
              <p className="term__text">{term.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
