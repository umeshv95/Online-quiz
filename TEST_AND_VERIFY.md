# Testing & Verification Guide - Student Login Module

## 📋 Complete Testing Checklist

This document provides step-by-step instructions to test all features of the Student Login Module.

---

## ✅ Pre-Testing Setup

### 1. Start the Application
```bash
npm start
```
- Opens at `http://localhost:3000`
- Verify no console errors appear
- Check that Welcome page loads

### 2. Test Credentials
The following test users are pre-configured:

**Student 1:**
- Email: `rahul@example.com`
- Password: `password123`
- Role: Student

**Student 2:**
- Email: `priya@example.com`
- Password: `password123`
- Role: Student

**Admin:**
- Email: `admin@example.com`
- Password: `admin123`
- Role: Admin

---

## 🔐 Phase 1: Login & Authentication

### Test 1.1: Valid Login
**Steps:**
1. Click "Login" button on welcome page
2. Enter email: `rahul@example.com`
3. Enter password: `password123`
4. Click "Sign In"

**Expected Results:**
- ✅ No error message appears
- ✅ Redirects to Student Dashboard
- ✅ Student name appears in header
- ✅ URL changes to `/student-dashboard`

### Test 1.2: Invalid Email
**Steps:**
1. Go to Login page
2. Enter email: `invalid@example.com`
3. Enter password: `password123`
4. Click "Sign In"

**Expected Results:**
- ❌ Error message: "User not found"
- ✅ Stays on login page
- ✅ Form not cleared
- ✅ Can retry immediately

### Test 1.3: Invalid Password
**Steps:**
1. Go to Login page
2. Enter email: `rahul@example.com`
3. Enter password: `wrongpassword`
4. Click "Sign In"

**Expected Results:**
- ❌ Error message: "Incorrect password"
- ✅ Stays on login page
- ✅ Shows attempt count (e.g., "Attempt 1/5")

### Test 1.4: Account Lockout
**Steps:**
1. Try wrong password 5 times
2. On 5th attempt, click "Sign In"

**Expected Results:**
- ✅ Error message: "Account locked. Try again in 15 minutes"
- ✅ All input fields disabled
- ✅ Cannot attempt further logins

### Test 1.5: Lockout Recovery
**Steps:**
1. After account locked (from Test 1.4)
2. Wait 15 minutes OR restart browser/clear localStorage
3. Try to login again

**Expected Results:**
- ✅ Lockout cleared
- ✅ Can login with correct password

---

## 🎯 Phase 2: Student Dashboard

### Test 2.1: Dashboard Load
**Steps:**
1. Login with valid credentials
2. Verify Dashboard loads

**Expected Results:**
- ✅ Welcome message shows student name
- ✅ 3 quizzes displayed in grid
- ✅ Statistics panel visible
- ✅ Completed quizzes section present

### Test 2.2: Quiz Schedule Display
**Steps:**
1. View dashboard
2. Check each quiz card

**Expected Results:**
- ✅ Each quiz shows:
  - Quiz title
  - Description
  - Start date/time
  - End date/time
  - Difficulty level
  - "Start Quiz" button

### Test 2.3: Difficulty Filter
**Steps:**
1. Click filter dropdown
2. Select "Beginner"
3. Observe quiz list

**Expected Results:**
- ✅ Only beginner quizzes show
- ✅ Can select other difficulties
- ✅ "All" option shows all quizzes

### Test 2.4: Statistics Panel
**Steps:**
1. View dashboard statistics

**Expected Results:**
- ✅ Total Quizzes: Shows number (should be 0-3)
- ✅ Current Score: Shows percentage
- ✅ Pass Rate: Shows percentage
- ✅ Attempt History: Shows count

---

## ⏱️ Phase 3: Quiz Timer & Questions

### Test 3.1: Quiz Start Screen
**Steps:**
1. Click "Start Quiz" on JavaScript Fundamentals quiz
2. Review information screen

**Expected Results:**
- ✅ Shows quiz title and description
- ✅ Displays number of questions
- ✅ Shows question time limit (60s)
- ✅ Shows total marks
- ✅ Displays quiz rules:
  - "60 seconds per question"
  - "Cannot pause or skip"
  - "Auto-submits on timeout"
  - "Cannot re-attempt"
