import React, { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';

function CreateQuiz({ onQuizCreate }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: 30,
    difficulty: 'Beginner',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title || !formData.description) {
      setError('Please fill in all fields');
      return;
    }

    if (formData.duration < 5) {
      setError('Duration must be at least 5 minutes');
      return;
    }

    onQuizCreate(formData);
    setFormData({
      title: '',
      description: '',
      duration: 30,
      difficulty: 'Beginner',
    });
  };

  return (
    <Form onSubmit={handleSubmit}>
      {error && <Alert variant="danger">{error}</Alert>}

      <Form.Group className="mb-3">
        <Form.Label>Quiz Title</Form.Label>
        <Form.Control
          type="text"
          placeholder="Enter quiz title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          placeholder="Enter quiz description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Duration (minutes)</Form.Label>
        <Form.Control
          type="number"
          min="5"
          max="180"
          name="duration"
          value={formData.duration}
          onChange={handleChange}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Difficulty Level</Form.Label>
        <Form.Select
          name="difficulty"
          value={formData.difficulty}
          onChange={handleChange}
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </Form.Select>
      </Form.Group>

      <Button variant="primary" type="submit" className="w-100">
        Create Quiz
      </Button>
    </Form>
  );
}

export default CreateQuiz;
