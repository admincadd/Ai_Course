import { PHONE_HREF, WHATSAPP_HREF } from '../data/courseData';
import { Icon } from './Icons';

export function AdmissionCta() {
  return (
    <section id="admission" className="cta-banner">
      <div className="container">
        <div className="cta-banner__box">
          <div>
            <span className="cta-banner__eyebrow">Admissions Open</span>
            <h2 className="cta-banner__title">Start Building Your AI Skills</h2>
            <p className="cta-banner__text">
              Learn practical AI skills and apply them to everyday and professional work.
            </p>
          </div>

          <div className="cta-banner__actions">
            <a href="#hero-enquiry" className="btn btn--ghost-light">
              <span>Open Enquiry Form</span>
              <Icon name="arrowRight" size={18} />
            </a>

            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              <Icon name="whatsapp" size={18} />
              <span>Enquire on WhatsApp</span>
            </a>

            <a href={PHONE_HREF} className="btn btn--ghost-light">
              <Icon name="phone" size={18} />
              <span>Call for Admission Details</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