- ✅ "Start Quiz" and "Cancel" buttons present

### Test 3.2: Time-Based Access - Active Quiz
**Steps:**
1. Ensure JavaScript Fundamentals quiz is within schedule
2. Click "Start Quiz"

**Expected Results:**
- ✅ Quiz starts successfully
- ✅ First question displays
- ✅ 60-second timer starts counting down

### Test 3.3: Time-Based Access - Inactive Quiz
**Steps:**
1. Try Advanced Web Development (scheduled for future)
2. Click "Start Quiz"

**Expected Results:**
- ✅ Screen shows "Cannot Attempt Quiz"
- ✅ Message displays: "Available from [start time]"
- ✅ Shows lock icon
- ✅ "Back to Dashboard" button present
- ✅ Cannot proceed

### Test 3.4: Question Timer - Normal State
**Steps:**
1. Start active quiz
2. Observe timer (0-60 seconds)

**Expected Results:**
- ✅ Timer displays as MM:SS format
- ✅ Circular progress ring is **green**
- ✅ Numbers count down smoothly
- ✅ Ring animates counterclockwise
- ✅ No sound effects

### Test 3.5: Question Timer - Warning State
**Steps:**
1. Start quiz
2. Watch timer count down to 30 seconds

**Expected Results:**
- ✅ At 30 seconds: timer turns **orange**
- ✅ Circular progress ring starts **pulsing**
- ✅ Numbers remain visible
- ✅ Visual intensity increases

### Test 3.6: Question Timer - Critical State
**Steps:**
1. Start quiz
2. Watch timer count down to 10 seconds

**Expected Results:**
- ✅ At 10 seconds: timer turns **red**
- ✅ Numbers **blink** (opacity flashing)
- ✅ Ring color animates
- ✅ Visual urgency is clear

### Test 3.7: Auto-Advance on Timeout
**Steps:**
1. Start quiz
2. Let 60-second timer expire
3. Do NOT answer question

**Expected Results:**
- ✅ At 0 seconds: automatically advances to next question
- ✅ Smooth transition to next question
- ✅ Timer resets to 60 seconds
- ✅ Answer recorded as unanswered (0 marks)

### Test 3.8: Total Quiz Timer
**Steps:**
1. Start quiz
2. Check header area

**Expected Results:**
- ✅ Total time remaining displayed (e.g., "5:00")
- ✅ Shows total quiz time: 5 questions × 60s = 300 seconds
- ✅ Counts down alongside question timer
- ✅ Decrements smoothly

---

## ❓ Phase 4: Question Answering

### Test 4.1: Answer Selection
**Steps:**
1. Start quiz
2. Click on one of the 4 answer options
3. Observe result

**Expected Results:**
- ✅ Selected option highlights
- ✅ Background changes color (indigo/primary)
- ✅ Text becomes white
- ✅ Selection persists until changed

### Test 4.2: Change Answer
**Steps:**
1. Select answer A
2. Click answer B instead

**Expected Results:**
- ✅ Answer A deselects (returns to normal)
- ✅ Answer B selects (highlights)
- ✅ No marks deducted
- ✅ Can change multiple times

### Test 4.3: Answer Auto-Save
**Steps:**
1. Select answer on Question 1
2. Auto-advance to Question 2
3. Go back to Question 1

**Expected Results:**
- ✅ Previously selected answer still selected
- ✅ Answer persisted and retrieved
- ✅ Can continue editing

### Test 4.4: Question Navigation
**Steps:**
1. Answer Question 1
2. Click "Next" button
3. Answer Question 2
4. Click "Previous" button

**Expected Results:**
- ✅ Next: goes to Question 2
- ✅ Previous: goes back to Question 1
- ✅ Both answers preserved
- ✅ No marks affected

### Test 4.5: Cannot Edit After Timeout
**Steps:**
1. Let question timeout (60 seconds)
2. During auto-advance, try clicking answer

**Expected Results:**
- ✅ Cannot click answer (disabled or auto-advances)
- ✅ Auto-advance takes priority
- ✅ No delay in transition

---

## 📊 Phase 5: Marks & Submission

### Test 5.1: Quiz Submission
**Steps:**
1. Answer all 5 questions
2. On Question 5, observe button

**Expected Results:**
- ✅ Button changes from "Next" to "Submit Quiz"
- ✅ "Previous" button still available
- ✅ Click "Submit Quiz"

