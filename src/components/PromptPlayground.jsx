import { useState } from 'react';

const EXAMPLES = [
  {
    id: 'business-email',
    label: 'Business email',
    parts: {
      role: 'You are a clear, professional business communication assistant.',
      task: 'Draft a concise email asking to reschedule a project check-in.',
      context:
        'The check-in is currently planned for Tuesday at 11:00 AM. Thursday afternoon may work, but the new time is not confirmed.',
      constraints:
        'Keep the tone warm and professional. Do not invent a confirmed time. Ask recipients to share their availability.',
      format: 'Provide a subject line, a short email, and a courteous sign-off.',
    },
    sample:
      'Subject: Request to reschedule our project check-in\n\nHello team,\n\nCould we move our project check-in, currently planned for Tuesday at 11:00 AM, to Thursday afternoon? The new time is not confirmed yet, so please share your availability.\n\nThank you,\n[Name]',
  },
  {
    id: 'study-plan',
    label: 'Study planning',
    parts: {
      role: 'You are a supportive study-planning assistant.',
      task: 'Create a two-week revision plan for the supplied topic list.',
      context:
        'The learner can study for 45 minutes each weekday and wants time for recall practice and review.',
      constraints:
        'Use only the supplied topics. Keep each session within 45 minutes and leave one flexible review slot.',
      format: 'Return a day-by-day table with topic, activity, and a short self-check.',
    },
    sample:
      'Illustrative structure:\n\n| Day | Topic | Activity | Self-check |\n| --- | --- | --- | --- |\n| 1 | [Supplied topic] | Review notes, then recall key ideas | Explain the topic without notes |\n| 2 | [Supplied topic] | Answer practice questions | Check answers against course material |\n| … | … | … | … |\n\nThe actual schedule should use the learner’s supplied topic list.',
  },
  {
    id: 'research-brief',
    label: 'Research brief',
    parts: {
      role: 'You are a careful research assistant who distinguishes evidence from assumptions.',
      task: 'Organise the supplied notes into a short research brief.',
      context:
        'The brief is for a general audience and should answer the question provided by the learner.',
      constraints:
        'Do not add unsupported facts or fabricate citations. Mark missing evidence and preserve source details exactly as supplied.',
      format: 'Use headings for question, key points, evidence to verify, and open questions.',
    },
    sample:
      'Research question: [Supplied question]\n\nKey points\n- [Point supported by supplied notes]\n\nEvidence to verify\n- [Claim] — check against: [source supplied by learner]\n\nOpen questions\n- [Information still needed]\n\nNo outside facts or citations have been added to this illustrative sample.',
  },
];

const PART_FIELDS = [
  { key: 'role', label: '1. Role' },
  { key: 'task', label: '2. Task' },
  { key: 'context', label: '3. Context' },
  { key: 'constraints', label: '4. Constraints' },
  { key: 'format', label: '5. Output format' },
];

function assemblePrompt(parts) {
  return PART_FIELDS.map(({ key, label }) => `${label.replace(/^\d+\.\s/, '')}: ${parts[key]}`)
    .join('\n\n');
}

export function PromptPlayground() {
  const [exampleId, setExampleId] = useState(EXAMPLES[0].id);
  const [parts, setParts] = useState(EXAMPLES[0].parts);
  const [copyStatus, setCopyStatus] = useState('');
  const example = EXAMPLES.find((item) => item.id === exampleId);
  const prompt = assemblePrompt(parts);

  const chooseExample = (nextExample) => {
    setExampleId(nextExample.id);
    setParts(nextExample.parts);
    setCopyStatus('');
  };

  const resetExample = () => {
    setParts(example.parts);
    setCopyStatus('');
  };

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopyStatus('Prompt copied to clipboard.');
    } catch {
      setCopyStatus('Copy failed. Select the prompt text and copy it manually.');
    }
  };

  return (
    <section id="prompt-playground" className="section experience-section prompt-lab">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Try a prompt structure</span>
          <h2 className="section-title">Experience the Power of Better Prompts</h2>
          <p className="section-subtitle">
            Edit each part, assemble a clearer instruction, and see an illustrative sample.
            This local demo does not connect to an AI service.
          </p>
        </div>

        <div className="prompt-lab__layout">
          <div className="prompt-lab__editor">
            <div className="prompt-lab__examples" role="group" aria-label="Prompt examples">
              {EXAMPLES.map((item) => (
                <button
                  className={`prompt-example${exampleId === item.id ? ' is-active' : ''}`}
                  key={item.id}
                  type="button"
                  aria-pressed={exampleId === item.id}
                  onClick={() => chooseExample(item)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="prompt-lab__fields">
              {PART_FIELDS.map(({ key, label }) => (
                <label className="prompt-field" key={key}>
                  <span>{label}</span>
                  <textarea
                    rows="2"
                    value={parts[key]}
                    onChange={(event) => {
                      setParts((current) => ({ ...current, [key]: event.target.value }));
                      setCopyStatus('');
                    }}
                  />
                </label>
              ))}
            </div>

            <button className="btn btn--secondary prompt-lab__reset" type="button" onClick={resetExample}>
              Reset example
            </button>
          </div>

          <div className="prompt-lab__results">
            <article className="prompt-preview">
              <div className="prompt-preview__header">
                <div>
                  <span className="experience-kicker">Your instruction</span>
                  <h3>Assembled prompt</h3>
                </div>
                <button className="text-button" type="button" onClick={copyPrompt}>
                  Copy prompt
                </button>
              </div>
              <pre className="prompt-preview__text">{prompt}</pre>
              <p className="experience-status" role="status" aria-live="polite">
                {copyStatus}
              </p>
            </article>

            <article className="sample-output">
              <div className="sample-output__heading">
                <span className="experience-kicker">Illustrative sample · not AI-generated</span>
                <h3>Example output</h3>
              </div>
              <pre className="sample-output__text">{example.sample}</pre>
              <p className="sample-output__note">
                This fixed example will not change when you edit the prompt.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
