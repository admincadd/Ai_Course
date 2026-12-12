import { useState } from 'react';
import { Icon } from './Icons';

const SAMPLES = [
  {
    id: 'email',
    icon: 'mail',
    category: 'Business communication',
    title: 'A clear follow-up email',
    description:
      'Use audience, purpose, tone, and a defined next step to shape a concise message.',
    preview:
      'Subject: Follow-up on [topic]\n\nHello [name],\n\nI’m following up on [topic]. Could you please share an update by [date]?\n\nThank you,\n[Your name]',
  },
  {
    id: 'research',
    icon: 'searchCheck',
    category: 'Research and verification',
    title: 'An evidence-aware brief',
    description:
      'Organise supplied information while keeping claims, sources, and open questions distinct.',
    preview:
      'Question: [Research question]\n\nKey points\n- [Finding supported by a supplied source]\n\nTo verify\n- [Claim] · [Source to check]\n\nOpen question\n- [Information still needed]',
  },
  {
    id: 'spreadsheet',
    icon: 'barChart',
    category: 'Data analysis',
    title: 'A spreadsheet review checklist',
    description:
      'Describe a formula requirement, then validate the result with test values and spot checks.',
    preview:
      'Before sharing a spreadsheet:\n1. Check blanks, duplicates, and inconsistent formats.\n2. Test formulas with known values.\n3. Confirm labels, units, and chart axes.\n4. Note assumptions and protect sensitive data.',
  },
];

export function ProjectGallery() {
  const [openSample, setOpenSample] = useState(null);

  return (
    <section id="project-gallery" className="section experience-section section--tinted">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Practice examples</span>
          <h2 className="section-title">Don&apos;t Just Learn AI. Create With AI.</h2>
          <p className="section-subtitle">
            Explore sample tasks aligned with the course. These are illustrative examples,
            not student submissions or claims about completed work.
          </p>
        </div>

        <div className="project-grid reveal-stagger-group">
          {SAMPLES.map((sample) => {
            const isOpen = openSample === sample.id;
            const previewId = `project-preview-${sample.id}`;
            return (
              <article className="project-card reveal-stagger-item" key={sample.id}>
                <div className="project-card__top">
                  <span className="project-card__icon">
                    <Icon name={sample.icon} size={22} />
                  </span>
                  <span className="experience-kicker">{sample.category}</span>
                </div>
                <h3>{sample.title}</h3>
                <p>{sample.description}</p>
                <button
                  className="text-button project-card__action"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={previewId}
                  onClick={() => setOpenSample(isOpen ? null : sample.id)}
                >
                  {isOpen ? 'Hide sample' : 'View sample'}
                </button>
                <div
                  className="project-card__preview"
                  id={previewId}
                  hidden={!isOpen}
                >
                  <span className="experience-kicker">Illustrative sample</span>
                  <pre>{sample.preview}</pre>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