**Expected Results:**
- ✅ Submits quiz
- ✅ Redirects to Results page
- ✅ Shows obtained marks

### Test 5.2: Auto-Submit on Final Timeout
**Steps:**
1. Let timer expire on final question
2. Do not click Submit

**Expected Results:**
- ✅ Auto-submits quiz automatically
- ✅ No manual submission needed
- ✅ Redirects to Results page
- ✅ Marks calculated and saved

### Test 5.3: Marks Calculation - All Correct
**Steps:**
1. Answer all 5 questions correctly
2. Submit quiz

**Expected Results:**
- ✅ Obtained Marks: 100/100
- ✅ Percentage: 100%
- ✅ Status: "PASSED" (green)
- ✅ Correct Count: 5
- ✅ Wrong Count: 0

### Test 5.4: Marks Calculation - Partial Correct
**Steps:**
1. Answer 3 questions correctly, 2 wrong
2. Submit quiz

**Expected Results:**
- ✅ Obtained Marks: 60/100 (3 × 20 marks)
- ✅ Percentage: 60%
- ✅ Status: "PASSED" (green, since ≥60%)
- ✅ Correct Count: 3
- ✅ Wrong Count: 2

### Test 5.5: Marks Calculation - All Wrong
**Steps:**
1. Answer all 5 questions incorrectly
2. Submit quiz

**Expected Results:**
- ✅ Obtained Marks: 0/100
- ✅ Percentage: 0%
- ✅ Status: "FAILED" (red)
- ✅ Correct Count: 0
- ✅ Wrong Count: 5

### Test 5.6: Marks Color Coding
**Steps:**
1. Complete quiz with 100% (all correct)
2. Go back and try another quiz with 50%
3. Try another quiz with 75%

**Expected Results:**
- ✅ 100%: Green background
- ✅ 75%: Green background (≥70%)
- ✅ 50%: Orange background (60-69%)
- ✅ <60%: Red background (FAILED)

---

## 📈 Phase 6: Results Page

### Test 6.1: Results Display
**Steps:**
1. Complete and submit a quiz
2. View Results page

**Expected Results:**
- ✅ Large score circle displays percentage
- ✅ Below: Marks obtained / Total marks (e.g., "100/100")
- ✅ Pass/Fail status visible
- ✅ Performance metrics shown
- ✅ Answer review section expandable

### Test 6.2: Performance Metrics
**Steps:**
1. View results page
2. Check stats section

**Expected Results:**
- ✅ **Correct Answers**: Count shown (e.g., "5 out of 5")
- ✅ **Wrong Answers**: Count shown (e.g., "0 out of 5")
- ✅ **Accuracy**: Percentage bar chart (e.g., "100%")
- ✅ **Date Attempted**: Shows date (e.g., "Jan 31, 2026")

### Test 6.3: Answer Review
**Steps:**
1. View results page
2. Expand "Answer Review" section

**Expected Results:**
- ✅ All questions listed
- ✅ Each question shows:
  - Question text
  - Your answer (with status: ✓ or ✗)
  - Correct answer (if wrong)
  - Marks obtained
- ✅ Can collapse/expand section

### Test 6.4: Strengths & Improvement
**Steps:**
1. View results page
2. Check "Strengths" and "Areas to Improve"

**Expected Results:**
- ✅ Strengths section shows topics you did well in
- ✅ Improvement section shows topics to focus on
- ✅ Based on question performance

### Test 6.5: Back to Dashboard
**Steps:**
1. View results page
2. Click "Back to Dashboard"

**Expected Results:**
- ✅ Returns to Student Dashboard
- ✅ Quiz marked as completed
- ✅ Marks visible in results table

---

## 🔄 Phase 7: Re-attempt Prevention

### Test 7.1: Cannot Re-attempt Quiz
**Steps:**
1. Complete Quiz 1
2. Return to Dashboard
3. Click "Start Quiz" on same quiz (Quiz 1)

**Expected Results:**
- ✅ Screen shows "Cannot Attempt Quiz"
- ✅ Message: "You have already completed this quiz"
- ✅ Lock icon displayed
- ✅ "Back to Dashboard" button available
- ✅ Cannot proceed with quiz

