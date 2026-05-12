import { useNavigate } from 'react-router-dom'
import { Container, Button, Badge } from 'react-bootstrap'

export default function Home() {
  const navigate = useNavigate()

  return (
    <Container className="py-5">
      <div className="py-5">
        <Badge bg="secondary" className="mb-3 fs-6">Welcome</Badge>
        <h1 className="display-4 fw-bold mb-3">
          Crafting clean, <span className="text-primary">modern</span> interfaces.
        </h1>
        <p className="lead text-muted mb-4" style={{ maxWidth: '600px' }}>
          I'm a front-end developer passionate about building responsive, user-friendly web
          applications using React and TypeScript.
        </p>
        <div className="d-flex gap-3 flex-wrap">
          <Button variant="primary" size="lg" onClick={() => navigate('/portfolio')}>
            View My Work
          </Button>
          <Button variant="outline-primary" size="lg" onClick={() => navigate('/contact')}>
            Get in Touch
          </Button>
        </div>
      </div>
    </Container>
  )
}
