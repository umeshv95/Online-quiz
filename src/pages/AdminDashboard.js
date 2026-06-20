import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './pages.css';

function AdminDashboard({ user, onLogout, isDarkMode, toggleTheme }) {
  const [quizzes, setQuizzes] = useState([]);
  const [students, setStudents] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [showModal, setShowModal] = useState(false);
  const [editingQuiz, setEditingQuiz] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: '',
    totalQuestions: '',
    difficulty: 'medium'
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const mockQuizzes = [
      { id: 1, title: 'JavaScript Fundamentals', description: 'Test your JS skills', duration: 30, totalQuestions: 10, difficulty: 'beginner', createdAt: '2024-12-01', submissions: 45, avgScore: 78 },
      { id: 2, title: 'React Core Concepts', description: 'Learn React hooks & components', duration: 45, totalQuestions: 15, difficulty: 'intermediate', createdAt: '2024-12-05', submissions: 32, avgScore: 82 },
      { id: 3, title: 'Advanced Web Development', description: 'Advanced HTML, CSS & JS', duration: 60, totalQuestions: 20, difficulty: 'advanced', createdAt: '2024-12-10', submissions: 18, avgScore: 75 },
      { id: 4, title: 'CSS Layout Mastery', description: 'Flexbox, Grid & Positioning', duration: 30, totalQuestions: 12, difficulty: 'intermediate', createdAt: '2024-12-12', submissions: 28, avgScore: 85 },
      { id: 5, title: 'TypeScript Essentials', description: 'Learn TypeScript from scratch', duration: 50, totalQuestions: 18, difficulty: 'intermediate', createdAt: '2024-12-15', submissions: 15, avgScore: 80 },
    ];

    const mockStudents = [
      { id: 1, name: 'Alice Johnson', email: 'alice@example.com', joinedAt: '2024-11-15', quizzesTaken: 5, avgScore: 82 },
      { id: 2, name: 'Bob Smith', email: 'bob@example.com', joinedAt: '2024-11-20', quizzesTaken: 8, avgScore: 76 },
      { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', joinedAt: '2024-11-25', quizzesTaken: 3, avgScore: 88 },
      { id: 4, name: 'Diana Prince', email: 'diana@example.com', joinedAt: '2024-12-01', quizzesTaken: 6, avgScore: 79 },
      { id: 5, name: 'Eve Wilson', email: 'eve@example.com', joinedAt: '2024-12-05', quizzesTaken: 4, avgScore: 84 },
    ];

    const mockSubmissions = [
      { id: 1, studentName: 'Alice Johnson', quizTitle: 'JavaScript Fundamentals', score: 85, date: '2024-12-15', time: '28min' },
      { id: 2, studentName: 'Bob Smith', quizTitle: 'React Core Concepts', score: 72, date: '2024-12-15', time: '42min' },
      { id: 3, studentName: 'Charlie Brown', quizTitle: 'CSS Layout Mastery', score: 92, date: '2024-12-14', time: '26min' },
      { id: 4, studentName: 'Diana Prince', quizTitle: 'JavaScript Fundamentals', score: 78, date: '2024-12-14', time: '31min' },
    ];

    setQuizzes(JSON.parse(localStorage.getItem('quizzes') || JSON.stringify(mockQuizzes)));
    setStudents(JSON.parse(localStorage.getItem('students') || JSON.stringify(mockStudents)));
    setSubmissions(JSON.parse(localStorage.getItem('submissions') || JSON.stringify(mockSubmissions)));
  }, [user, navigate]);

  const handleAddQuiz = () => {
    if (!formData.title || !formData.description || !formData.duration || !formData.totalQuestions) {
      alert('Please fill all fields');
      return;
    }
    const newQuiz = { id: Date.now(), ...formData, createdAt: new Date().toISOString().split('T')[0], submissions: 0, avgScore: 0 };
    const updatedQuizzes = editingQuiz ? quizzes.map(q => q.id === editingQuiz.id ? newQuiz : q) : [...quizzes, newQuiz];
    setQuizzes(updatedQuizzes);
    localStorage.setItem('quizzes', JSON.stringify(updatedQuizzes));
    setShowModal(false);
    setFormData({ title: '', description: '', duration: '', totalQuestions: '', difficulty: 'medium' });
    setEditingQuiz(null);
  };

  const handleEditQuiz = (quiz) => {
    setEditingQuiz(quiz);
    setFormData({ title: quiz.title, description: quiz.description, duration: quiz.duration, totalQuestions: quiz.totalQuestions, difficulty: quiz.difficulty });
    setShowModal(true);
  };

  const handleDeleteQuiz = (id) => {
    if (window.confirm('Delete this quiz?')) {
      const updatedQuizzes = quizzes.filter(q => q.id !== id);
      setQuizzes(updatedQuizzes);
      localStorage.setItem('quizzes', JSON.stringify(updatedQuizzes));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    onLogout && onLogout();
    navigate('/login');
  };

  const stats = { totalQuizzes: quizzes.length, totalStudents: students.length, totalSubmissions: submissions.length, avgQuizScore: submissions.length > 0 ? Math.round(submissions.reduce((sum, s) => sum + s.score, 0) / submissions.length) : 0 };
  const filteredQuizzes = quizzes.filter(q => q.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f6f8fc 0%, #e8eef7 100%)', backgroundImage: 'url("data:image/svg+xml,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 1200 800\'><defs><pattern id=\'admin-books\' x=\'0\' y=\'0\' width=\'180\' height=\'140\' patternUnits=\'userSpaceOnUse\'><rect x=\'15\' y=\'25\' width=\'45\' height=\'85\' fill=\'%234d94ff\' opacity=\'0.08\' rx=\'1.5\'/><rect x=\'17\' y=\'27\' width=\'41\' height=\'4\' fill=\'%230066ff\' opacity=\'0.12\'/><rect x=\'70\' y=\'15\' width=\'45\' height=\'95\' fill=\'%2300d9ff\' opacity=\'0.08\' rx=\'1.5\'/><rect x=\'72\' y=\'17\' width=\'41\' height=\'4\' fill=\'%2300d9ff\' opacity=\'0.12\'/><rect x=\'125\' y=\'35\' width=\'40\' height=\'80\' fill=\'%23ff6b6b\' opacity=\'0.05\' rx=\'1.5\'/></pattern></defs><rect width=\'1200\' height=\'800\' fill=\'%23f6f8fc\'/><rect width=\'1200\' height=\'800\' fill=\'url(%23admin-books)\'/></svg>"), linear-gradient(135deg, #f6f8fc 0%, #e8eef7 100%)', backgroundSize: '180px 140px, 100%', backgroundAttachment: 'fixed' }}>
      <nav style={{ background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', color: 'white', padding: '20px 30px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 100 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: 700 }}><i className="fas fa-lock" style={{ marginRight: '10px' }}></i>Admin Dashboard</h2>
          <p style={{ margin: '5px 0 0 0', opacity: 0.9, fontSize: '0.9rem' }}>Welcome back, {user?.name || 'Admin'}</p>
        </div>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <button 
            className="theme-toggle-btn"
            onClick={toggleTheme}
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', color: 'white', cursor: 'pointer', width: '50px', height: '50px', fontSize: '1.2rem', transition: 'all 0.3s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.3)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
          >
            <i className={`fas fa-${isDarkMode ? 'sun' : 'moon'}`}></i>
          </button>
          <button onClick={handleLogout} style={{ padding: '10px 20px', background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '8px', color: 'white', cursor: 'pointer', fontWeight: 600, transition: 'all 0.3s' }} onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.3)'} onMouseLeave={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}><i className="fas fa-sign-out-alt" style={{ marginRight: '8px' }}></i>Logout</button>
        </div>
      </nav>

      <div style={{ padding: '40px 30px', maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          {[{ label: 'Total Quizzes', value: stats.totalQuizzes, color: '#6366f1' }, { label: 'Total Students', value: stats.totalStudents, color: '#8b5cf6' }, { label: 'Total Submissions', value: stats.totalSubmissions, color: '#10b981' }, { label: 'Avg Quiz Score', value: stats.avgQuizScore + '%', color: '#f59e0b' }].map((stat, idx) => (
            <div key={idx} style={{ background: 'white', padding: '25px', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.08)', borderLeft: '4px solid ' + stat.color }}>
              <div style={{ fontSize: '0.85rem', color: '#6b7280', fontWeight: 600, marginBottom: '10px' }}>{stat.label}</div>
              <div style={{ fontSize: '2rem', fontWeight: 800, color: '#1f2937' }}>{stat.value}</div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', flexWrap: 'wrap', borderBottom: '2px solid #e5e7eb', paddingBottom: '0' }}>
          {['overview', 'quizzes', 'students', 'submissions'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: '12px 24px', background: activeTab === tab ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)' : 'transparent', color: activeTab === tab ? 'white' : '#6b7280', border: 'none', borderRadius: '8px 8px 0 0', cursor: 'pointer', fontWeight: 600, transition: 'all 0.3s', fontSize: '0.95rem' }} onMouseEnter={(e) => activeTab !== tab && (e.target.style.background = 'rgba(99,102,241,0.1)')} onMouseLeave={(e) => activeTab !== tab && (e.target.style.background = 'transparent')}>{tab.charAt(0).toUpperCase() + tab.slice(1)}</button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div>
            <h3 style={{ marginTop: 0, marginBottom: '20px', color: '#1f2937', fontSize: '1.3rem', fontWeight: 700 }}><i className="fas fa-chart-line" style={{ marginRight: '10px', color: '#6366f1' }}></i>Dashboard Overview</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              <div style={{ background: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.08)' }}>
                <h4 style={{ marginTop: 0, color: '#1f2937', fontWeight: 700 }}><i className="fas fa-clock" style={{ marginRight: '8px', color: '#f59e0b' }}></i>Recent Activity</h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {submissions.slice(-3).map((s, idx) => (<li key={idx} style={{ padding: '12px 0', borderBottom: idx < 2 ? '1px solid #e5e7eb' : 'none', fontSize: '0.95rem', color: '#4b5563' }}><strong>{s.studentName}</strong> completed <strong>{s.quizTitle}</strong> with <strong style={{ color: s.score >= 80 ? '#10b981' : s.score >= 60 ? '#f59e0b' : '#ef4444' }}>{s.score}%</strong></li>))}
                </ul>
              </div>
              <div style={{ background: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.08)' }}>
                <h4 style={{ marginTop: 0, color: '#1f2937', fontWeight: 700 }}><i className="fas fa-users" style={{ marginRight: '8px', color: '#10b981' }}></i>Top Students</h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {students.sort((a, b) => b.avgScore - a.avgScore).slice(0, 3).map((s, idx) => (<li key={idx} style={{ padding: '12px 0', borderBottom: idx < 2 ? '1px solid #e5e7eb' : 'none', fontSize: '0.95rem', color: '#4b5563' }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><strong>{s.name}</strong><span style={{ background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600 }}>{s.avgScore}%</span></div></li>))}
                </ul>
              </div>
              <div style={{ background: 'white', padding: '30px', borderRadius: '15px', boxShadow: '0 5px 15px rgba(0,0,0,0.08)' }}>
                <h4 style={{ marginTop: 0, color: '#1f2937', fontWeight: 700 }}><i className="fas fa-chart-pie" style={{ marginRight: '8px', color: '#8b5cf6' }}></i>Platform Stats</h4>
                <div style={{ fontSize: '0.95rem', color: '#4b5563', lineHeight: 1.8 }}>
                  <p><i className="fas fa-percent" style={{ marginRight: '8px', color: '#6366f1' }}></i>Average Quiz Score: <strong>{stats.avgQuizScore}%</strong></p>
                  <p><i className="fas fa-user" style={{ marginRight: '8px', color: '#10b981' }}></i>Active Students: <strong>{students.length}</strong></p>
                  <p><i className="fas fa-check-circle" style={{ marginRight: '8px', color: '#f59e0b' }}></i>Total Submissions: <strong>{submissions.length}</strong></p>
                  <p><i className="fas fa-fire" style={{ marginRight: '8px', color: '#ef4444' }}></i>Completion Rate: <strong>{students.length > 0 ? Math.round((submissions.length / students.length) * 100) : 0}%</strong></p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'quizzes' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px', flexWrap: 'wrap', gap: '15px' }}>
              <h3 style={{ marginTop: 0, marginBottom: 0, color: '#1f2937', fontSize: '1.3rem', fontWeight: 700 }}>Manage Quizzes</h3>
              <button onClick={() => { setEditingQuiz(null); setFormData({ title: '', description: '', duration: '', totalQuestions: '', difficulty: 'medium' }); setShowModal(true); }} style={{ padding: '10px 20px', background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, transition: 'all 0.3s' }} onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}>+ Create Quiz</button>
            </div>
            <input type="text" placeholder="Search quizzes..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ width: '100%', padding: '12px', marginBottom: '20px', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', boxSizing: 'border-box' }} />
            <div style={{ overflowX: 'auto', background: 'white', borderRadius: '12px', boxShadow: '0 5px 15px rgba(0,0,0,0.08)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr style={{ background: '#f3f4f6', borderBottom: '2px solid #e5e7eb' }}><th style={{ padding: '15px', textAlign: 'left', fontWeight: 700, color: '#1f2937' }}>Title</th><th style={{ padding: '15px', textAlign: 'left', fontWeight: 700, color: '#1f2937' }}>Duration</th><th style={{ padding: '15px', textAlign: 'left', fontWeight: 700, color: '#1f2937' }}>Questions</th><th style={{ padding: '15px', textAlign: 'left', fontWeight: 700, color: '#1f2937' }}>Submissions</th><th style={{ padding: '15px', textAlign: 'left', fontWeight: 700, color: '#1f2937' }}>Avg Score</th><th style={{ padding: '15px', textAlign: 'left', fontWeight: 700, color: '#1f2937' }}>Actions</th></tr></thead>
                <tbody>
                  {filteredQuizzes.map((quiz, idx) => (<tr key={quiz.id} style={{ borderBottom: '1px solid #e5e7eb' }}><td style={{ padding: '15px', color: '#1f2937', fontWeight: 600 }}>{quiz.title}</td><td style={{ padding: '15px', color: '#6b7280' }}>{quiz.duration}min</td><td style={{ padding: '15px', color: '#6b7280' }}>{quiz.totalQuestions}</td><td style={{ padding: '15px', color: '#6b7280' }}>{quiz.submissions}</td><td style={{ padding: '15px' }}><span style={{ background: quiz.avgScore >= 80 ? '#d1fae5' : quiz.avgScore >= 60 ? '#fef3c7' : '#fee2e2', color: quiz.avgScore >= 80 ? '#065f46' : quiz.avgScore >= 60 ? '#92400e' : '#7f1d1d', padding: '6px 12px', borderRadius: '6px', fontWeight: 600, fontSize: '0.85rem' }}>{quiz.avgScore}%</span></td><td style={{ padding: '15px' }}><button onClick={() => handleEditQuiz(quiz)} style={{ padding: '6px 12px', background: '#e0e7ff', color: '#6366f1', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, marginRight: '8px', fontSize: '0.85rem', transition: 'all 0.3s' }} onMouseEnter={(e) => e.target.style.background = '#c7d2fe'} onMouseLeave={(e) => e.target.style.background = '#e0e7ff'}>Edit</button><button onClick={() => handleDeleteQuiz(quiz.id)} style={{ padding: '6px 12px', background: '#fee2e2', color: '#ef4444', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', transition: 'all 0.3s' }} onMouseEnter={(e) => e.target.style.background = '#fecaca'} onMouseLeave={(e) => e.target.style.background = '#fee2e2'}>Delete</button></td></tr>))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'students' && (
          <div>
            <h3 style={{ marginTop: 0, marginBottom: '25px', color: '#1f2937', fontSize: '1.3rem', fontWeight: 700 }}>Student Management</h3>
            <div style={{ overflowX: 'auto', background: 'white', borderRadius: '12px', boxShadow: '0 5px 15px rgba(0,0,0,0.08)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr style={{ background: '#f3f4f6', borderBottom: '2px solid #e5e7eb' }}><th style={{ padding: '15px', textAlign: 'left', fontWeight: 700, color: '#1f2937' }}>Name</th><th style={{ padding: '15px', textAlign: 'left', fontWeight: 700, color: '#1f2937' }}>Email</th><th style={{ padding: '15px', textAlign: 'left', fontWeight: 700, color: '#1f2937' }}>Joined</th><th style={{ padding: '15px', textAlign: 'left', fontWeight: 700, color: '#1f2937' }}>Quizzes Taken</th><th style={{ padding: '15px', textAlign: 'left', fontWeight: 700, color: '#1f2937' }}>Avg Score</th></tr></thead>
                <tbody>
                  {students.map((student, idx) => (<tr key={student.id} style={{ borderBottom: '1px solid #e5e7eb' }}><td style={{ padding: '15px', color: '#1f2937', fontWeight: 600 }}>{student.name}</td><td style={{ padding: '15px', color: '#6b7280' }}>{student.email}</td><td style={{ padding: '15px', color: '#6b7280' }}>{student.joinedAt}</td><td style={{ padding: '15px', color: '#1f2937', fontWeight: 600 }}>{student.quizzesTaken}</td><td style={{ padding: '15px' }}><span style={{ background: student.avgScore >= 80 ? '#d1fae5' : student.avgScore >= 60 ? '#fef3c7' : '#fee2e2', color: student.avgScore >= 80 ? '#065f46' : student.avgScore >= 60 ? '#92400e' : '#7f1d1d', padding: '6px 12px', borderRadius: '6px', fontWeight: 600, fontSize: '0.85rem' }}>{student.avgScore}%</span></td></tr>))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'submissions' && (
          <div>
            <h3 style={{ marginTop: 0, marginBottom: '25px', color: '#1f2937', fontSize: '1.3rem', fontWeight: 700 }}>Recent Submissions</h3>
            <div style={{ overflowX: 'auto', background: 'white', borderRadius: '12px', boxShadow: '0 5px 15px rgba(0,0,0,0.08)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead><tr style={{ background: '#f3f4f6', borderBottom: '2px solid #e5e7eb' }}><th style={{ padding: '15px', textAlign: 'left', fontWeight: 700, color: '#1f2937' }}>Student</th><th style={{ padding: '15px', textAlign: 'left', fontWeight: 700, color: '#1f2937' }}>Quiz</th><th style={{ padding: '15px', textAlign: 'left', fontWeight: 700, color: '#1f2937' }}>Score</th><th style={{ padding: '15px', textAlign: 'left', fontWeight: 700, color: '#1f2937' }}>Date</th><th style={{ padding: '15px', textAlign: 'left', fontWeight: 700, color: '#1f2937' }}>Time</th></tr></thead>
                <tbody>
                  {submissions.map((sub) => (<tr key={sub.id} style={{ borderBottom: '1px solid #e5e7eb' }}><td style={{ padding: '15px', color: '#1f2937', fontWeight: 600 }}>{sub.studentName}</td><td style={{ padding: '15px', color: '#6b7280' }}>{sub.quizTitle}</td><td style={{ padding: '15px' }}><span style={{ background: sub.score >= 80 ? '#d1fae5' : sub.score >= 60 ? '#fef3c7' : '#fee2e2', color: sub.score >= 80 ? '#065f46' : sub.score >= 60 ? '#92400e' : '#7f1d1d', padding: '6px 12px', borderRadius: '6px', fontWeight: 600, fontSize: '0.85rem' }}>{sub.score}%</span></td><td style={{ padding: '15px', color: '#6b7280' }}>{sub.date}</td><td style={{ padding: '15px', color: '#6b7280', fontWeight: 600 }}>{sub.time}</td></tr>))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', borderRadius: '15px', padding: '40px', maxWidth: '500px', width: '90%', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
            <h2 style={{ marginTop: 0, marginBottom: '25px', color: '#1f2937', fontSize: '1.5rem', fontWeight: 700 }}>{editingQuiz ? 'Edit Quiz' : 'Create New Quiz'}</h2>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#1f2937' }}>Quiz Title *</label>
              <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="Enter quiz title" style={{ width: '100%', padding: '12px', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', boxSizing: 'border-box', fontFamily: 'inherit' }} />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#1f2937' }}>Description *</label>
              <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Enter quiz description" style={{ width: '100%', padding: '12px', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', boxSizing: 'border-box', fontFamily: 'inherit', minHeight: '100px', resize: 'vertical' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#1f2937' }}>Duration (minutes) *</label>
                <input type="number" value={formData.duration} onChange={(e) => setFormData({ ...formData, duration: e.target.value })} placeholder="30" style={{ width: '100%', padding: '12px', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', boxSizing: 'border-box', fontFamily: 'inherit' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#1f2937' }}>Total Questions *</label>
                <input type="number" value={formData.totalQuestions} onChange={(e) => setFormData({ ...formData, totalQuestions: e.target.value })} placeholder="10" style={{ width: '100%', padding: '12px', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', boxSizing: 'border-box', fontFamily: 'inherit' }} />
              </div>
            </div>
            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, color: '#1f2937' }}>Difficulty Level</label>
              <select value={formData.difficulty} onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })} style={{ width: '100%', padding: '12px', border: '2px solid #e5e7eb', borderRadius: '8px', fontSize: '1rem', boxSizing: 'border-box', fontFamily: 'inherit' }}>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
              <button onClick={() => setShowModal(false)} style={{ padding: '10px 20px', background: '#e5e7eb', color: '#1f2937', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>Cancel</button>
              <button onClick={handleAddQuiz} style={{ padding: '10px 20px', background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>Save Quiz</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
