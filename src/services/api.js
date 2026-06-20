import axios from 'axios';

// Base URL for API (Mock backend - replace with actual API)
const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to all requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth APIs
export const authAPI = {
  login: (email, password) => 
    api.post('/auth/login', { email, password }),
  
  register: (userData) => 
    api.post('/auth/register', userData),
  
  logout: () => 
    api.post('/auth/logout'),
};

// Quiz APIs
export const quizAPI = {
  getAllQuizzes: () => 
    api.get('/quizzes'),
  
  getQuizById: (quizId) => 
    api.get(`/quizzes/${quizId}`),
  
  createQuiz: (quizData) => 
    api.post('/quizzes', quizData),
  
  updateQuiz: (quizId, quizData) => 
    api.put(`/quizzes/${quizId}`, quizData),
  
  deleteQuiz: (quizId) => 
    api.delete(`/quizzes/${quizId}`),
  
  getQuestionsByQuiz: (quizId) => 
    api.get(`/quizzes/${quizId}/questions`),
};

// Question APIs
export const questionAPI = {
  createQuestion: (quizId, questionData) => 
    api.post(`/quizzes/${quizId}/questions`, questionData),
  
  updateQuestion: (questionId, questionData) => 
    api.put(`/questions/${questionId}`, questionData),
  
  deleteQuestion: (questionId) => 
    api.delete(`/questions/${questionId}`),
};

// Result APIs
export const resultAPI = {
  submitQuiz: (quizId, answers) => 
    api.post(`/quizzes/${quizId}/submit`, { answers }),
  
  getResults: (quizId) => 
    api.get(`/results/${quizId}`),
  
  getUserResults: () => 
    api.get('/results/user/all'),
  
  getResultDetail: (resultId) => 
    api.get(`/results/${resultId}`),
};

export default api;
