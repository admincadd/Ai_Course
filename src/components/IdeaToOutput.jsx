import { Icon } from './Icons';

const STEPS = [
  {
    number: '01',
    icon: 'graduationCap',
    title: 'Human idea',
    description: '“I need to compare a few options for a team purchase.”',
  },
  {
    number: '02',
    icon: 'sliders',
    title: 'Structured instructions',
    description: 'Define criteria, context, constraints, and the format for comparison.',
  },
  {
    number: '03',
    icon: 'cpu',
    title: 'AI processing',
    description: 'Ask the assistant to organise only the information you provide.',
  },
  {
    number: '04',
    icon: 'check',
    title: 'Reviewed output',
    description: 'Check the comparison, flag missing details, and decide what to verify.',
  },
];

export function IdeaToOutput() {
  return (
    <section id="idea-to-output" className="section experience-section workflow-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">From question to useful work</span>
          <h2 className="section-title">A Human Idea Becomes a Better AI Workflow</h2>
          <p className="section-subtitle">
            Clear instructions guide the task; people still review the result before using it.
          </p>
        </div>

        <ol className="workflow-grid reveal-stagger-group">
          {STEPS.map((step) => (
            <li className="workflow-step reveal-stagger-item" key={step.number}>
              <span className="workflow-step__number">{step.number}</span>
              <span className="workflow-step__icon" aria-hidden="true">
                <Icon name={step.icon} size={24} />
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
        <p className="workflow-note">
          Example workflow for learning purposes; always verify AI output against the
          information and sources relevant to your task.
        </p>
      </div>
    </section>
  );
}
