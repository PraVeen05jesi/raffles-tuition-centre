import './day-bar.css';

interface DayBlock {
  modifier: string;
  name: string;
  start: string;
  end?: string;
}

const DAY_BLOCKS: readonly DayBlock[] = [
  { modifier: 'primary', name: 'Primary', start: '10:00' },
  { modifier: 'secondary', name: 'Secondary', start: '11:30' },
  { modifier: 'lunch', name: 'Lunch', start: '1:00' },
  { modifier: 'jc', name: 'Junior College', start: '2:00' },
  { modifier: 'practice', name: 'Practice', start: '3:30', end: '5:00' },
];

export function DayBar() {
  return (
    <div
      className="daybar"
      role="img"
      aria-label="One Saturday, from ten to five: Primary 10:00 to 11:30, Secondary 11:30 to 1:00, lunch 1:00 to 2:00, Junior College 2:00 to 3:30, additional practice 3:30 to 5:00."
      data-anim="daybar"
    >
      {DAY_BLOCKS.map((block) => (
        <div
          key={block.modifier}
          className={`daybar__block daybar__block--${block.modifier}`}
          data-anim="daybar-block"
        >
          <span className="daybar__times" aria-hidden="true">
            <span>{block.start}</span>
            {block.end && <span>{block.end}</span>}
          </span>
          <span className="daybar__name" aria-hidden="true">
            {block.name}
          </span>
        </div>
      ))}
    </div>
  );
}
