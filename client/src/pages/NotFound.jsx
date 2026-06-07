import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page-enter" style={{ display: 'flex', alignItems: 'center', minHeight: '70vh' }}>
      <Container className="text-center">
        <div style={{ fontSize: '5rem', marginBottom: 16 }}>🏚️</div>
        <h1 style={{ fontFamily: 'var(--ss-font-display)', fontSize: '3.5rem', fontWeight: 600 }}>404</h1>
        <p style={{ color: 'var(--ss-text-muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>This page doesn't exist or has been moved.</p>
        <Link to="/"><button className="btn-ss" style={{ padding: '0.7rem 2rem', fontSize: '1rem' }}>Back to Home</button></Link>
      </Container>
    </div>
  );
}
