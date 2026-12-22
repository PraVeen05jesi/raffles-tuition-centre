import { SectionHead } from './SectionHead';
import { DayBar } from './DayBar';
import './timetable.css';

interface TimetableRow {
  time: string;
  label: string;
  note: string;
  color: string;
  isLunch?: boolean;
}

const ROWS: readonly TimetableRow[] = [
  { time: '10:00 – 11:30', label: 'Primary', note: 'MOE Tamil', color: 'var(--accent)' },
  { time: '11:30 – 1:00', label: 'Secondary', note: 'O-Level / IGCSE Tamil', color: 'var(--teal)' },
  { time: '1:00 – 2:00', label: 'Lunch break', note: '—', color: '#C9CBDD', isLunch: true },
  { time: '2:00 – 3:30', label: 'Junior College', note: 'A-Level / IB Tamil', color: 'var(--pink)' },
  { time: '3:30 – 5:00', label: 'Additional Practice / Revision', note: '—', color: 'var(--yellow)' },
];

export function Timetable() {
  return (
    <section id="timetable" className="band" aria-labelledby="timetable-heading">
      <div className="wrap">
        <SectionHead
          eyebrow="Every Saturday"
          heading="The week, in one day"
          headingId="timetable-heading"
          marginNote="Saturdays, 10am to 5pm"
        >
          <p>
            All classes run on Saturdays at 7 Hindoo Road, in the same room, one after another. A parent can drop a Primary child at ten and a Secondary child at half past eleven, and collect both in the afternoon.
          </p>
        </SectionHead>

        <DayBar />

        <ul className="tt" data-anim="tt-list">
          {ROWS.map((row, index) => (
            <li
              key={row.time}
              className={`tt__row${index === 0 ? ' accent-rule' : ''}${row.isLunch ? ' tt__row--lunch' : ''}`}
              data-anim="tt-row"
            >
              {index === 0 && (
                <span className="accent-rule-line" aria-hidden="true" data-anim="accent-rule" />
              )}
              <span className="tt__time">
                <span
                  className="tt__key"
                  style={{ background: row.color }}
                  aria-hidden="true"
                />
                {row.time}
              </span>
              <span className="tt__class">{row.label}</span>
              <span className="tt__note">{row.note}</span>
              {index < ROWS.length - 1 && (
                <span className="row-rule" aria-hidden="true" data-anim="row-rule" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
