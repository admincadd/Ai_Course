import { useState } from 'react';
import { SYLLABUS_MODULES } from '../data/courseData';
import { Icon } from './Icons';

const ALL_DAY_IDS = SYLLABUS_MODULES.flatMap((mod) => mod.sessions.map((s) => s.day));

export function CourseSyllabus() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [openModules, setOpenModules] = useState(() => ({
    'module-1': true,
    'module-2': true,
    'module-3': true,
  }));
  const [openDays, setOpenDays] = useState(() => new Set([1]));

  const visibleModules =
    activeFilter === 'all'
      ? SYLLABUS_MODULES
      : SYLLABUS_MODULES.filter((mod) => mod.id === activeFilter);

  const toggleModule = (moduleId) => {
    setOpenModules((prev) => ({ ...prev, [moduleId]: !prev[moduleId] }));
  };

  const toggleDay = (day) => {
    setOpenDays((prev) => {
      const next = new Set(prev);
      if (next.has(day)) {
        next.delete(day);
      } else {
        next.add(day);
      }
      return next;
    });
  };

  const expandAll = () => {
    setOpenModules({ 'module-1': true, 'module-2': true, 'module-3': true });
    setOpenDays(new Set(ALL_DAY_IDS));
  };

  const collapseAll = () => {
    setOpenDays(new Set());
  };

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    if (filterId !== 'all') {
      setOpenModules((prev) => ({ ...prev, [filterId]: true }));
    }
  };

  return (
    <section id="syllabus" className="section section--tinted">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Course Syllabus</span>
          <h2 className="section-title">21-session structured curriculum</h2>
          <p className="section-subtitle">
            Select any session to inspect its key topics, hands-on practical exercise, and
            deliverable.
          </p>
        </div>

        <div className="syllabus-controls">
          <div className="module-tabs" role="group" aria-label="Filter syllabus by module">
            <button
              type="button"
              className={`module-tab ${activeFilter === 'all' ? 'is-active' : ''}`}
              aria-pressed={activeFilter === 'all'}
              onClick={() => handleFilterChange('all')}
            >
              All Modules (21 Days)
            </button>
            {SYLLABUS_MODULES.map((mod) => (
              <button
                key={mod.id}
                type="button"
                className={`module-tab ${activeFilter === mod.id ? 'is-active' : ''}`}
                aria-pressed={activeFilter === mod.id}
                onClick={() => handleFilterChange(mod.id)}
              >
                {mod.code} ({mod.dayRange})
              </button>
            ))}
          </div>

          <div className="syllabus-actions">
            <button type="button" className="btn btn--secondary btn--sm" onClick={expandAll}>
              Expand All Days
            </button>
            <button type="button" className="btn btn--secondary btn--sm" onClick={collapseAll}>
              Collapse All
            </button>
          </div>
        </div>

        <div className="modules-stack">
          {visibleModules.map((mod) => {
            const isModuleOpen = Boolean(openModules[mod.id]);
            const moduleBodyId = `syllabus-body-${mod.id}`;

            return (
              <div key={mod.id} className="module-block">
                <button
                  type="button"
                  className="module-block__header"
                  aria-expanded={isModuleOpen}
                  aria-controls={moduleBodyId}
                  onClick={() => toggleModule(mod.id)}
                >
                  <div>
                    <div className="module-block__eyebrow">
                      <span>{mod.code}</span>
                      <span aria-hidden="true">·</span>
                      <span className="module-block__days">{mod.dayRange}</span>
                    </div>
                    <h3 className="module-block__title">
                      {mod.code}: {mod.title}
                    </h3>
                    <p className="module-block__summary">{mod.summary}</p>
                  </div>
                  <Icon
                    name="chevronDown"
                    size={22}
                    className={`module-block__chevron ${isModuleOpen ? 'is-open' : ''}`}
                  />
                </button>

                {isModuleOpen && (
                  <ul id={moduleBodyId} className="session-list">
                    {mod.sessions.map((session) => {
                      const isDayOpen = openDays.has(session.day);
                      const panelId = `session-panel-day-${session.day}`;

                      return (
                        <li key={session.day} className="session-item">
                          <button
                            type="button"
                            className="session-trigger"
                            aria-expanded={isDayOpen}
                            aria-controls={panelId}
                            onClick={() => toggleDay(session.day)}
                          >
                            <span className="session-trigger__main">
                              <span className="session-day-badge">
                                Day {String(session.day).padStart(2, '0')}
                              </span>
                              <span className="session-title">{session.title}</span>
                            </span>

                            <span className="session-trigger__right">
                              <span
                                className="session-deliverable-pill"
                                title={session.deliverable}
                              >
                                {session.deliverable}
                              </span>
                              <Icon
                                name="chevronDown"
                                size={18}
                                className={`session-chevron ${isDayOpen ? 'is-open' : ''}`}
                              />
                            </span>
                          </button>

                          {isDayOpen && (
                            <div id={panelId} className="session-panel">
                              <div className="session-panel__grid">
                                <div>
                                  <h4 className="session-panel__label">Key Topics</h4>
                                  <ul className="session-topics">
                                    {session.topics.map((topic) => (
                                      <li key={topic}>{topic}</li>
                                    ))}
                                  </ul>
                                </div>

                                <div className="session-meta-box">
                                  <div className="session-meta-card">
                                    <h4 className="session-panel__label">Practical Exercise</h4>
                                    <p>{session.exercise}</p>
                                  </div>

                                  <div className="session-meta-card session-meta-card--deliverable">
                                    <h4 className="session-panel__label">Deliverable</h4>
                                    <p>{session.deliverable}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