### Test 7.2: Can Attempt Different Quiz
**Steps:**
1. Complete Quiz 1
2. Try to start Quiz 2 (different quiz)

**Expected Results:**
- ✅ Quiz 2 starts normally
- ✅ No "already completed" message
- ✅ Can answer questions
- ✅ Can submit successfully

### Test 7.3: Re-attempt Data Storage
**Steps:**
1. Complete Quiz 1
2. Open browser DevTools (F12)
3. Go to Application → LocalStorage
4. Check `attemptedQuizzes` key

**Expected Results:**
- ✅ Contains entry for your user ID
- ✅ Lists quizId of attempted quiz
- ✅ Includes timestamp and marks

---

## 📱 Phase 8: Dashboard Results Table

### Test 8.1: Completed Quizzes Display
**Steps:**
1. Complete at least 1 quiz
2. Return to Dashboard
3. Scroll to "Completed Quizzes" section

**Expected Results:**
- ✅ Quiz listed in table
- ✅ Shows Quiz Title
- ✅ Shows Marks Obtained (e.g., "85/100")
- ✅ Shows Percentage (e.g., "85%")
- ✅ Shows Status (PASSED or FAILED)
- ✅ Shows Attempt Date

### Test 8.2: Multiple Quiz Results
**Steps:**
1. Complete 2-3 different quizzes
2. View Dashboard

**Expected Results:**
- ✅ All quizzes appear in table
- ✅ Rows sorted by date (newest first)
- ✅ Each row shows correct marks
- ✅ Can scroll horizontally on mobile

### Test 8.3: Results Persistence
**Steps:**
1. Complete quiz and view results
2. Refresh page (Ctrl+R)
3. Login again with same credentials

**Expected Results:**
- ✅ Quiz still shows in completed list
- ✅ Marks preserved
- ✅ Data saved to localStorage

---

## 🎨 Phase 9: UI/UX & Responsiveness

### Test 9.1: Dark Mode Toggle
**Steps:**
1. View any page
2. Look for dark/light mode toggle (moon/sun icon)
3. Click toggle

**Expected Results:**
- ✅ Colors invert appropriately
- ✅ Text remains readable
- ✅ Preference persists on refresh
- ✅ All components support dark mode

### Test 9.2: Desktop View
**Steps:**
1. View on 1920x1080 monitor
2. Navigate all pages

**Expected Results:**
- ✅ Full-width layout
- ✅ Side-by-side quiz cards (3 columns)
- ✅ Proper spacing and padding
- ✅ All elements visible

### Test 9.3: Tablet View
**Steps:**
1. Resize browser to 768px width
2. Navigate all pages

**Expected Results:**
- ✅ 2-column quiz grid
- ✅ Responsive text sizes
- ✅ Buttons remain clickable
- ✅ No horizontal scroll needed

### Test 9.4: Mobile View
**Steps:**
1. Resize browser to 480px width
2. Navigate all pages

**Expected Results:**
- ✅ Single-column layout
- ✅ Touch-friendly button sizes (44px+)
- ✅ Stack vertically
- ✅ Text readable
- ✅ No overflow

### Test 9.5: Animation Performance
**Steps:**
1. View quiz timer
2. Watch animations
3. Start quiz and observe transitions

**Expected Results:**
- ✅ Smooth 60fps animations
- ✅ No jank or stuttering
- ✅ Transitions are fluid
- ✅ No lag during countdown

---

## ⚙️ Phase 10: Data Persistence

### Test 10.1: LocalStorage Data
**Steps:**
1. Complete quiz
2. Open DevTools (F12)
3. Application → LocalStorage
4. Check stored keys

**Expected Results:**
- ✅ `currentUser`: Contains logged-in user
- ✅ `authToken`: Contains secure token
- ✅ `attemptedQuizzes`: Contains attempt records
- ✅ `studentMarks`: Contains marks history
- ✅ `lastResult`: Contains most recent result

### Test 10.2: Clear Data & Logout
**Steps:**
1. Click Logout button
2. Check localStorage

**Expected Results:**
- ✅ `currentUser` cleared
- ✅ `authToken` cleared
- ✅ Returns to Welcome/Login page
- ✅ Other data (quizzes, marks) remain

### Test 10.3: Session Recovery
**Steps:**
1. Login and view dashboard
2. Accidentally close browser tab
3. Reopen and navigate to localhost:3000

