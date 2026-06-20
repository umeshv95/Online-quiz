# 📋 TERMINAL COMMANDS REFERENCE

## 🎯 COMPLETE PROJECT SETUP COMMANDS

Copy and paste these commands in PowerShell (Windows) to set up the entire project.

---

## STEP 1: INITIAL SETUP

```powershell
# Navigate to project directory
cd C:\quiz-portal

# Check if package.json exists, if not create it
type package.json
```

---

## STEP 2: INSTALL DEPENDENCIES

```powershell
# Install all required npm packages
npm install react-router-dom@6.8.0 axios@1.3.0 bootstrap@5.2.3

# Or install everything at once
npm install
```

---

## STEP 3: CREATE ALL FOLDERS

```powershell
# Create src/pages folder
mkdir src\pages

# Create src/services folder
mkdir src\services

# Create src/components and subfolders
mkdir src\components
mkdir src\components\admin
mkdir src\components\student
mkdir src\components\quiz

# Create public folder
mkdir public
```

---

## STEP 4: CREATE ALL FILES (Using PowerShell)

### Create Files Using 'type nul' Command (Windows):

```powershell
# Create page files
type nul > src\pages\Login.js
type nul > src\pages\Register.js
type nul > src\pages\AdminDashboard.js
type nul > src\pages\StudentDashboard.js
type nul > src\pages\QuizPage.js
type nul > src\pages\ResultPage.js
type nul > src\pages\pages.css

# Create service files
type nul > src\services\api.js

# Create admin components
type nul > src\components\admin\CreateQuiz.js
type nul > src\components\admin\AdminQuizList.js

# Create student components
type nul > src\components\student\StudentQuizList.js

# Create quiz components
type nul > src\components\quiz\QuizTimer.js
type nul > src\components\quiz\QuestionCard.js

# Create core files
type nul > src\App.js
type nul > src\App.css
type nul > src\index.js

# Create public files
type nul > public\index.html
```

---

## STEP 5: VERIFY PROJECT STRUCTURE

```powershell
# List all files in src directory (Tree view)
tree src

# Count total files
Get-ChildItem -Path src -Recurse | Measure-Object

# List all .js files
Get-ChildItem -Path src -Recurse -Filter *.js
```

---

## STEP 6: RUN THE PROJECT

```powershell
# Navigate to project
cd C:\quiz-portal

# Start development server (Will open http://localhost:3000)
npm start
```

---

## STEP 7: BUILD FOR PRODUCTION

```powershell
# Create optimized production build
npm run build

# Serve the build locally
npm install -g serve
serve -s build -l 3000
```

---

## ⚡ QUICK COMMANDS

```powershell
# Start development server
npm start

# Stop development server (Ctrl + C in terminal)

# Install a specific package
npm install package-name

# Update all packages
npm update

# Check for outdated packages
npm outdated

# Clean install dependencies
Remove-Item node_modules -Recurse -Force
npm install

# Run tests
npm test

# Eject configuration (One-way operation!)
npm run eject
```

---

## 🔍 FOLDER STRUCTURE VERIFICATION

```powershell
# Show tree structure of src folder
tree src /F

# Show all files with .js extension
Get-ChildItem -Path src -Recurse -Filter *.js | Select-Object FullName

# Show all files with .css extension
Get-ChildItem -Path src -Recurse -Filter *.css | Select-Object FullName

# Count lines of code
Get-ChildItem -Path src -Recurse -Filter *.js | 
  ForEach-Object { (Get-Content $_).Count } | 
  Measure-Object -Sum
```

---

## 🌐 PORT MANAGEMENT

```powershell
# Check if port 3000 is in use
netstat -ano | findstr :3000

# Kill process on port 3000
npx kill-port 3000

# Run on different port
set PORT=3001 && npm start

# Or for Windows PowerShell
$env:PORT=3001; npm start
```

---

## 📦 DEPENDENCY COMMANDS

```powershell
# View installed packages
npm list

# View outdated packages
npm outdated

# Install specific version
npm install axios@1.3.0

# Install as dev dependency
npm install --save-dev package-name

# Uninstall package
npm uninstall package-name

# Clean cache
npm cache clean --force
```

---

## 🔧 DEVELOPMENT COMMANDS

```powershell
# Start with debugging
npm start -- --inspect

# Build with source maps
npm run build -- --sourcemap

# Analyze bundle size
npm install -g create-react-app
create-react-app --template cra-template quiz-portal
```

---

## 📂 NAVIGATE AND EDIT FILES

```powershell
# Navigate to src folder
cd C:\quiz-portal\src

# List all files
Get-ChildItem -Recurse

# Open file in VS Code
code App.js

# Edit file with Notepad
notepad src\pages\Login.js
```

---

## ✅ COMPLETE ONE-TIME SETUP COMMAND

```powershell
# Run all setup steps at once
cd C:\quiz-portal `
&& npm install react-router-dom axios bootstrap `
&& mkdir src\pages `
&& mkdir src\services `
&& mkdir src\components `
&& mkdir src\components\admin `
&& mkdir src\components\student `
&& mkdir src\components\quiz `
&& mkdir public `
&& npm start
```

---

## 🐛 DEBUGGING COMMANDS

```powershell
# Clear npm cache
npm cache clean --force

# Verify npm installation
npm -v

# Verify Node.js installation
node -v

# Check for npm vulnerabilities
npm audit

# Fix npm vulnerabilities
npm audit fix

# Reinstall all dependencies
Remove-Item node_modules -Recurse -Force -ErrorAction SilentlyContinue
npm install
```

---

## 📊 PROJECT STATS

```powershell
# Count total files
(Get-ChildItem -Path src -Recurse).Count

# Count lines of code
$files = Get-ChildItem -Path src -Recurse -Include *.js, *.css
$lines = 0
foreach ($file in $files) {
    $lines += (Get-Content $file).Count
}
Write-Host "Total Lines: $lines"

# Show disk usage
Get-ChildItem -Path . -Recurse | Measure-Object -Property Length -Sum
```

---

## 🎯 COMMON WORKFLOWS

### Workflow 1: Create and Run Project
```powershell
cd C:\quiz-portal
npm install
npm start
```

### Workflow 2: Deploy to Production
```powershell
npm run build
npm install -g serve
serve -s build
```

### Workflow 3: Fix Issues
```powershell
npm cache clean --force
Remove-Item node_modules -Recurse -Force
npm install
npm start
```

### Workflow 4: Update Dependencies
```powershell
npm outdated
npm update
npm audit fix
npm start
```

---

## 📝 NOTES

- All commands are for **Windows PowerShell**
- Ensure you have **Node.js** installed (v14+)
- Run commands in **Administrator Mode** if permission denied
- Use `$env:PORT=3001` instead of `set PORT=3001` for newer PowerShell

---

**✅ All commands are ready to use!**

