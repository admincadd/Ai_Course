import { useState } from 'react';

const COMPARISONS = [
  {
    id: 'email',
    label: 'Business email',
    before: 'Need meeting moved. Tell the team.',
    after:
      'Subject: Request to reschedule [meeting name]\n\nHello team,\n\nCould we move our meeting currently planned for [date and time] to [proposed date and time]? Please let me know whether that works for you.\n\nThank you,\n[Name]',
    note: 'The improved request adds purpose, context, a proposed change, and a clear next step.',
  },
  {
    id: 'analysis',
    label: 'Data analysis',
    before: 'Sales went down. Explain why.',
    after:
      'Review the supplied sales data for [period]. Summarise the observed changes, compare them with [comparison period], and list possible explanations only when supported by the data. Clearly mark missing information; do not infer a cause without evidence.',
    note: 'The structured instruction asks for observable evidence and keeps assumptions separate.',
  },
];

export function BeforeAfterDemo() {
  const [activeId, setActiveId] = useState(COMPARISONS[0].id);
  const comparison = COMPARISONS.find((item) => item.id === activeId);

  return (
    <section id="before-after" className="section experience-section section--tinted">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Small changes, clearer instructions</span>
          <h2 className="section-title">See the Difference Structure Makes</h2>
          <p className="section-subtitle">
            Compare an underspecified request with a more useful version. The examples are
            educational and do not call an AI service.
          </p>
        </div>

        <div className="comparison-switch" role="group" aria-label="Choose a comparison">
          {COMPARISONS.map((item) => (
            <button
              className={`comparison-switch__button${activeId === item.id ? ' is-active' : ''}`}
              key={item.id}
              type="button"
              aria-pressed={activeId === item.id}
              onClick={() => setActiveId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="comparison-grid" aria-live="polite">
          <article className="comparison-card comparison-card--before">
            <span className="experience-kicker">Starting request</span>
            <p>{comparison.before}</p>
          </article>
          <article className="comparison-card comparison-card--after">
            <span className="experience-kicker">Structured version</span>
            <pre>{comparison.after}</pre>
          </article>
        </div>
        <p className="comparison-note">{comparison.note}</p>
      </div>
    </section>
  );
}
