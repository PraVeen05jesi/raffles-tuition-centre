import './pay-plan.css';

export function PayPlan() {
  return (
    <div
      className="payplan"
      role="img"
      aria-label="Payment plan: Month 1 paid at enrolment, Month 2 paid monthly, Month 3 paid monthly, then stop at any time with 1 week’s notice."
      data-anim="payplan"
    >
      <div className="payplan__mo payplan__mo--paid" data-anim="payplan-mo">
        <span className="payplan__label" aria-hidden="true">Month 1</span>
        <span className="payplan__sub" aria-hidden="true">At enrolment</span>
      </div>

      <div className="payplan__mo payplan__mo--second" data-anim="payplan-mo">
        <span className="payplan__label" aria-hidden="true">Month 2</span>
        <span className="payplan__sub" aria-hidden="true">Monthly</span>
      </div>

      <div className="payplan__mo payplan__mo--third payplan__mo--last" data-anim="payplan-mo">
        <span className="payplan__label" aria-hidden="true">Month 3</span>
        <span className="payplan__sub" aria-hidden="true">Monthly</span>
      </div>

      <div className="payplan__connector" aria-hidden="true">
        <span className="payplan__dash" data-anim="payplan-dash" />
      </div>

      <div className="payplan__stop" data-anim="payplan-stop">
        <span className="payplan__label" aria-hidden="true">Stop</span>
        <span className="payplan__sub" aria-hidden="true">1 week’s notice</span>
      </div>
    </div>
  );
}
