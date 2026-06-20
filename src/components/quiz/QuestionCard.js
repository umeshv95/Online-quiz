import React from 'react';

function QuestionCard({ question, selectedAnswer, onAnswerChange }) {
  if (!question) return <p>Loading question...</p>;

  return (
    <div className="question-card">
      <div className="question-text mb-4">
        <h5 className="fw-bold">{question.question}</h5>
      </div>

      <div className="options">
        {question.options.map((option, index) => (
          <div key={index} className="option mb-3">
            <div className="form-check">
              <input
                className="form-check-input"
                type="radio"
                id={`option-${index}`}
                name={`question-${question.id}`}
                checked={selectedAnswer === index}
                onChange={() => onAnswerChange(index)}
              />
              <label className="form-check-label" htmlFor={`option-${index}`}>
                {option}
              </label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default QuestionCard;
