import { useState } from 'react';
import { FAQ_ITEMS } from '../data/courseData';
import { Icon } from './Icons';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleIndex = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section id="faq" className="section section--tinted">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Frequently asked questions</span>
          <h2 className="section-title">Common questions about the programme</h2>
          <p className="section-subtitle">
            For batch fees, seat availability, or personalised guidance, please contact the CADD
            Mantra Hazratganj centre directly.
          </p>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-answer-${idx}`;

            return (
              <div key={item.question} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleIndex(idx)}
                >
                  <span className="faq-question">{item.question}</span>
                  <Icon
                    name="chevronDown"
                    size={20}
                    className={`session-chevron ${isOpen ? 'is-open' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div id={panelId} className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
