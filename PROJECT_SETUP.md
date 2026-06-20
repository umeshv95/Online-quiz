# 🎓 COMPLETE PROJECT SETUP INSTRUCTIONS

## ✅ STEP 1: CREATE REACT APP & NAVIGATE

Run these commands in PowerShell:

```powershell
# Navigate to quiz-portal directory
cd C:\quiz-portal

# Initialize npm (if package.json doesn't exist)
npm init -y

# OR create fresh React app
npx create-react-app .
```

---

## ✅ STEP 2: INSTALL DEPENDENCIES

```powershell
cd C:\quiz-portal

# Install all required packages
npm install react-router-dom@6.8.0 axios@1.3.0 bootstrap@5.2.3
```

---

## ✅ STEP 3: CREATE FOLDER STRUCTURE

Run these commands to create all folders:

```powershell
# Create pages folder
mkdir src\pages

# Create services folder
mkdir src\services

# Create components folder structure
mkdir src\components
mkdir src\components\admin
mkdir src\components\student
mkdir src\components\quiz

# Create public folder if it doesn't exist
mkdir public
```

---

## ✅ STEP 4: VERIFY FILE STRUCTURE

After creating all files, your project should look like:

```
C:\quiz-portal\
├── node_modules/
├── public/
│   └── index.html
├── src/
│   ├── pages/
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── AdminDashboard.js
│   │   ├── StudentDashboard.js
│   │   ├── QuizPage.js
│   │   ├── ResultPage.js
│   │   └── pages.css
│   ├── services/
│   │   └── api.js
│   ├── components/
│   │   ├── admin/
│   │   │   ├── AdminQuizList.js
│   │   │   └── CreateQuiz.js
│   │   ├── student/
│   │   │   └── StudentQuizList.js
│   │   └── quiz/
│   │       ├── QuizTimer.js
│   │       └── QuestionCard.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── package.json
├── README.md
└── SETUP_GUIDE.md
```

---

## ✅ STEP 5: RUN THE PROJECT

```powershell
cd C:\quiz-portal

# Start development server
npm start
```

The application will automatically open at: **http://localhost:3000**

---

## 🎯 FEATURES INCLUDED

### Pages Created:
1. ✅ **Login.js** - User authentication with role selection
2. ✅ **Register.js** - New user registration
3. ✅ **AdminDashboard.js** - Quiz creation and management
4. ✅ **StudentDashboard.js** - Quiz browsing and attempt tracking
5. ✅ **QuizPage.js** - Interactive quiz taking with timer
6. ✅ **ResultPage.js** - Score display and answer review

### Components Created:
1. ✅ **CreateQuiz.js** - Form to create new quizzes
2. ✅ **AdminQuizList.js** - Display admin's quizzes
3. ✅ **StudentQuizList.js** - Display available quizzes
4. ✅ **QuizTimer.js** - Countdown timer component
5. ✅ **QuestionCard.js** - Question display component

### Services Created:
1. ✅ **api.js** - Axios API configuration with interceptors

### Styling:
1. ✅ **App.css** - Global application styles
2. ✅ **pages.css** - Page-specific styles

---

## 👥 TEST ACCOUNTS

### Login as Student:
```
Email: student@example.com
Password: password123
Role: Student
```

### Login as Admin:
```
Email: admin@example.com
Password: admin123
Role: Admin
```

---

## 📱 USER WORKFLOW

### For Students:
1. Register/Login with "Student" role
2. View available quizzes on dashboard
3. Click "Start Quiz" to begin
4. Answer questions within time limit
5. Submit to see results
6. Review answers and retry

### For Admins:
1. Register/Login with "Admin" role
2. Click "Create New Quiz"
3. Fill quiz details (title, description, duration, difficulty)
4. Click "Create Quiz"
5. View all quizzes in "My Quizzes"
6. Check analytics in "Analytics" tab

---

## 🚀 RUNNING PROJECT

```powershell
# Navigate to project
cd C:\quiz-portal

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

---

## 🔧 BACKEND INTEGRATION

To connect to a real backend, update `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://your-backend-api.com/api';
```

---

## ✨ KEY FEATURES

✅ Role-Based Access Control
✅ Quiz Timer with Auto-Submit
✅ Progress Tracking
✅ Answer Review System
✅ Analytics Dashboard
✅ Responsive Design
✅ Bootstrap Integration
✅ React Router Navigation

---

## 🎨 STYLING

- **Color Scheme**: Purple gradient (#667eea - #764ba2)
- **Framework**: Bootstrap 5
- **Custom CSS**: Enhanced UI with smooth transitions
- **Responsive**: Mobile-friendly design

---

## 📦 PROJECT SIZE

- **Core Files**: 15+ files
- **Total Components**: 9 components
- **Total Pages**: 6 pages
- **Lines of Code**: 2000+

---

## 🐛 TROUBLESHOOTING

### Port 3000 in use:
```powershell
npx kill-port 3000
npm start
```

### Clear cache:
```powershell
npm start -- --reset-cache
```

### Reinstall dependencies:
```powershell
Remove-Item node_modules -Recurse -Force
npm install
npm start
```

---

## 📝 FILES CREATED

| File | Purpose |
|------|---------|
| src/pages/Login.js | Login page |
| src/pages/Register.js | Registration page |
| src/pages/AdminDashboard.js | Admin dashboard |
| src/pages/StudentDashboard.js | Student dashboard |
| src/pages/QuizPage.js | Quiz taking page |
| src/pages/ResultPage.js | Results display |
| src/services/api.js | API service |
| src/components/admin/CreateQuiz.js | Create quiz form |
| src/components/admin/AdminQuizList.js | Quiz list |
| src/components/student/StudentQuizList.js | Available quizzes |
| src/components/quiz/QuizTimer.js | Timer component |
| src/components/quiz/QuestionCard.js | Question component |
| src/App.js | Main app file |
| src/App.css | Global styles |
| src/pages/pages.css | Page styles |
| public/index.html | HTML template |
| package.json | Dependencies |

---

## 🎓 NEXT STEPS

1. Run `npm start`
2. Test login/register functionality
3. Create a quiz as admin
4. Take a quiz as student
5. View results and review answers
6. Connect to real backend API
7. Deploy to production

---

## 📚 DOCUMENTATION LINKS

- React: https://react.dev
- React Router: https://reactrouter.com
- Axios: https://axios-http.com
- Bootstrap: https://getbootstrap.com

---

**✅ Project is ready! Start with `npm start` command.**

