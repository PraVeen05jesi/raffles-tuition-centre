import { useState, type FormEvent } from 'react';
import { MapFragmentMark } from './marks/MapFragmentMark';
import { SITE_FACTS } from '../data/siteFacts';
import './enquiry.css';

const LEVEL_OPTIONS = [
  'Primary (MOE Tamil)',
  'Secondary (O-Level / IGCSE)',
  'Junior College (A-Level / IB)',
  'Not sure yet',
] as const;

type SubmitStatus = 'idle' | 'submitting' | 'sent' | 'error';

function encodeFormData(data: Record<string, string>): string {
  return Object.entries(data)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join('&');
}

export function Enquiry() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [level, setLevel] = useState<string>(LEVEL_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [botField, setBotField] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encodeFormData({
          'form-name': 'enquiry',
          name,
          contact,
          level,
          message,
          'bot-field': botField,
        }),
      });

      if (!response.ok) {
        throw new Error(`Enquiry submission failed with status ${response.status}`);
      }

      setName('');
      setContact('');
      setLevel(LEVEL_OPTIONS[0]);
      setMessage('');
      setBotField('');
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <footer id="contact" className="close">
      <div className="wrap">
        <div className="close__grid">
          <div>
            <div data-anim="close-head">
              <p className="eyebrow close__eyebrow">Visit us</p>
              <h2>Come and see a Saturday class.</h2>
              <p className="close__lede">
                Tell us your child’s level and the exam they are preparing for, and we will reply with the class that fits.
              </p>
            </div>

            <form
              className="close__form"
              name="enquiry"
              method="post"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              data-anim="close-form"
            >
              {/* AUDIT #10: Every field keeps a permanent visible label bound with for/id. Keep this comment; do not swap labels for placeholders. */}
              <input type="hidden" name="form-name" value="enquiry" />
              <p className="sr">
                <label htmlFor="a-bot">
                  Leave this field empty
                  <input
                    id="a-bot"
                    name="bot-field"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={botField}
                    onChange={(e) => setBotField(e.target.value)}
                  />
                </label>
              </p>

              <div className="field">
                <label htmlFor="a-name">Parent’s name</label>
                <input
                  id="a-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                />
              </div>

              <div className="field">
                <label htmlFor="a-phone">Phone or email</label>
                <input
                  id="a-phone"
                  name="contact"
                  type="text"
                  autoComplete="tel"
                  required
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                />
              </div>

              <div className="field field--full">
                <label htmlFor="a-level">Child’s level</label>
                <select
                  id="a-level"
                  name="level"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                >
                  {LEVEL_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field field--full">
                <label htmlFor="a-msg">What would you like to ask?</label>
                <textarea
                  id="a-msg"
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                />
              </div>

              <button
                className="close__submit"
                type="submit"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Sending…' : 'Send enquiry'}
              </button>

              <p className="close__status" role="status" aria-live="polite">
                {status === 'sent' && 'Enquiry sent. We will reply shortly.'}
                {status === 'error' && (
                  <>
                    Could not send the form right now. Please email{' '}
                    <a href="mailto:hello@rafflestuition.sg">hello@rafflestuition.sg</a>{' '}
                    or call <a href="tel:+6590012345">+65 9001 2345</a>.
                  </>
                )}
              </p>

              <p className="close__privacy">
                {SITE_FACTS.privacyConsentText}
                <a href={SITE_FACTS.privacyPolicyUrl}>{SITE_FACTS.privacyPolicyLabel}</a>.
              </p>
            </form>
          </div>

          <div className="close__addresses">
            <address className="addr">
              <p className="addr__label">Campus</p>
              <div className="addr__map">
                <MapFragmentMark />
                <span className="addr__leader" aria-hidden="true" />
                <p className="addr__body">
                  7 Hindoo Road
                  <br />
                  Singapore 209108
                </p>
              </div>
            </address>

            <address className="addr">
              <p className="addr__label">Contact</p>
              <p className="addr__body">
                {/* AUDIT #1: The live site displays +65 9001 2345 but its own link dials a different number. Display kept, tel:+6590012345 used. Keep this comment; do not change either value. */}
                <a href="tel:+6590012345">+65 9001 2345</a>
                <br />
                {/* AUDIT #4: hello@rafflestuition.sg is the only real address; info@email.com and info@website.com are theme placeholders. Keep this comment; the placeholder addresses must not appear anywhere. */}
                <a href="mailto:hello@rafflestuition.sg">hello@rafflestuition.sg</a>
              </p>
            </address>

            <address className="addr">
              <p className="addr__label">Classes</p>
              <p className="addr__body">Saturdays, 10:00 – 17:00</p>
            </address>
          </div>
        </div>

        <div className="legal">
          <p>Raffles Tuition Pte Ltd © 2026. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
