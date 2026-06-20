import React, { useState, useEffect } from 'react';
import './QuestionTimer.css';

/**
 * Question Timer Component
 * Displays a countdown timer for each question with visual indicators
 * - Normal: Green (60-31 seconds)
 * - Warning: Orange (30-11 seconds)
 * - Critical: Red (10-0 seconds)
 * - Auto-advances to next question when time expires
 */
function QuestionTimer({ 
  duration = 60, 
  onTimeUp = () => {}, 
  onTick = () => {},
  questionNumber = 1,
  totalQuestions = 10,
  paused = false 
}) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Reset timer when duration changes (new question)
    setTimeLeft(duration);
    setIsAnimating(true);
  }, [duration, questionNumber]);

  useEffect(() => {
    if (paused) return;

    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const newTime = prev - 1;
        onTick(newTime);
        
        if (newTime <= 0) {
          clearInterval(timer);
          onTimeUp();
        }
        
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onTimeUp, onTick, paused]);

  // Determine status based on time remaining
  const getStatus = () => {
    if (timeLeft >= 31) return 'normal';
    if (timeLeft >= 11) return 'warning';
    return 'critical';
  };

  const formatTime = (seconds) => {
    return seconds.toString().padStart(2, '0');
  };

  const getPercentage = () => {
    return (timeLeft / duration) * 100;
  };

  const status = getStatus();
  const percentage = getPercentage();

  return (
    <div className={`question-timer timer-${status}`}>
      {/* Circular Timer */}
      <div className="timer-circle-container">
        <svg className="timer-svg" viewBox="0 0 100 100">
          <circle 
            className="timer-circle-bg" 
            cx="50" 
            cy="50" 
            r="45"
          />
          <circle 
            className={`timer-circle-progress timer-${status}`}
            cx="50" 
            cy="50" 
            r="45"
            style={{
              strokeDasharray: `${(percentage / 100) * 282.74} 282.74`,
            }}
          />
        </svg>
        <div className="timer-display">
          <div className="timer-value">{formatTime(timeLeft)}</div>
          <div className="timer-unit">sec</div>
        </div>
      </div>

      {/* Status Indicator */}
      <div className={`timer-status timer-status-${status}`}>
        {status === 'critical' && <i className="fas fa-exclamation-circle"></i>}
        {status === 'warning' && <i className="fas fa-clock"></i>}
        {status === 'normal' && <i className="fas fa-hourglass-end"></i>}
        <span>
          {status === 'critical' && 'Hurry!'}
          {status === 'warning' && 'Time Running'}
          {status === 'normal' && 'Normal'}
        </span>
      </div>

      {/* Question Info */}
      <div className="timer-question-info">
        <span className="question-badge">Q{questionNumber}/{totalQuestions}</span>
      </div>

      {/* Time Bar */}
      <div className="timer-bar-container">
        <div 
          className={`timer-bar timer-bar-${status}`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Status Message */}
      <div className={`timer-message timer-message-${status}`}>
        {status === 'critical' && (
          <>
            <i className="fas fa-bolt"></i>
            <span>Answer quickly!</span>
          </>
        )}
        {status === 'warning' && (
          <>
            <i className="fas fa-hourglass-half"></i>
            <span>30 seconds remaining</span>
          </>
        )}
        {status === 'normal' && (
          <>
            <i className="fas fa-check"></i>
            <span>Take your time</span>
          </>
        )}
      </div>
    </div>
  );
}

export default QuestionTimer;
