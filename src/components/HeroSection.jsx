import { lazy, Suspense } from 'react';
import { COURSE_META, WHATSAPP_HREF } from '../data/courseData';
import { Icon } from './Icons';
import { HeroCoreFallback } from './HeroCoreFallback';

const HeroNeuralCore = lazy(() => import('./HeroNeuralCore'));

export function HeroSection() {
  return (
    <section id="overview" className="hero hero-cinema">
      <div className="hero-cinema__grid" aria-hidden="true" />
      <div className="container hero-cinema__layout">
        <div className="hero-cinema__content">
          <div className="hero-cinema__eyebrow">
            <span className="hero-cinema__signal" />
            <span>{COURSE_META.badge}</span>
            <span className="hero-cinema__eyebrow-divider" />
            <span>ENTER THE WORLD OF APPLIED AI</span>
          </div>

          <h1 className="hero-cinema__title hero-reveal">{COURSE_META.title}</h1>
          <p className="hero-cinema__subheading hero-reveal">{COURSE_META.subheading}</p>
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
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              <Icon name="whatsapp" size={18} />
              <span>Enquire on WhatsApp</span>
            </a>

            <a href="#syllabus" className="btn btn--secondary">
              <span>Explore Syllabus</span>
              <Icon name="arrowRight" size={18} />
            </a>
          </div>
        </div>

          <div className="hero-cinema__stage parallax-visual" role="img" aria-label="Animated 3D neural AI core">
          <div className="hero-cinema__stage-glow" />
          <div className="hero-cinema__orbit hero-cinema__orbit--outer" />
          <div className="hero-cinema__orbit hero-cinema__orbit--inner" />
          <Suspense fallback={<HeroCoreFallback />}>
            <HeroNeuralCore />
          </Suspense>

          <div className="hero-cinema__telemetry hero-cinema__telemetry--top">
            <span className="hero-cinema__telemetry-dot" />
            <span>NEURAL CORE</span>
            <span className="hero-cinema__telemetry-value">ONLINE</span>
          </div>
          <div className="hero-cinema__telemetry hero-cinema__telemetry--side">
            <span className="hero-cinema__telemetry-index">01</span>
            <span>HUMAN<br />INTELLIGENCE</span>
            <span className="hero-cinema__telemetry-line" />
            <span>×</span>
            <span className="hero-cinema__telemetry-index">AI</span>
            <span>APPLIED<br />KNOWLEDGE</span>
          </div>
          <div className="hero-cinema__telemetry hero-cinema__telemetry--bottom">
            <span>21 SESSIONS</span>
            <span className="hero-cinema__telemetry-separator">/</span>
            <span>REAL-WORLD PRACTICE</span>
          </div>
        </div>
      </div>
      <a className="hero-cinema__scroll" href="#highlights">
        <span>SCROLL TO EXPLORE</span>
        <span className="hero-cinema__scroll-line" />
      </a>
    </section>
  );
}
