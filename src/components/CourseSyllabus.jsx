import { SYLLABUS_OVERVIEW } from '../data/syllabusOverview';

export function CourseSyllabus() {
  return (
    <section id="syllabus" className="section section--tinted">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Course Syllabus</span>
          <h2 className="section-title">21-session structured curriculum</h2>
        </div>

        <div className="syllabus-overview-grid">
          {SYLLABUS_OVERVIEW.map((mod) => (
            <article key={mod.id} className="syllabus-overview-card">
              <span className="syllabus-overview-card__code">{mod.code}</span>
              <h3 className="syllabus-overview-card__title">{mod.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
