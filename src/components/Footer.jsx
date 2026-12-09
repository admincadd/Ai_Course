import { COURSE_META, NAV_LINKS, PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from '../data/courseData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandLogo variant="dark" />
            <p className="footer-tagline">{COURSE_META.tagline}</p>
            <p className="footer-course">
              Programme: <strong>{COURSE_META.title}</strong> ({COURSE_META.duration})
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Navigation</h3>
            <ul className="footer-links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Contact &amp; Venue</h3>
            <p className="footer-contact-item">
              {COURSE_META.venueName}
              <br />
              {COURSE_META.venueAddressLine1}
              <br />
              {COURSE_META.venueAddressLine2}
            </p>
            <p className="footer-contact-item">
              Call / WhatsApp:{' '}
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            </p>
            <p className="footer-contact-item">
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 CADD Mantra. All rights reserved.</p>
          <p>
            {COURSE_META.title} · Starting {COURSE_META.startDate} at {COURSE_META.classTime}
          </p>
        </div>
      </div>
    </footer>
  );
}
