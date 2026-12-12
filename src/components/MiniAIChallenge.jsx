import { useState } from 'react';

const QUESTIONS = [
  {
    question: 'Which instruction is most useful when drafting a professional email?',
    options: [
      '“Write something good.”',
      '“Draft a concise follow-up email for a project update; use a polite tone and ask for a reply by [date].”',
      '“Use AI to do my work.”',
    ],
    answer: 1,
    explanation:
      'A useful instruction gives the task, context, tone, and a clear next step without inventing missing details.',
  },
  {
    question: 'What should you do with an important factual claim in an AI response?',
    options: [
      'Treat it as correct if it sounds confident.',
      'Copy it into the final document immediately.',
      'Check it against reliable, relevant sources.',
    ],
    answer: 2,
    explanation:
      'AI output can be inaccurate. Verify important claims using reliable sources before relying on them.',
  },
  {
    question: 'Which information should you avoid entering into an AI tool unless authorised?',
    options: [
      'Publicly available general questions.',
      'Sensitive personal or confidential workplace data.',
      'A request to format a generic checklist.',
    ],
    answer: 1,
    explanation:
      'Protect personal and confidential information, and follow the tool’s data controls and your organisation’s policies.',
  },
];

export function MiniAIChallenge() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const isComplete = questionIndex >= QUESTIONS.length;
  const question = QUESTIONS[questionIndex];

  const selectAnswer = (optionIndex) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(optionIndex);
    if (optionIndex === question.answer) setScore((current) => current + 1);
  };

  const continueChallenge = () => {
    setQuestionIndex((current) => current + 1);
    setSelectedAnswer(null);
  };

  const restartChallenge = () => {
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
  };

  return (
    <section id="mini-challenge" className="section experience-section challenge-section">
      <div className="container challenge-container">
        <div className="section-header">
          <span className="section-eyebrow">Quick practice</span>
          <h2 className="section-title">Take the Mini AI Challenge</h2>
          <p className="section-subtitle">
            Check a few practical habits. This is a learning activity, not an official
            assessment or certification.
          </p>
        </div>

        <div className="challenge-card">
          {isComplete ? (
            <div className="challenge-result" role="status" aria-live="polite">
              <span className="challenge-result__score">{score}/{QUESTIONS.length}</span>
              <h3>Challenge complete</h3>
              <p>
                You answered {score} of {QUESTIONS.length} questions correctly. Use the
                explanations as reminders for writing and reviewing prompts.
              </p>
              <button className="btn btn--primary" type="button" onClick={restartChallenge}>
                Try again
              </button>
            </div>
          ) : (
            <>
              <div className="challenge-card__meta">
                <span>Question {questionIndex + 1} of {QUESTIONS.length}</span>
                <span>Score: {score}</span>
              </div>
              <h3 className="challenge-card__question">{question.question}</h3>
              <div className="challenge-options" role="group" aria-label="Answer choices">
                {question.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = index === question.answer;
                  let className = 'challenge-option';
                  if (selectedAnswer !== null && isCorrect) className += ' is-correct';
                  else if (isSelected) className += ' is-incorrect';
                  return (
                    <button
                      className={className}
                      key={option}
                      type="button"
                      aria-pressed={isSelected}
                      disabled={selectedAnswer !== null}
                      onClick={() => selectAnswer(index)}
                    >
                      <span className="challenge-option__letter">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>
              {selectedAnswer !== null && (
                <div className="challenge-feedback" role="status" aria-live="polite">
                  <p>
                    {selectedAnswer === question.answer ? 'That’s right.' : 'Not quite.'}{' '}
                    {question.explanation}
                  </p>
                  <button
                    className="btn btn--primary"
                    type="button"
                    onClick={continueChallenge}
                  >
                    {questionIndex === QUESTIONS.length - 1 ? 'See results' : 'Next question'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
