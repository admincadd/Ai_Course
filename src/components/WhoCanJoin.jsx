import { AUDIENCE_GROUPS } from '../data/courseData';
import entrepreneursImage from '../assets/audience/entrepreneurs.jpg';
import freelancingImage from '../assets/audience/freelancing.jpg';
import jobSeekersImage from '../assets/audience/job-seekers.jpg';
import studentsImage from '../assets/audience/students.jpg';
import workingProfessionalImage from '../assets/audience/working-professional.jpg';

const AUDIENCE_IMAGES = {
  Students: studentsImage,
  'Job seekers': jobSeekersImage,
  'Working professionals': workingProfessionalImage,
  Freelancers: freelancingImage,
  Entrepreneurs: entrepreneursImage,
};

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
              <img
                className="audience-card__image"
                src={AUDIENCE_IMAGES[group.title]}
                alt=""
                width="72"
                height="72"
                loading="lazy"
                decoding="async"
              />
              <h3 className="audience-card__title">{group.title}</h3>
              <p className="audience-card__desc">{group.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
