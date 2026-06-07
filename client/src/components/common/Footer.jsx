import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--ss-surface)', borderTop: '1px solid var(--ss-border)', padding: '2.5rem 0', marginTop: '4rem' }}>
      <Container>
        <div className="row">
          <div className="col-md-4 mb-3">
            <h5 style={{ fontFamily: 'var(--ss-font-display)', fontSize: '1.5rem', color: 'var(--ss-primary)', fontWeight: 600 }}>StayScape</h5>
            <p style={{ color: 'var(--ss-text-muted)', fontSize: '0.9rem' }}>Find your perfect getaway. Unique stays for every traveler.</p>
          </div>
          <div className="col-md-2 mb-3">
            <h6 style={{ fontWeight: 600, marginBottom: '0.75rem', fontSize: '0.85rem' }}>Explore</h6>
            <div className="d-flex flex-column gap-2">
              <Link to="/listings" style={{ color: 'var(--ss-text-muted)', fontSize: '0.85rem' }}>All Listings</Link>
              <Link to="/listings?category=Villas" style={{ color: 'var(--ss-text-muted)', fontSize: '0.85rem' }}>Villas</Link>
              <Link to="/listings?category=Cabins" style={{ color: 'var(--ss-text-muted)', fontSize: '0.85rem' }}>Cabins</Link>
            </div>
          </div>
          <div className="col-md-2 mb-3">
            <h6 style={{ fontWeight: 600, marginBottom: '0.75rem', fontSize: '0.85rem' }}>Host</h6>
            <div className="d-flex flex-column gap-2">
              <Link to="/listings/create" style={{ color: 'var(--ss-text-muted)', fontSize: '0.85rem' }}>List Your Space</Link>
              <Link to="/my-listings" style={{ color: 'var(--ss-text-muted)', fontSize: '0.85rem' }}>Manage Listings</Link>
            </div>
          </div>
        </div>
        <hr style={{ borderColor: 'var(--ss-border)' }} />
        <p style={{ color: 'var(--ss-text-muted)', fontSize: '0.8rem', textAlign: 'center', margin: 0 }}>
          © {new Date().getFullYear()} StayScape. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
