import { lazy, Suspense, useEffect, useRef } from 'react';
import { COURSE_META, WHATSAPP_HREF } from '../data/courseData';
import { Icon } from './Icons';
import { HeroCoreFallback } from './HeroCoreFallback';
import { EnquiryForm } from './EnquiryForm';

const HeroNeuralCore = lazy(() => import('./HeroNeuralCore'));

export function HeroSection() {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const supportsPointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (!hero || !supportsPointer || prefersReducedMotion) return undefined;

    let frameId = 0;
    let pointerX = 0;
    let pointerY = 0;
    const updatePointer = (event) => {
      const bounds = hero.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 10;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 7;
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        hero.style.setProperty('--hero-pointer-x', `${pointerX}px`);
        hero.style.setProperty('--hero-pointer-y', `${pointerY}px`);
        frameId = 0;
      });
    };
    const resetPointer = () => {
      pointerX = 0;
      pointerY = 0;
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        hero.style.setProperty('--hero-pointer-x', '0px');
        hero.style.setProperty('--hero-pointer-y', '0px');
        frameId = 0;
      });
    };

    hero.addEventListener('pointermove', updatePointer, { passive: true });
    hero.addEventListener('pointerleave', resetPointer);
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      hero.removeEventListener('pointermove', updatePointer);
      hero.removeEventListener('pointerleave', resetPointer);
      hero.style.removeProperty('--hero-pointer-x');
      hero.style.removeProperty('--hero-pointer-y');
    };
  }, []);

  return (
    <section id="overview" ref={heroRef} className="hero hero-cinema">
      <div className="hero-cinema__grid" aria-hidden="true">
        <div className="hero-cinema__pointer-glow" />
        <div className="hero-cinema__light-streak" />
      </div>
      <div className="container hero-cinema__layout">
        <div className="hero-cinema__main">
          <div className="hero-cinema__content">
            <div className="hero-cinema__eyebrow">
              <span className="hero-cinema__signal" />
              <span>{COURSE_META.badge}</span>
            </div>

            <h1 className="hero-cinema__title hero-reveal">
              Master AI. Transform the Way You Work.
            </h1>
            <p className="hero-cinema__subheading hero-reveal">
              Build practical AI skills through structured learning, hands-on exercises and
              real-world applications.
            </p>
            <p className="hero-cinema__copy hero-reveal">{COURSE_META.summary}</p>

            <div className="hero-cinema__facts" aria-label="Course key details">
              <div className="hero-cinema__fact">
                <span className="hero-cinema__fact-label">Duration</span>
                <span className="hero-cinema__fact-value">{COURSE_META.duration}</span>
              </div>
              <div className="hero-cinema__fact">
                <span className="hero-cinema__fact-label">Next intake</span>
                <span className="hero-cinema__fact-value">{COURSE_META.startDate}</span>
              </div>
              <div className="hero-cinema__fact">
                <span className="hero-cinema__fact-label">Class time</span>
                <span className="hero-cinema__fact-value">{COURSE_META.classTime}</span>
              </div>
            </div>

            <div className="hero-cinema__actions">
              <a href="#hero-enquiry" className="btn btn--primary">
                <span>Enquire now</span>
                <Icon name="arrowRight" size={18} />
              </a>

              <a href="#syllabus" className="btn btn--secondary">
                <span>Explore course</span>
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
            </div>
          </div>

          <div
            className="hero-cinema__stage parallax-visual"
            role="img"
            aria-label="Animated 3D model preview"
          >
            <div className="hero-cinema__stage-glow" />
            <div className="hero-cinema__orbit hero-cinema__orbit--outer" />
            <div className="hero-cinema__orbit hero-cinema__orbit--inner" />
            <Suspense fallback={<HeroCoreFallback />}>
              <HeroNeuralCore />
            </Suspense>

          </div>
        </div>

        <EnquiryForm inline />
      </div>
      <a className="hero-cinema__scroll" href="#highlights">
        <span>Scroll to explore</span>
        <span className="hero-cinema__scroll-line" />
      </a>
    </section>
  );
}
