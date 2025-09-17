import { useRouter } from 'next/router';
import { useState } from 'react';
import { Form, Button, Container } from 'react-bootstrap';
import { useCommentContext } from '../context/CommentContext';

export default function NewComment() {
  const router = useRouter();
  const { addComment } = useCommentContext();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [body, setBody] = useState('');
  const [emailError, setEmailError] = useState('');

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email.');
      return;
    }

    addComment({
      postId: 999,
      name,
      email,
      body,
    });

    router.push('/dashboard');
    // router.push({
    //   pathname: '/dashboard',
    //   query: { newComment: JSON.stringify(newComment) },
    // });
  };

  return (
    <Container className="mt-5" style={{ maxWidth: 400 }}>
      <h2>Create New Comment</h2>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="nameInput">
          <Form.Label>Name</Form.Label>
          <Form.Control value={name} onChange={(e) => setName(e.target.value)} required />
        </Form.Group>

        <Form.Group className="mb-3" controlId="emailInput">
          <Form.Label>Email</Form.Label>
          <Form.Control
            value={email}
            type="email"
            isInvalid={!!emailError}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError('');
            }}
            required
          />
          <Form.Control.Feedback type="invalid">{emailError}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="bodyInput">
          <Form.Label>Body</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Submit Comment
        </Button>
      </Form>
    </Container>
  );
}
