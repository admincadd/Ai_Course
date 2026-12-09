import { LEARNING_CATEGORIES } from '../data/courseData';
import { Icon } from './Icons';
import claudeLogo from '../assets/ai-tools/claude-ai.png';
import chatGptLogo from '../assets/ai-tools/chatgpt.png';
import geminiLogo from '../assets/ai-tools/google-gemini.png';

const AI_TOOLS = [
  { name: 'Claude AI', logo: claudeLogo },
  { name: 'ChatGPT', logo: chatGptLogo },
  { name: 'Google Gemini', logo: geminiLogo },
];

export function WhatYouLearn() {
  return (
    <section id="what-you-learn" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">What You&apos;ll Learn</span>
          <h2 className="section-title">Practical AI skills across six core areas</h2>
          <p className="section-subtitle">
            From setting up AI assistants safely to building structured prompts, verified
            documents, presentations, and data reports.
          </p>
        </div>

        <div className="learn-grid">
          {LEARNING_CATEGORIES.map((category) => (
            <article key={category.number} className="learn-card">
              <div className="learn-card__top">
                <span className="learn-card__icon">
                  <Icon name={category.icon} size={22} />
                </span>
                <span className="learn-card__num">{category.number}</span>
              </div>
              <h3 className="learn-card__title">{category.title}</h3>
              <p className="learn-card__desc">{category.description}</p>
            </article>
          ))}
        </div>

        <div className="ai-tools" aria-labelledby="ai-tools-title">
          <div className="ai-tools__header">
            <span className="section-eyebrow">AI Tools</span>
            <h3 className="ai-tools__title" id="ai-tools-title">
              Tools you&apos;ll explore
            </h3>
          </div>
          <ul className="ai-tools__grid">
            {AI_TOOLS.map((tool) => (
              <li className="ai-tool" key={tool.name}>
                <img className="ai-tool__logo" src={tool.logo} alt={tool.name} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
