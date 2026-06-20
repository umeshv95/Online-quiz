import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';

function StudentQuizList({ quizzes, onStartQuiz }) {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner':
        return 'success';
      case 'Intermediate':
        return 'warning';
      case 'Advanced':
        return 'danger';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="quiz-list">
      <div className="row">
        {quizzes.map((quiz) => (
          <div key={quiz.id} className="col-md-6 mb-4">
            <Card className="shadow-sm h-100">
              <Card.Body>
                <Card.Title>{quiz.title}</Card.Title>
                <Card.Text>{quiz.description}</Card.Text>

                <div className="mb-3">
                  <Badge bg={getDifficultyColor(quiz.difficulty)}>
                    {quiz.difficulty}
                  </Badge>
                  <span className="ms-2 text-muted">
                    {quiz.duration} min | {quiz.totalQuestions} questions
                  </span>
                </div>

                <div>
                  <span className="text-muted">
                    {quiz.attempts} attempt{quiz.attempts !== 1 ? 's' : ''}
                  </span>
                </div>
              </Card.Body>
              <Card.Footer className="bg-light">
                <Button
                  variant="primary"
                  className="w-100"
                  onClick={() => onStartQuiz(quiz.id)}
                >
                  Start Quiz
                </Button>
              </Card.Footer>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StudentQuizList;
