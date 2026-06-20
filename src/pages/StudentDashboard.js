import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './StudentDashboard.css';

function StudentDashboard({ user, onLogout }) {
  const [quizzes, setQuizzes] = useState([]);
  const [results, setResults] = useState([]);
  const [activeTab, setActiveTab] = useState('available');
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const mockQuizzes = [
      { 
        id: 1, 
        title: 'JavaScript Fundamentals', 
        description: 'Test your JS skills', 
        duration: 30, 
        totalQuestions: 5, 
        difficulty: 'beginner', 
        submissions: 45, 
        avgScore: 78,
        startTime: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
        endTime: new Date(Date.now() + 1000 * 60 * 30).toISOString(),
        totalMarks: 100,
        questionTime: 60
      },
      { 
        id: 2, 
        title: 'React Core Concepts', 
        description: 'Learn React hooks & components', 
        duration: 45, 
        totalQuestions: 8, 
        difficulty: 'intermediate', 
        submissions: 32, 
        avgScore: 82,
        startTime: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
        endTime: new Date(Date.now() + 1000 * 60 * 60).toISOString(),
        totalMarks: 100,
        questionTime: 60
      },
      { 
        id: 3, 
        title: 'Advanced Web Development', 
        description: 'Advanced HTML, CSS & JS', 
        duration: 60, 
        totalQuestions: 20, 
        difficulty: 'advanced', 
        submissions: 18, 
        avgScore: 75,
        startTime: new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString(),
        endTime: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2).toISOString(),
        totalMarks: 100,
        questionTime: 60
      },
    ];

    // Get marks from localStorage
    const studentMarks = JSON.parse(localStorage.getItem('studentMarks') || '{}');
    const userMarks = studentMarks[user.id] || [];

    setQuizzes(JSON.parse(localStorage.getItem('quizzes') || JSON.stringify(mockQuizzes)));
    setResults(userMarks.length > 0 ? userMarks : [
      { id: 1, quizTitle: 'JavaScript Fundamentals', obtainedMarks: 85, totalMarks: 100, date: '2024-12-15', status: 'Passed', percentage: 85 },
      { id: 2, quizTitle: 'React Core Concepts', obtainedMarks: 72, totalMarks: 100, date: '2024-12-14', status: 'Passed', percentage: 72 },
    ]);
  }, [user, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    onLogout && onLogout();
    navigate('/login');
  };

  const handleStartQuiz = (quiz) => {
    localStorage.setItem('currentQuiz', JSON.stringify(quiz));
    navigate(`/quiz/${quiz.id}`);
  };

  const filteredQuizzes = quizzes.filter(q => {
    const matchesSearch = q.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = difficultyFilter === 'all' || q.difficulty === difficultyFilter.toLowerCase();
    return matchesSearch && matchesDifficulty;
  });

  const stats = {
    availableQuizzes: quizzes.length,
    completedQuizzes: results.length,
    avgScore: results.length > 0 ? Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length) : 0,
    passRate: results.length > 0 ? Math.round((results.filter(r => r.score >= 60).length / results.length) * 100) : 0
  };

  return (
    <div className="student-dashboard" style={{ background: 'linear-gradient(135deg, #f6f8fc 0%, #e8eef7 100%)', backgroundImage: 'url("data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 1200 800\'><defs><pattern id=\'student-books\' x=\'0\' y=\'0\' width=\'180\' height=\'140\' patternUnits=\'userSpaceOnUse\'><rect x=\'15\' y=\'25\' width=\'45\' height=\'85\' fill=\'%234d94ff\' opacity=\'0.08\' rx=\'1.5\'/><rect x=\'17\' y=\'27\' width=\'41\' height=\'4\' fill=\'%230066ff\' opacity=\'0.12\'/><rect x=\'70\' y=\'15\' width=\'45\' height=\'95\' fill=\'%2300d9ff\' opacity=\'0.08\' rx=\'1.5\'/><rect x=\'72\' y=\'17\' width=\'41\' height=\'4\' fill=\'%2300d9ff\' opacity=\'0.12\'/><rect x=\'125\' y=\'35\' width=\'40\' height=\'80\' fill=\'%23ff6b6b\' opacity=\'0.05\' rx=\'1.5\'/></pattern></defs><rect width=\'1200\' height=\'800\' fill=\'%23f6f8fc\'/><rect width=\'1200\' height=\'800\' fill=\'url(%23student-books)\'/></svg>"), linear-gradient(135deg, #f6f8fc 0%, #e8eef7 100%)', backgroundSize: '180px 140px, 100%', backgroundAttachment: 'fixed', minHeight: '100vh' }}>
      {/* Navigation Bar */}
      <nav className="dashboard-navbar">
        <div className="navbar-brand">
          <h2><span className="navbar-logo"><i className="fas fa-book"></i></span>Quiz Platform</h2>
          <p>Welcome, {user?.name || 'Student'}</p>
        </div>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <button className="logout-btn" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i>Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Stats Grid */}
        <div className="stats-grid">
          {[
            { label: 'Available Quizzes', value: stats.availableQuizzes, icon: 'fa-list' },
            { label: 'Completed', value: stats.completedQuizzes, icon: 'fa-check-circle' },
            { label: 'Avg Score', value: stats.avgScore + '%', icon: 'fa-star' },
            { label: 'Pass Rate', value: stats.passRate + '%', icon: 'fa-chart-pie' }
          ].map((stat, idx) => (
            <div key={idx} className="stat-card">
              <div className="stat-label">
                <i className={`fas ${stat.icon}`}></i>
                {stat.label}
              </div>
              <div className="stat-value">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Tab Navigation */}
        <div className="tabs-container">
          {['available', 'completed'].map(tab => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              <i className={`fas ${tab === 'available' ? 'fa-bullseye' : 'fa-chart-bar'}`}></i>
              {tab === 'available' ? 'Available Quizzes' : 'Completed Quizzes'}
            </button>
          ))}
        </div>

        {/* Available Quizzes Tab */}
        {activeTab === 'available' && (
          <div>
            {/* Filter Section */}
            <div className="filter-section">
              <input
                type="text"
                className="search-input"
                placeholder="🔍 Search quizzes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <select
                className="difficulty-select"
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value)}
              >
                <option value="all">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>

            {/* Quiz Cards Grid */}
            {filteredQuizzes.length > 0 ? (
              <div className="quiz-grid">
                {filteredQuizzes.map(quiz => (
                  <div key={quiz.id} className="quiz-card">
                    <div className="quiz-card-header">
                      <h3 className="quiz-card-title">
                        <i className="fas fa-graduation-cap"></i>
                        {quiz.title}
                      </h3>
                      <p className="quiz-card-description">{quiz.description}</p>
                    </div>
                    <div className="quiz-card-body">
                      <div className="quiz-info-grid">
                        <div className="quiz-info-item">
                          <span className="quiz-info-label">
                            <i className="fas fa-clock"></i>Duration
                          </span>
                          <span className="quiz-info-value">{quiz.duration} min</span>
                        </div>
                        <div className="quiz-info-item">
                          <span className="quiz-info-label">
                            <i className="fas fa-question-circle"></i>Questions
                          </span>
                          <span className="quiz-info-value">{quiz.totalQuestions}</span>
                        </div>
                        <div className="quiz-info-item">
                          <span className="quiz-info-label">
                            <i className="fas fa-users"></i>Submissions
                          </span>
                          <span className="quiz-info-value">{quiz.submissions}</span>
                        </div>
                        <div className="quiz-info-item">
                          <span className="quiz-info-label">
                            <i className="fas fa-chart-bar"></i>Difficulty
                          </span>
                          <span className={`difficulty-badge ${quiz.difficulty}`}>
                            {quiz.difficulty}
                          </span>
                        </div>
                      </div>

                      {/* Schedule Information */}
                      {quiz.startTime && quiz.endTime && (
                        <div className="quiz-schedule">
                          <div className="schedule-item">
                            <i className="fas fa-calendar-check"></i>
                            <div>
                              <span className="schedule-label">Starts:</span>
                              <span className="schedule-value">{new Date(quiz.startTime).toLocaleDateString()} {new Date(quiz.startTime).toLocaleTimeString()}</span>
                            </div>
                          </div>
                          <div className="schedule-item">
                            <i className="fas fa-calendar-times"></i>
                            <div>
                              <span className="schedule-label">Ends:</span>
                              <span className="schedule-value">{new Date(quiz.endTime).toLocaleDateString()} {new Date(quiz.endTime).toLocaleTimeString()}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      <button
                        className="start-btn"
                        onClick={() => handleStartQuiz(quiz)}
                      >
                        <i className="fas fa-play"></i>Start Quiz
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <i className="fas fa-search"></i>
                </div>
                <div className="empty-state-title">No Quizzes Found</div>
                <div className="empty-state-text">
                  Try adjusting your search criteria or difficulty filter
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'completed' && (
          <div>
            {results.length > 0 ? (
              <div className="results-table-container">
                <table className="results-table">
                  <thead>
                    <tr>
                      <th>
                        <i className="fas fa-file-alt"></i>Quiz Name
                      </th>
                      <th>
                        <i className="fas fa-chart-pie"></i>Your Score
                      </th>
                      <th>
                        <i className="fas fa-hourglass-end"></i>Time Taken
                      </th>
                      <th>
                        <i className="fas fa-check-circle"></i>Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((result, idx) => (
                      <tr key={result.id || idx}>
                        <td>{result.quizTitle}</td>
                        <td>
                          <span className="marks-value">
                            {result.obtainedMarks || result.score}/{result.totalMarks || result.totalScore}
                          </span>
                        </td>
                        <td>
                          <span className="time-taken">
                            {result.timeTaken || 'N/A'}
                          </span>
                        </td>
                        <td>
                          <span className="status-badge completed">
                            Completed
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <i className="fas fa-inbox"></i>
                </div>
                <div className="empty-state-title">No Completed Quizzes</div>
                <div className="empty-state-text">
                  Complete a quiz to see your results here
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;
