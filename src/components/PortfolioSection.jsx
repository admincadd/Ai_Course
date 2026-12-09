import portfolioHologramImg from '../assets/portfolio-hologram-3d.jpg';
import { PORTFOLIO_OUTCOMES } from '../data/courseData';

export function PortfolioSection() {
  return (
    <section id="portfolio" className="section portfolio-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Practical Learning &amp; Portfolio</span>
          <h2 className="section-title">Tangible deliverables built across 21 sessions</h2>
          <p className="section-subtitle">
            Each module culminates in structured portfolio items and a final five-minute capstone
            presentation evaluated against the published rubric.
          </p>
        </div>

        <figure className="portfolio-scene parallax-visual reveal-block">
          <img
            src={portfolioHologramImg}
            alt="Holographic charts, a research document, and a spreadsheet representing practical course deliverables"
            loading="lazy"
            width="1100"
            height="550"
          />
          <figcaption>IDEAS BECOME WORKING DELIVERABLES</figcaption>
        </figure>

        <div className="portfolio-grid">
          {PORTFOLIO_OUTCOMES.map((item, index) => {
            const isLast = index === PORTFOLIO_OUTCOMES.length - 1;
            return (
              <article
                key={item.title}
                className={`portfolio-card ${isLast ? 'portfolio-card--wide' : ''}`}
              >
                <span className="portfolio-card__tag">{item.tag}</span>
                <h3 className="portfolio-card__title">{item.title}</h3>
                <p className="portfolio-card__desc">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
