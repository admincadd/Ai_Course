import { COURSE_META, PHONE_DISPLAY, PHONE_HREF } from '../data/courseData';
import { Icon } from './Icons';

export function VenueAndInfo() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Course Information &amp; Venue</span>
          <h2 className="section-title">Batch schedule and training centre</h2>
          <p className="section-subtitle">
            Classes are conducted at the CADD Mantra training centre in Hazratganj, Lucknow.
          </p>
        </div>

        <div className="info-grid">
          <div className="info-card">
            <h3 className="info-card__heading">
              <Icon name="calendar" size={20} />
              <span>Batch Schedule</span>
            </h3>

            <dl className="info-list">
              <div className="info-row">
                <dt className="info-row__label">Programme</dt>
                <dd className="info-row__value">{COURSE_META.title}</dd>
              </div>
              <div className="info-row">
                <dt className="info-row__label">Starting Date</dt>
                <dd className="info-row__value">{COURSE_META.startDate}</dd>
              </div>
              <div className="info-row">
                <dt className="info-row__label">Class Time</dt>
                <dd className="info-row__value">{COURSE_META.classTime}</dd>
              </div>
              <div className="info-row">
                <dt className="info-row__label">Duration</dt>
                <dd className="info-row__value">{COURSE_META.duration}</dd>
              </div>
            </dl>
          </div>

          <div className="info-card">
            <h3 className="info-card__heading">
              <Icon name="mapPin" size={20} />
              <span>Training Centre Venue</span>
            </h3>

            <address className="venue-address">
              <strong>{COURSE_META.venueName}</strong>
              {COURSE_META.venueAddressLine1}
              <br />
              {COURSE_META.venueAddressLine2}
            </address>

            <div className="venue-contact-links">
              <a href={PHONE_HREF} className="venue-contact-link">
                <Icon name="phone" size={18} />
                <span>{PHONE_DISPLAY}</span>
              </a>

              <a
                href={`https://${COURSE_META.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="venue-contact-link"
              >
                <Icon name="globe" size={18} />
                <span>{COURSE_META.website}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
