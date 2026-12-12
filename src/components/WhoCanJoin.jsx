import { AUDIENCE_GROUPS } from '../data/courseData';
import entrepreneursImage from '../assets/audience/entrepreneurs.jpg';
import freelancingImage from '../assets/audience/freelancing.jpg';
import jobSeekersImage from '../assets/audience/job-seekers.png';
import studentsImage from '../assets/audience/students.png';
import workingProfessionalImage from '../assets/audience/working-professional.jpg';

const AUDIENCE_IMAGES = {
  Students: { src: studentsImage, className: 'audience-card__image--cutout' },
  'Job seekers': { src: jobSeekersImage, className: 'audience-card__image--cutout' },
  'Working professionals': { src: workingProfessionalImage, className: '' },
  Freelancers: { src: freelancingImage, className: '' },
  Entrepreneurs: { src: entrepreneursImage, className: '' },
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
          {AUDIENCE_GROUPS.map((group) => {
            const image = AUDIENCE_IMAGES[group.title];
            return (
              <article key={group.title} className="audience-card">
                <img
                  className={`audience-card__image ${image.className}`}
                  src={image.src}
                  alt=""
                  width="112"
                  height="112"
                  loading="lazy"
                  decoding="async"
                />
                <h3 className="audience-card__title">{group.title}</h3>
                <p className="audience-card__desc">{group.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
