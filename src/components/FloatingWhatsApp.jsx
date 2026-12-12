import { useLayoutEffect, useRef, useState } from 'react';
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from '../data/courseData';

export function FloatingWhatsApp() {
  const callRef = useRef(null);
  const whatsappRef = useRef(null);
  const [overlapsForm, setOverlapsForm] = useState({
    call: true,
    whatsapp: true,
  });

  useLayoutEffect(() => {
    const formZones = document.querySelectorAll('.hero-enquiry');
    const buttons = [
      { key: 'call', element: callRef.current },
      { key: 'whatsapp', element: whatsappRef.current },
    ].filter((button) => button.element);
    if (!buttons.length || !formZones.length) {
      setOverlapsForm({ call: false, whatsapp: false });
      return undefined;
    }

    let frameId = 0;
    const checkOverlap = () => {
      setOverlapsForm((current) => {
        const next = { ...current };
        buttons.forEach(({ key, element }) => {
          const buttonRect = element.getBoundingClientRect();
          const clearance = 4;
          next[key] = Array.from(formZones).some((zone) => {
            const zoneRect = zone.getBoundingClientRect();
            return (
              buttonRect.width > 0 &&
              buttonRect.height > 0 &&
              buttonRect.left - clearance < zoneRect.right &&
              buttonRect.right + clearance > zoneRect.left &&
              buttonRect.top - clearance < zoneRect.bottom &&
              buttonRect.bottom + clearance > zoneRect.top
            );
          });
        });
        return current.call === next.call && current.whatsapp === next.whatsapp
          ? current
          : next;
      });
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
      buttons.forEach(({ element }) => resizeObserver.observe(element));
      formZones.forEach((zone) => resizeObserver.observe(zone));
    }

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className="floating-contact-actions">
      <a
        ref={callRef}
        href={PHONE_HREF}
        className="floating-contact floating-contact--call"
        data-overlaps-form={overlapsForm.call}
        aria-hidden={overlapsForm.call}
        inert={overlapsForm.call}
        aria-label={`Call CADD Mantra at ${PHONE_DISPLAY}`}
        title={`Call ${PHONE_DISPLAY}`}
      >
        <img
          className="floating-contact__icon"
          src={`${import.meta.env.BASE_URL}contact-icons/call.png`}
          alt=""
          width="42"
          height="42"
          decoding="async"
        />
        <span className="floating-contact__label">Call us</span>
      </a>
      <a
        ref={whatsappRef}
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-contact floating-contact--whatsapp"
        data-overlaps-form={overlapsForm.whatsapp}
        aria-hidden={overlapsForm.whatsapp}
        inert={overlapsForm.whatsapp}
        aria-label="Enquire on WhatsApp"
        title="Enquire on WhatsApp"
      >
        <img
          className="floating-contact__icon"
          src={`${import.meta.env.BASE_URL}contact-icons/whatsapp.png`}
          alt=""
          width="42"
          height="42"
          decoding="async"
        />
        <span className="floating-contact__label">WhatsApp</span>
      </a>
    </div>
  );
}
