import { COURSE_HIGHLIGHTS } from '../data/courseData';

export function CourseHighlights() {
  return (
    <section id="highlights" className="highlights-section" aria-label="Course highlights">
      <div className="container">
        <div className="highlights-grid">
          {COURSE_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="highlight-card">
              <span className="highlight-card__value">{item.value}</span>
              <h2 className="highlight-card__title">{item.label}</h2>
              <p className="highlight-card__detail">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
