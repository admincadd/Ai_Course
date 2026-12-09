import { useState } from 'react';
import { PHONE_HREF, WHATSAPP_HREF } from '../data/courseData';
import { EnquiryForm } from './EnquiryForm';
import { Icon } from './Icons';

export function AdmissionCta() {
  const [formOpen, setFormOpen] = useState(false);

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
            <button
              type="button"
              className="btn btn--ghost-light"
              onClick={() => setFormOpen(true)}
            >
              <span>Open Enquiry Form</span>
              <Icon name="arrowRight" size={18} />
            </button>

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
      <EnquiryForm open={formOpen} onClose={() => setFormOpen(false)} />
    </section>
  );
}
