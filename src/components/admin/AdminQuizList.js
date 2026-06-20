import React from 'react';
import { Table, Button, Badge } from 'react-bootstrap';

function AdminQuizList({ quizzes, onEdit, onDelete }) {
  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>Quiz Title</th>
          <th>Questions</th>
          <th>Duration</th>
          <th>Created</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {quizzes.map((quiz) => (
          <tr key={quiz.id}>
            <td>{quiz.title}</td>
            <td>{quiz.totalQuestions}</td>
            <td>{quiz.duration} min</td>
            <td>{quiz.createdAt}</td>
            <td>
              <Button
                variant="info"
                size="sm"
                className="me-2"
                onClick={() => onEdit(quiz.id)}
              >
                Edit
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => onDelete(quiz.id)}
              >
                Delete
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default AdminQuizList;
