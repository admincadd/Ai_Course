import { AUDIENCE_GROUPS } from '../data/courseData';
import { Icon } from './Icons';

export function WhoCanJoin() {
  return (
    <section id="who-can-join" className="section section--tinted">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Who can join?</span>
          <h2 className="section-title">Designed for everyday and professional workflows</h2>
          <p className="section-subtitle">
            Whether you are studying, applying for roles, managing office deliverables, serving
            clients, or running a business, the exercises adapt to your own work context.
          </p>
        </div>

        <div className="audience-grid">
          {AUDIENCE_GROUPS.map((group) => (
            <article key={group.title} className="audience-card">
              <span className="audience-card__icon">
                <Icon name={group.icon} size={20} />
              </span>
              <h3 className="audience-card__title">{group.title}</h3>
              <p className="audience-card__desc">{group.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
