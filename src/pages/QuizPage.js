import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import QuestionTimer from '../components/quiz/QuestionTimer';
import './QuizPage.css';

/**
 * Enhanced Quiz Page Component with:
 * - 60-second per-question timer
 * - Auto-advance when time expires
 * - Quiz attempt restrictions
 * - Marks calculation
 * - Time-based access control
 */
function QuizPage({ user, onLogout }) {
  const { id: quizId } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [totalTimeLeft, setTotalTimeLeft] = useState(null);
  const [questionTimeLeft, setQuestionTimeLeft] = useState(60);
  const [loading, setLoading] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  const [showReview, setShowReview] = useState(false);
  const [canAttempt, setCanAttempt] = useState(true);
  const [attemptBlockReason, setAttemptBlockReason] = useState('');
  const [quizStartTime, setQuizStartTime] = useState(null);
  const navigate = useNavigate();

  // Mock quiz data
  const mockQuizzes = [
    {
      id: 1,
      title: 'JavaScript Fundamentals',
      description: 'Test your JS skills',
      startTime: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      endTime: new Date(Date.now() + 1000 * 60 * 30).toISOString(),
      totalQuestions: 5,
      totalMarks: 100,
      questionTime: 60,
      difficulty: 'beginner'
    },
    {
      id: 2,
      title: 'React Core Concepts',
      description: 'Learn React hooks & components',
      startTime: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
      endTime: new Date(Date.now() + 1000 * 60 * 60).toISOString(),
      totalQuestions: 8,
      totalMarks: 100,
      questionTime: 60,
      difficulty: 'intermediate'
    }
  ];

  const mockQuestions = [
    { id: 0, question: 'What is JavaScript?', options: ['A markup language', 'A programming language', 'A database', 'A server'], correct: 1, marks: 20 },
    { id: 1, question: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language'], correct: 0, marks: 20 },
    { id: 2, question: 'Which is not a JavaScript framework?', options: ['React', 'Vue', 'Angular', 'Python'], correct: 3, marks: 20 },
    { id: 3, question: 'What is CSS used for?', options: ['Creating databases', 'Styling HTML', 'Creating servers', 'Writing algorithms'], correct: 1, marks: 20 },
    { id: 4, question: 'How do you declare a variable in JavaScript?', options: ['var x;', 'variable x;', 'v x;', 'declare x;'], correct: 0, marks: 20 },
  ];

  // Initialize quiz and check attempt eligibility
  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const selectedQuiz = mockQuizzes.find(q => q.id === parseInt(quizId));
    if (!selectedQuiz) {
      setLoading(false);
      setCanAttempt(false);
      setAttemptBlockReason('Quiz not found');
      return;
    }

    setQuiz(selectedQuiz);
    setQuestions(mockQuestions.slice(0, selectedQuiz.totalQuestions));

    const now = new Date();
    const startTime = new Date(selectedQuiz.startTime);
    const endTime = new Date(selectedQuiz.endTime);

    if (now < startTime) {
      setCanAttempt(false);
      setAttemptBlockReason(`Quiz not started yet. It will start on ${startTime.toLocaleString()}`);
      setLoading(false);
      return;
    }

    if (now > endTime) {
      setCanAttempt(false);
      setAttemptBlockReason(`Quiz has ended. It was supposed to end at ${endTime.toLocaleString()}`);
      setLoading(false);
      return;
    }

    const attemptedQuizzes = JSON.parse(localStorage.getItem('attemptedQuizzes') || '{}');
    const userAttempts = attemptedQuizzes[user.id] || [];
    const previousAttempt = userAttempts.find(a => a.quizId === parseInt(quizId));

    if (previousAttempt) {
      setCanAttempt(false);
      setAttemptBlockReason('You have already completed this quiz. Re-attempts are not allowed.');
      setLoading(false);
      return;
    }

    const totalTime = selectedQuiz.totalQuestions * selectedQuiz.questionTime;
    setTotalTimeLeft(totalTime);
    setQuestionTimeLeft(selectedQuiz.questionTime);
    setLoading(false);
  }, [quizId, user, navigate]);

  const handleStartQuiz = () => {
    setHasStarted(true);
    setQuizStartTime(Date.now());
  };

  const handleAnswerSelect = (optionIndex) => {
    setAnswers(prev => ({ ...prev, [currentQuestion]: optionIndex }));
  };

  const handleQuestionTimeUp = useCallback(() => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setQuestionTimeLeft(quiz.questionTime);
    } else {
      handleSubmitQuiz();
    }
  }, [currentQuestion, questions.length, quiz]);

  const handleTotalTimeTick = (newTime) => {
    setTotalTimeLeft(newTime);
    if (newTime === 0) {
      handleSubmitQuiz();
    }
  };

  const handleSubmitQuiz = useCallback(() => {
    if (!quiz || !questions.length) return;
    
    let correctCount = 0;
    let totalMarks = 0;
    let obtainedMarks = 0;
    const timeTaken = quizStartTime ? Math.floor((Date.now() - quizStartTime) / 1000) : 0;
    const minutes = Math.floor(timeTaken / 60);
    const seconds = timeTaken % 60;
    const timeString = `${minutes}m ${seconds}s`;

    questions.forEach((q, idx) => {
      totalMarks += q.marks;
      if (answers[idx] === q.correct) {
        correctCount++;
        obtainedMarks += q.marks;
      }
    });

    const percentage = Math.round((obtainedMarks / totalMarks) * 100);

    const result = {
      quizId: quiz.id,
      quizTitle: quiz.title,
      studentId: user.id,
      studentName: user.name,
      obtainedMarks,
      totalMarks,
      percentage,
      correctCount,
      totalQuestions: questions.length,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      timestamp: Date.now(),
      timeTaken: timeString,
      answers,
      questions,
      status: obtainedMarks >= (totalMarks * 0.6) ? 'Passed' : 'Failed'
    };

    const attemptedQuizzes = JSON.parse(localStorage.getItem('attemptedQuizzes') || '{}');
    if (!attemptedQuizzes[user.id]) {
      attemptedQuizzes[user.id] = [];
    }
    attemptedQuizzes[user.id].push(result);
    localStorage.setItem('attemptedQuizzes', JSON.stringify(attemptedQuizzes));

    const studentMarks = JSON.parse(localStorage.getItem('studentMarks') || '{}');
    if (!studentMarks[user.id]) {
      studentMarks[user.id] = [];
    }
    studentMarks[user.id].push(result);
    localStorage.setItem('studentMarks', JSON.stringify(studentMarks));

    localStorage.setItem('lastResult', JSON.stringify(result));

    navigate(`/results/${quiz.id}`);
  }, [answers, quiz, questions, user, navigate]);

  useEffect(() => {
    if (!hasStarted || !quiz || totalTimeLeft === null) return;

    if (totalTimeLeft <= 0) {
      handleSubmitQuiz();
      return;
    }

    const timer = setInterval(() => {
      setTotalTimeLeft(prev => {
        const newTime = prev - 1;
        handleTotalTimeTick(newTime);
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [hasStarted, quiz, totalTimeLeft, handleSubmitQuiz]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!canAttempt) {
    return (
      <div className="quiz-access-blocked">
        <div className="blocked-content">
          <i className="fas fa-lock"></i>
          <h2>Cannot Attempt Quiz</h2>
          <p>{attemptBlockReason}</p>
          <button onClick={() => navigate('/student-dashboard')} className="btn-back">
            <i className="fas fa-arrow-left"></i>Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!hasStarted) {
    return (
      <div className="quiz-start-screen">
        <div className="start-card">
          <div className="start-header">
            <i className="fas fa-graduation-cap"></i>
            <h2>{quiz.title}</h2>
          </div>

          <div className="start-info">
            <div className="info-item">
              <i className="fas fa-question-circle"></i>
              <div>
                <span className="info-label">Questions</span>
                <span className="info-value">{quiz.totalQuestions}</span>
              </div>
            </div>
            <div className="info-item">
              <i className="fas fa-clock"></i>
              <div>
                <span className="info-label">Time Per Question</span>
                <span className="info-value">{quiz.questionTime}s</span>
              </div>
            </div>
            <div className="info-item">
              <i className="fas fa-star"></i>
              <div>
                <span className="info-label">Total Marks</span>
                <span className="info-value">{quiz.totalMarks}</span>
              </div>
            </div>
            <div className="info-item">
              <i className="fas fa-chart-bar"></i>
              <div>
                <span className="info-label">Total Duration</span>
                <span className="info-value">{Math.ceil((quiz.totalQuestions * quiz.questionTime) / 60)}m</span>
              </div>
            </div>
          </div>

          <div className="start-rules">
            <h3><i className="fas fa-rules"></i>Quiz Rules</h3>
            <ul>
              <li>Maximum {quiz.totalQuestions} questions in this quiz</li>
              <li>Each question has {quiz.questionTime} seconds time limit</li>
              <li>Questions will auto-advance when time expires</li>
              <li>You cannot pause or skip the timer</li>
              <li>Answers are saved automatically</li>
              <li>You cannot re-attempt after submission</li>
              <li>Results will be shown immediately after submission</li>
            </ul>
          </div>

          <div className="start-actions">
            <button onClick={() => navigate('/student-dashboard')} className="btn-cancel">
              <i className="fas fa-times"></i>Cancel
            </button>
            <button onClick={handleStartQuiz} className="btn-start">
              <i className="fas fa-play"></i>Start Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="quiz-container">
      {/* Header */}
      <header className="quiz-header">
        <div className="quiz-header-left">
          <h2 className="quiz-header-title">
            <i className="fas fa-crosshairs"></i>
            {quiz.title}
          </h2>
          <p className="quiz-header-subtitle">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div className="timer-section">
            <p className="timer-label">
              <i className="fas fa-hourglass-end"></i>Quiz Time
            </p>
            <div className={`timer-display ${totalTimeLeft < 60 ? 'critical' : totalTimeLeft < 300 ? 'warning' : ''}`}>
              {formatTime(totalTimeLeft)}
            </div>
          </div>
          <button 
            className="logout-btn"
            onClick={onLogout}
          >
            <i className="fas fa-sign-out-alt"></i>Logout
          </button>
        </div>
      </header>

      {/* Main Quiz Area */}
      <div className="quiz-main">
        {/* Content */}
        <div className="quiz-content">
          <div className="quiz-content-wrapper">
            {/* Progress Bar */}
            <div className="progress-section">
              <div className="progress-bar-container">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="progress-text">
                <i className="fas fa-chart-pie"></i>
                Progress: {answeredCount}/{questions.length} answered
              </p>
            </div>

            {/* Question Timer */}
            <div className="question-timer-wrapper">
              <QuestionTimer
                duration={quiz.questionTime}
                questionNumber={currentQuestion + 1}
                totalQuestions={questions.length}
                onTimeUp={handleQuestionTimeUp}
                onTick={(newTime) => setQuestionTimeLeft(newTime)}
              />
            </div>

            {/* Question Card */}
            <div className="question-card">
              <div className="question-header">
                <div className="question-icon">
                  <i className="fas fa-question-circle"></i>
                </div>
                <h3 className="question-text">{question.question}</h3>
              </div>

              <div className="options-container">
                {question.options.map((option, idx) => (
                  <label
                    key={idx}
                    className={`option-label ${answers[currentQuestion] === idx ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="answer"
                      value={idx}
                      checked={answers[currentQuestion] === idx}
                      onChange={() => handleAnswerSelect(idx)}
                      className="radio-input"
                    />
                    <span className="option-text">{option}</span>
                  </label>
                ))}
              </div>

              <div className="question-marks">
                <i className="fas fa-star"></i>
                <span>Marks: {question.marks}</span>
              </div>
            </div>

            {/* Navigation */}
            <div className="navigation-buttons">
              <button
                className="nav-button btn-previous"
                onClick={() => setCurrentQuestion(currentQuestion - 1)}
                disabled={currentQuestion === 0}
              >
                <i className="fas fa-chevron-left"></i>Previous
              </button>

              {currentQuestion === questions.length - 1 ? (
                <button className="nav-button btn-submit" onClick={handleSubmitQuiz}>
                  <i className="fas fa-check-circle"></i>Submit Quiz
                </button>
              ) : (
                <button className="nav-button btn-next" onClick={() => setCurrentQuestion(currentQuestion + 1)}>
                  <i className="fas fa-chevron-right"></i>Next
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="quiz-sidebar">
          <h3 className="sidebar-title">
            <i className="fas fa-list-ul"></i>Questions
          </h3>

          <div className="questions-grid">
            {questions.map((q, idx) => (
              <button
                key={idx}
                className={`question-number ${currentQuestion === idx ? 'current' : answers[idx] !== undefined ? 'answered' : ''}`}
                onClick={() => setCurrentQuestion(idx)}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          <div className="status-box">
            <div className="status-item">
              <div className="status-dot answered"></div>
              <span className="status-text">Answered: {answeredCount}</span>
            </div>
            <div className="status-item">
              <div className="status-dot pending"></div>
              <span className="status-text">Pending: {questions.length - answeredCount}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default QuizPage;
