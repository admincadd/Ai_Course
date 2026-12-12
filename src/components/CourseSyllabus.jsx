import { useRef, useState } from 'react';
import { SYLLABUS_MODULES } from '../data/courseData';

export function CourseSyllabus() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabRefs = useRef([]);
  const activeModule = SYLLABUS_MODULES[selectedIndex];

  const handleTabKeyDown = (event, index) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % SYLLABUS_MODULES.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + SYLLABUS_MODULES.length) % SYLLABUS_MODULES.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = SYLLABUS_MODULES.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setSelectedIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section id="syllabus" className="section section--tinted roadmap-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Your AI learning journey</span>
          <h2 className="section-title">A structured 21-session curriculum</h2>
          <p className="section-subtitle">
            Explore the three official modules, including their sessions, exercises and
            expected outputs.
          </p>
        </div>

        <div className="roadmap-tabs" role="group" aria-label="Choose a course module">
          {SYLLABUS_MODULES.map((module, index) => (
            <button
              key={module.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              className={`roadmap-tab${selectedIndex === index ? ' is-active' : ''}`}
              aria-pressed={selectedIndex === index}
              aria-controls="roadmap-panel"
              onClick={() => setSelectedIndex(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              <span className="roadmap-tab__code">{module.code}</span>
              <span className="roadmap-tab__title">{module.title}</span>
              <span className="roadmap-tab__days">{module.dayRange}</span>
            </button>
          ))}
        </div>

        <article
          id="roadmap-panel"
          className="roadmap-panel"
          aria-labelledby={`roadmap-title-${activeModule.id}`}
          tabIndex={0}
        >
          <div className="roadmap-panel__intro">
            <div>
              <span className="roadmap-panel__eyebrow">
                {activeModule.code} · {activeModule.dayRange}
              </span>
              <h3
                className="roadmap-panel__title"
                id={`roadmap-title-${activeModule.id}`}
              >
                {activeModule.title}
              </h3>
              <p className="roadmap-panel__summary">{activeModule.summary}</p>
            </div>
            <span className="roadmap-panel__count">
              {activeModule.sessions.length} sessions
            </span>
          </div>

          <h4 className="roadmap-sessions-heading">Sessions, practice and expected outputs</h4>
          <div className="roadmap-sessions">
            {activeModule.sessions.map((session) => (
              <details className="roadmap-session" key={session.day}>
                <summary className="roadmap-session__summary">
                  <span className="roadmap-session__day">Day {session.day}</span>
                  <span className="roadmap-session__title">{session.title}</span>
                  <span className="roadmap-session__toggle" aria-hidden="true">+</span>
                </summary>
                <div className="roadmap-session__content">
                  <div>
                    <span className="roadmap-session__label">Learning objectives and topics</span>
                    <ul className="roadmap-session__topics">
                      {session.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="roadmap-session__outputs">
                    <div className="roadmap-session__output">
                      <span className="roadmap-session__label">Practical exercise</span>
                      <p>{session.exercise}</p>
                    </div>
                    <div className="roadmap-session__output">
                      <span className="roadmap-session__label">Expected output</span>
                      <p>{session.deliverable}</p>
                    </div>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