**Expected Results:**
- ✅ Automatically logged in (if session token valid)
- ✅ Dashboard loads directly
- ✅ Previous data accessible

---

## 🐛 Phase 11: Error Handling

### Test 11.1: Invalid Route
**Steps:**
1. Enter invalid URL: `http://localhost:3000/invalid`

**Expected Results:**
- ✅ Shows 404 page or redirects to home
- ✅ Can navigate back using button

### Test 11.2: Quiz Not Found
**Steps:**
1. Manually alter quiz ID in URL
2. Try to access invalid quiz

**Expected Results:**
- ✅ Shows error message
- ✅ Offers to return to dashboard
- ✅ No crashes

### Test 11.3: Timer Anomalies
**Steps:**
1. Start quiz
2. Open DevTools and slow down network speed
3. Observe timer behavior

**Expected Results:**
- ✅ Timer continues counting
- ✅ Auto-advance still works
- ✅ No freezing

---

## 📊 Phase 12: Performance & Load

### Test 12.1: Dashboard Load Time
**Steps:**
1. Login to dashboard
2. Measure load time (check DevTools Network tab)

**Expected Results:**
- ✅ Load within 2 seconds
- ✅ No console errors
- ✅ All assets load

### Test 12.2: Quiz Start Time
**Steps:**
1. Click "Start Quiz"
2. Measure time to first question display

**Expected Results:**
- ✅ Display within 1 second
- ✅ Timer immediately starts
- ✅ No delays

### Test 12.3: Results Rendering
**Steps:**
1. Submit quiz
2. Measure time to results page

**Expected Results:**
- ✅ Display within 1 second
- ✅ All marks calculated
- ✅ Charts render smoothly

---

## ✅ Final Validation Checklist

**Authentication & Access:**
- [ ] Valid login works
- [ ] Invalid credentials rejected
- [ ] Account lockout triggers
- [ ] Role-based routing works
- [ ] Logout clears session

**Quiz Features:**
- [ ] Dashboard displays quizzes
- [ ] Schedule information visible
- [ ] Time-based access enforced
- [ ] Re-attempt prevention works
- [ ] Quiz starts with rules screen

**Timer System:**
- [ ] 60-second timer per question
- [ ] Color changes (green → orange → red)
- [ ] Auto-advance on timeout
- [ ] Total quiz timer works
- [ ] No timer pausing possible

**Question Flow:**
- [ ] Questions appear one-by-one
- [ ] Answer selection works
- [ ] Can change answers
- [ ] Previous/Next navigation works
- [ ] Auto-save functionality works

**Marks & Results:**
- [ ] Marks calculated correctly
- [ ] Percentage computed
- [ ] Pass/Fail status shown
- [ ] Results page displays all info
- [ ] Answer review shows details

**Data Persistence:**
- [ ] Marks saved to localStorage
- [ ] Data survives page refresh
- [ ] Dashboard shows history
- [ ] Re-attempt prevention works

**UI/UX:**
- [ ] Dark mode works
- [ ] Responsive on mobile
- [ ] Responsive on tablet
- [ ] Responsive on desktop
- [ ] Animations smooth
- [ ] Buttons clickable
- [ ] Text readable

**Errors & Edge Cases:**
- [ ] Cannot skip questions
- [ ] Cannot pause timer
- [ ] Cannot edit after timeout
- [ ] Cannot access outside schedule
- [ ] Cannot re-attempt quiz

---

## 🎉 Test Results Summary

Once all tests complete, document results:

```
Total Tests: 100+
Passed: ___
Failed: ___
Blocked: ___

Critical Issues: ___
Major Issues: ___
Minor Issues: ___

Overall Status: [PASS / FAIL / BLOCKED]
```

---

## 📝 Notes for Testing

1. **Clear Cache**: If experiencing issues, clear browser cache and localStorage
2. **Console Logs**: Check browser console for any errors
3. **Network**: Test on fast and slow connections
4. **Browsers**: Test on Chrome, Firefox, Safari, Edge
5. **Devices**: Test on desktop, tablet, and mobile
6. **Timing**: Keep accurate time between test phases

---

**Last Updated**: January 31, 2026
**Test Coverage**: 12 phases, 100+ test cases
**Status**: Ready for comprehensive testing
