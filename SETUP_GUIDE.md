# Quiz Portal - Getting Started

## 📋 Project Overview

This is a complete Online Quiz/Examination Portal built with React.js. It supports two user roles:
- **Students**: Can take quizzes and view results
- **Admins**: Can create and manage quizzes

## 🚀 Quick Start

### 1. Navigate to Project Directory
```powershell
cd C:\quiz-portal
```

### 2. Install Dependencies (if not already done)
```powershell
npm install
```

### 3. Start Development Server
```powershell
npm start
```

This will open the application at `http://localhost:3000`

## 📁 Project Structure

```
quiz-portal/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── pages/
│   │   ├── Login.js              # Login page
│   │   ├── Register.js           # Registration page
│   │   ├── AdminDashboard.js     # Admin dashboard
│   │   ├── StudentDashboard.js   # Student dashboard
│   │   ├── QuizPage.js           # Quiz taking page
│   │   ├── ResultPage.js         # Results display page
│   │   └── pages.css
│   ├── services/
│   │   └── api.js                # Axios API configuration
│   ├── components/
│   │   ├── admin/
│   │   │   ├── AdminQuizList.js
│   │   │   └── CreateQuiz.js
│   │   ├── student/
│   │   │   └── StudentQuizList.js
│   │   └── quiz/
│   │       ├── QuizTimer.js
│   │       └── QuestionCard.js
│   ├── App.js                    # Main app component
│   ├── App.css                   # Global styles
│   └── index.js                  # Entry point
├── package.json
└── README.md
```

## 🔐 Test Accounts

### Student Account
- **Email**: student@example.com
- **Password**: password123

### Admin Account
- **Email**: admin@example.com
- **Password**: admin123

*Note: These are mock accounts. No validation is required.*

## 🎯 How to Use

### As a Student
1. Click "Register" and create an account with role "Student"
2. Login with your credentials
3. You'll see available quizzes on the dashboard
4. Click "Start Quiz" to begin a quiz
5. Answer all questions within the time limit
6. Submit to see your results

### As an Admin
1. Click "Register" and create an account with role "Admin"
2. Login with admin credentials
3. Go to "Create New Quiz" tab
4. Fill in quiz details:
   - Title
   - Description
   - Duration (in minutes)
   - Difficulty Level
5. Click "Create Quiz"
6. View all quizzes in "My Quizzes" tab

## 📦 Dependencies

- **react**: ^18.2.0 - React library
- **react-dom**: ^18.2.0 - React DOM rendering
- **react-router-dom**: ^6.8.0 - Routing and navigation
- **axios**: ^1.3.0 - HTTP client
- **bootstrap**: ^5.2.3 - CSS framework
- **react-bootstrap**: ^2.6.0 - Bootstrap React components

## 🎨 Features

### Authentication
- ✅ Login page with role selection
- ✅ Registration page
- ✅ LocalStorage-based session management

### Admin Features
- ✅ Create new quizzes
- ✅ Manage quiz list
- ✅ View analytics dashboard
- ✅ Delete quizzes

### Student Features
- ✅ Browse available quizzes
- ✅ View quiz difficulty and duration
- ✅ Track quiz attempts
- ✅ Take quizzes with timer
- ✅ View results and scores
- ✅ Review answers

### Quiz Features
- ✅ Countdown timer
- ✅ Question navigation
- ✅ Progress bar
- ✅ Answer selection
- ✅ Previous/Next buttons
- ✅ Question navigator

### Results Features
- ✅ Score display
- ✅ Pass/Fail status
- ✅ Detailed answer review
- ✅ Correct/Incorrect highlighting
- ✅ Retake quiz option

## 🔧 Build for Production

```powershell
npm run build
```

This creates an optimized production build in the `build` folder.

## 🌐 Backend Integration

To integrate with a real backend:

1. Update the API base URL in `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://your-backend-api.com/api';
```

2. Replace mock data in components with actual API calls

3. Implement real authentication and token management

## 📝 Sample API Endpoints Expected

```
POST   /api/auth/login
POST   /api/auth/register
GET    /api/quizzes
POST   /api/quizzes
PUT    /api/quizzes/:id
DELETE /api/quizzes/:id
GET    /api/quizzes/:id/questions
POST   /api/quizzes/:id/submit
GET    /api/results/:id
```

## 🐛 Troubleshooting

### Port 3000 already in use
```powershell
# Kill process on port 3000
npx kill-port 3000
npm start
```

### Dependencies not installed
```powershell
npm install
npm start
```

### Clear cache
```powershell
npm start -- --reset-cache
```

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com)
- [Bootstrap Documentation](https://getbootstrap.com)

## 🎓 Next Steps

1. Connect to a real backend API
2. Add more question types
3. Implement user profiles
4. Add certificates
5. Create leaderboards
6. Add payment integration

## 💬 Support

For questions or issues, refer to the main README.md file.

---

**Ready to start? Run `npm start` and begin exploring!** 🚀
