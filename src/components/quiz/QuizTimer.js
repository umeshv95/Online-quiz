import React from 'react';

function QuizTimer({ timeLeft }) {
  const formatTime = (seconds) => {
    if (!seconds) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isLowTime = timeLeft < 300; // Less than 5 minutes

  return (
    <div className={`timer ${isLowTime ? 'low-time' : ''}`}>
      <strong style={{ color: isLowTime ? '#dc3545' : '#ffffff' }}>
        Time Remaining: {formatTime(timeLeft)}
      </strong>
    </div>
  );
}

export default QuizTimer;
