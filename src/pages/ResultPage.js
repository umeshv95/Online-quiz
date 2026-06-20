import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './pages.css';

function ResultPage({ user, onLogout }) {
  const [result, setResult] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedResult = JSON.parse(localStorage.getItem('lastResult'));
    if (storedResult) {
      setResult(storedResult);
    } else {
      navigate('/student-dashboard');
    }
  }, [navigate]);

  const handleBackToDashboard = () => {
    localStorage.removeItem('currentQuiz');
    localStorage.removeItem('lastResult');
    navigate('/student-dashboard');
  };

  if (!result) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading...</div>;

  const answerReview = (result.questions || []).map((q, idx) => ({
    question: q.question,
    userAnswer: result.answers[idx],
    correct: result.answers[idx] === q.correct,
    correctAnswer: q.correct,
    userOption: q.options[result.answers[idx]] || 'Not answered',
    correctOption: q.options[q.correct]
  }));

  const correctCount = result.correctCount || 0;
  const wrongCount = (result.totalQuestions || 0) - correctCount;
  const timeSpent = result.time || '00:00:00';

  return (
    <div style={{ minHeight: '100vh', background: '#f8f9fa' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', color: 'white', padding: '40px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: 800 }}><i className="fas fa-check-circle" style={{ marginRight: '10px' }}></i>Quiz Completed!</h1>
          <p style={{ margin: '10px 0 0 0', opacity: 0.9, fontSize: '1rem' }}>Here's how you performed on {result.quizTitle}</p>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>
        
        {/* Success Message */}
        <div style={{ background: '#d1fae5', border: '2px solid #10b981', borderRadius: '15px', padding: '20px 25px', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '15px', animation: 'slideInUp 0.4s ease-out' }}>
          <i className="fas fa-check-circle" style={{ fontSize: '1.5rem', color: '#10b981' }}></i>
          <div>
            <p style={{ margin: 0, fontWeight: 700, color: '#065f46', fontSize: '1.1rem' }}>Quiz Submitted Successfully!</p>
            <p style={{ margin: '5px 0 0 0', color: '#047857', fontSize: '0.95rem' }}>Your answers have been recorded and your score has been calculated.</p>
          </div>
        </div>
        
        {/* Main Score Card */}
        <div style={{ background: 'white', borderRadius: '20px', padding: '40px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', alignItems: 'center', flexWrap: 'wrap' }}>
            {/* Score Circle */}
            <div>
              <div style={{ width: '180px', height: '180px', borderRadius: '50%', background: `linear-gradient(135deg, ${result.percentage >= 80 ? '#10b981' : result.percentage >= 60 ? '#f59e0b' : '#ef4444'} 0%, ${result.percentage >= 80 ? '#059669' : result.percentage >= 60 ? '#d97706' : '#dc2626'} 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.15)', margin: '0 auto' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '3.5rem', fontWeight: 900, color: 'white' }}>{result.percentage}</div>
                  <div style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.9)', fontWeight: 600 }}>%</div>
                </div>
              </div>
            </div>

            {/* Marks & Status Info */}
            <div style={{ textAlign: 'left' }}>
              <div style={{ display: 'inline-block', background: result.status === 'Passed' ? '#d1fae5' : '#fee2e2', color: result.status === 'Passed' ? '#065f46' : '#7f1d1d', padding: '12px 28px', borderRadius: '25px', fontWeight: 800, fontSize: '1.1rem', marginBottom: '20px', letterSpacing: '0.5px' }}>
                {result.status === 'Passed' ? <><i className="fas fa-check" style={{ marginRight: '8px' }}></i>PASSED</> : <><i className="fas fa-times" style={{ marginRight: '8px' }}></i>FAILED</>}
              </div>
              
              <div style={{ background: '#f0f4ff', padding: '15px 20px', borderRadius: '10px', marginBottom: '15px', borderLeft: '4px solid #6366f1' }}>
                <p style={{ margin: '5px 0', fontSize: '0.9rem', color: '#6b7280', fontWeight: 600 }}>
                  <i className="fas fa-star" style={{ marginRight: '8px', color: '#f59e0b' }}></i>Marks Obtained
                </p>
                <p style={{ margin: '5px 0 0 0', fontSize: '1.4rem', fontWeight: 900, color: '#1f2937' }}>
                  {result.obtainedMarks} / {result.totalMarks}
                </p>
              </div>

              <p style={{ margin: '15px 0', fontSize: '1.2rem', fontWeight: 700, color: '#1f2937' }}>
                {result.status === 'Passed' 
                  ? <><i className="fas fa-star" style={{ marginRight: '8px', color: '#fbbf24' }}></i>Excellent Performance!</> 
                  : <><i className="fas fa-fire" style={{ marginRight: '8px', color: '#ef4444' }}></i>Keep Practicing!</>}
              </p>
              <p style={{ margin: '10px 0', fontSize: '0.95rem', color: '#6b7280', lineHeight: 1.8 }}>
                {result.status === 'Passed' 
                  ? 'You have successfully completed this quiz. Excellent job!' 
                  : 'Review the material and try again to improve your score.'}
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          {[
            { label: 'Correct Answers', value: correctCount, color: '#10b981', bgColor: '#f0fdf4', icon: 'fa-check' },
            { label: 'Wrong Answers', value: wrongCount, color: '#ef4444', bgColor: '#fef2f2', icon: 'fa-times' },
            { label: 'Accuracy', value: result.percentage + '%', color: '#f59e0b', bgColor: '#fffbeb', icon: 'fa-chart-pie' },
            { label: 'Date Attempted', value: result.date, color: '#8b5cf6', bgColor: '#f5f3ff', icon: 'fa-calendar-alt' }
          ].map((stat, idx) => (
            <div key={idx} style={{ background: 'white', borderRadius: '15px', padding: '25px', textAlign: 'center', boxShadow: '0 5px 15px rgba(0,0,0,0.08)', borderLeft: '5px solid ' + stat.color }}>
              <p style={{ margin: '0 0 12px 0', fontSize: '0.9rem', color: '#6b7280', fontWeight: 700 }}><i className={`fas ${stat.icon}`} style={{ marginRight: '8px', color: stat.color }}></i>{stat.label}</p>
              <p style={{ margin: 0, fontSize: '2rem', fontWeight: 900, color: stat.color }}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Performance Metrics */}
        <div style={{ background: 'white', borderRadius: '15px', padding: '30px', marginBottom: '40px', boxShadow: '0 5px 15px rgba(0,0,0,0.08)' }}>
          <h3 style={{ margin: '0 0 25px 0', color: '#1f2937', fontSize: '1.3rem', fontWeight: 800 }}><i className="fas fa-chart-bar" style={{ marginRight: '10px', color: '#6366f1' }}></i>Performance Metrics</h3>
          
          <div style={{ marginBottom: '30px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', alignItems: 'center' }}>
              <span style={{ color: '#6b7280', fontWeight: 700, fontSize: '0.95rem' }}>Accuracy Rate</span>
              <span style={{ color: '#1f2937', fontWeight: 900, fontSize: '1.2rem' }}>{result.percentage}%</span>
            </div>
            <div style={{ width: '100%', height: '10px', background: '#e5e7eb', borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{ width: result.percentage + '%', height: '100%', background: result.percentage >= 80 ? 'linear-gradient(90deg, #10b981, #34d399)' : result.percentage >= 60 ? 'linear-gradient(90deg, #f59e0b, #fbbf24)' : 'linear-gradient(90deg, #ef4444, #f87171)', transition: 'width 0.5s ease' }}></div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px', paddingTop: '25px', borderTop: '1px solid #e5e7eb' }}>
            <div style={{ background: '#f9fafb', padding: '20px', borderRadius: '10px', borderLeft: '4px solid #10b981' }}>
              <h4 style={{ margin: '0 0 15px 0', color: '#1f2937', fontWeight: 800, fontSize: '1rem' }}><i className="fas fa-lightbulb" style={{ marginRight: '8px', color: '#10b981' }}></i>Strengths</h4>
              <ul style={{ margin: 0, paddingLeft: '20px', color: '#6b7280', lineHeight: 2 }}>
                <li>Good conceptual understanding</li>
                <li>Strong problem-solving skills</li>
                <li>Effective time management</li>
              </ul>
            </div>
            <div style={{ background: '#f9fafb', padding: '20px', borderRadius: '10px', borderLeft: '4px solid #f59e0b' }}>
              <h4 style={{ margin: '0 0 15px 0', color: '#1f2937', fontWeight: 800, fontSize: '1rem' }}><i className="fas fa-bullseye" style={{ marginRight: '8px', color: '#f59e0b' }}></i>Areas to Improve</h4>
              <ul style={{ margin: 0, paddingLeft: '20px', color: '#6b7280', lineHeight: 2 }}>
                <li>Review challenging topics</li>
                <li>Practice more examples</li>
                <li>Focus on edge cases</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Answer Review */}
        <div style={{ background: 'white', borderRadius: '15px', padding: '30px', marginBottom: '40px', boxShadow: '0 5px 15px rgba(0,0,0,0.08)' }}>
          <button onClick={() => setShowDetails(!showDetails)} style={{ width: '100%', padding: '18px', background: showDetails ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)' : '#f3f4f6', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 700, color: showDetails ? 'white' : '#1f2937', fontSize: '1.05rem', transition: 'all 0.3s', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span><i className="fas fa-list-check" style={{ marginRight: '10px' }}></i>Answer Review ({correctCount} Correct, {wrongCount} Incorrect)</span>
            <span style={{ fontSize: '1.2rem' }}>{showDetails ? <i className="fas fa-chevron-down"></i> : <i className="fas fa-chevron-right"></i>}</span>
          </button>

          {showDetails && (
            <div style={{ display: 'grid', gap: '15px', marginTop: '20px' }}>
              {answerReview.map((item, idx) => (
                <div key={idx} style={{ padding: '18px', background: item.correct ? '#f0fdf4' : '#fef2f2', borderLeft: '5px solid ' + (item.correct ? '#10b981' : '#ef4444'), borderRadius: '10px', transition: 'all 0.3s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(5px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}>
                  <p style={{ margin: '0 0 12px 0', fontWeight: 700, color: '#1f2937', fontSize: '1rem' }}>Q{idx + 1}: {item.question}</p>
                  <div style={{ display: 'grid', gap: '8px' }}>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: '#6b7280' }}>
                      <strong>Your Answer:</strong> <span style={{ color: item.correct ? '#10b981' : '#ef4444', fontWeight: 700 }}>{item.userOption}</span>
                    </p>
                    {!item.correct && (
                      <p style={{ margin: 0, fontSize: '0.9rem', color: '#10b981' }}>
                        <strong>Correct Answer:</strong> <span style={{ fontWeight: 700 }}>{item.correctOption}</span>
                      </p>
                    )}
                    <p style={{ margin: '8px 0 0 0', fontSize: '0.85rem', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      {item.correct ? (
                        <span style={{ color: '#10b981' }}><i className="fas fa-check-circle" style={{ marginRight: '6px' }}></i>Correct</span>
                      ) : (
                        <span style={{ color: '#ef4444' }}><i className="fas fa-times-circle" style={{ marginRight: '6px' }}></i>Incorrect</span>
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '30px' }}>
          <button onClick={handleBackToDashboard} style={{ padding: '16px', background: 'white', color: '#6366f1', border: '2px solid #6366f1', borderRadius: '10px', cursor: 'pointer', fontWeight: 700, fontSize: '1rem', transition: 'all 0.3s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }} onMouseEnter={(e) => { e.target.style.background = '#f0f4ff'; e.target.style.transform = 'translateY(-2px)'; }} onMouseLeave={(e) => { e.target.style.background = 'white'; e.target.style.transform = 'translateY(0)'; }}><i className="fas fa-home"></i>Back to Home</button>
          <button onClick={handleBackToDashboard} style={{ padding: '16px', background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', color: 'white', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 700, fontSize: '1rem', transition: 'all 0.3s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }} onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 10px 25px rgba(99,102,241,0.3)'; }} onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}><i className="fas fa-list"></i>View All Quizzes</button>
        </div>

        {/* Recommendations */}
        <div style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(139,92,246,0.1) 100%)', borderRadius: '15px', padding: '25px', textAlign: 'center', color: '#1f2937', border: '1px solid rgba(99,102,241,0.2)' }}>
          <p style={{ margin: '0 0 10px 0', fontSize: '1rem', fontWeight: 700 }}><i className="fas fa-info-circle" style={{ marginRight: '8px', color: '#6366f1' }}></i>Pro Tip: Review the incorrect answers and practice similar questions to improve your score.</p>
          <p style={{ margin: 0, fontSize: '0.9rem', color: '#6b7280' }}>Consider revisiting challenging topics before attempting the quiz again.</p>
        </div>
      </div>
    </div>
  );
}

export default ResultPage;
