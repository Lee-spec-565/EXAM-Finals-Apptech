import { Container, Row, Col, Card, Badge } from 'react-bootstrap'

type InfoCard = {
  label: string
  value: string
  sub: string
}

const infoCards: InfoCard[] = [
  { label: 'Education', value: 'BS Information Technology', sub: 'University of Baguio' },
  { label: 'Location', value: 'Baguio City', sub: 'Philippines' },
  { label: 'Focus', value: 'React + TypeScript', sub: 'Modern web development' },
  { label: 'Interests', value: 'UI/UX, IoT, Networking', sub: 'Always learning' },
]

export default function About() {
  return (
    <Container className="py-5">
      <Badge bg="secondary" className="mb-3 fs-6">About Me</Badge>
      <h2 className="fw-bold mb-3">
        A short story about <span className="text-primary">me.</span>
      </h2>
      <p className="text-muted mb-5" style={{ maxWidth: '600px' }}>
        I'm an Information Technology student at the University of Baguio with a strong interest
        in front-end development, UI design, and emerging web technologies.
      </p>
      <Row xs={1} md={2} className="g-4">
        {infoCards.map((card) => (
          <Col key={card.label}>
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="p-4">
                <Card.Subtitle className="text-muted mb-2 text-uppercase small">
                  {card.label}
                </Card.Subtitle>
                <Card.Title className="fw-semibold">{card.value}</Card.Title>
                <Card.Text className="text-muted small mb-0">{card.sub}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}
