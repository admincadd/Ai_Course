import { useLayoutEffect, useRef, useState } from 'react';
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from '../data/courseData';
import { Icon } from './Icons';

export function FloatingWhatsApp() {
  const actionsRef = useRef(null);
  const [overlapsContent, setOverlapsContent] = useState(true);

  useLayoutEffect(() => {
    const actions = actionsRef.current;
    const protectedZones = document.querySelectorAll(
      '.hero-enquiry, .hero-cinema__stage'
    );
    if (!actions || !protectedZones.length) {
      setOverlapsContent(false);
      return undefined;
    }

    let frameId = 0;
    const checkOverlap = () => {
      const actionsRect = actions.getBoundingClientRect();
      const overlaps = Array.from(protectedZones).some((zone) => {
        const zoneRect = zone.getBoundingClientRect();
        return (
          actionsRect.width > 0 &&
          actionsRect.height > 0 &&
          actionsRect.left < zoneRect.right &&
          actionsRect.right > zoneRect.left &&
          actionsRect.top < zoneRect.bottom &&
          actionsRect.bottom > zoneRect.top
        );
      });
      setOverlapsContent((current) => (current === overlaps ? current : overlaps));
    };

    const scheduleCheck = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        checkOverlap();
      });
    };

    checkOverlap();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck);

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleCheck);
      resizeObserver.observe(actions);
      protectedZones.forEach((zone) => resizeObserver.observe(zone));
    }

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={actionsRef}
      className="floating-contact-actions"
      data-overlaps-content={overlapsContent}
      aria-hidden={overlapsContent}
      inert={overlapsContent}
    >
      <a
        href={PHONE_HREF}
        className="floating-contact floating-contact--call"
        aria-label={`Call CADD Mantra at ${PHONE_DISPLAY}`}
        title={`Call ${PHONE_DISPLAY}`}
      >
        <span className="floating-contact__icon">
          <Icon name="phone" size={21} />
        </span>
        <span className="floating-contact__label">Call us</span>
      </a>
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-contact floating-contact--whatsapp"
        aria-label="Enquire on WhatsApp"
        title="Enquire on WhatsApp"
      >
        <span className="floating-contact__icon">
          <Icon name="whatsapp" size={22} />
        </span>
        <span className="floating-contact__label">WhatsApp</span>
      </a>
    </div>
  );
}
