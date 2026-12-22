import './facts-band.css';

const FACTS = [
  { value: '5', label: 'Students per class' },
  { value: '10', label: 'Lessons per course' },
  { value: '1½h', label: 'Every Saturday' },
  { value: 'MOE + IGCSE', label: 'Curriculum aligned' },
] as const;

export function FactsBand() {
  return (
    <section className="facts" aria-label="Key facts">
      <div className="wrap">
        <div className="facts__grid">
          {FACTS.map((item) => (
            <div className="fact" key={item.label}>
              <b data-anim="fact-val">{item.value}</b>
              <span data-anim="fact-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
