import { useState } from 'react'
import { Container, Form, Button, Alert, Badge, Row, Col } from 'react-bootstrap'

type FormData = {
  name: string
  email: string
  message: string
}

type StatusType = 'idle' | 'success' | 'error'

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<string>('')
  const [statusType, setStatusType] = useState<StatusType>('idle')
  const [validated, setValidated] = useState<boolean>(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const validate = (): string => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return 'Please fill in all fields.'
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      return 'Invalid email format.'
    }
    return ''
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setValidated(true)

    const error = validate()
    if (error) {
      setStatus(error)
      setStatusType('error')
      return
    }

    setStatus('Message sent successfully! I will get back to you soon.')
    setStatusType('success')
    setFormData({ name: '', email: '', message: '' })
    setValidated(false)
  }

  return (
    <Container className="py-5">
      <Badge bg="secondary" className="mb-3 fs-6">Contact</Badge>
      <h2 className="fw-bold mb-3">
        Let's work <span className="text-primary">together.</span>
      </h2>
      <p className="text-muted mb-4" style={{ maxWidth: '600px' }}>
        Have a project in mind or just want to say hi? Drop me a message and I'll get back
        to you as soon as possible.
      </p>
      <Row>
        <Col md={7}>
          {status && (
            <Alert
              variant={statusType === 'success' ? 'success' : 'danger'}
              dismissible
              onClose={() => setStatus('')}
            >
              {status}
            </Alert>
          )}
          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Your Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <Form.Control.Feedback type="invalid">
                Please enter your name.
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Your Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <Form.Control.Feedback type="invalid">
                Please enter a valid email address.
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Your Message</Form.Label>
              <Form.Control
                as="textarea"
                name="message"
                rows={5}
                placeholder="Tell me about your project..."
                value={formData.message}
                onChange={handleChange}
                required
              />
              <Form.Control.Feedback type="invalid">
                Please enter a message.
              </Form.Control.Feedback>
            </Form.Group>

            <Button type="submit" variant="primary">
              Send Message
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  )
}
