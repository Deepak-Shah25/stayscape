import { Container } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="page-enter">
      <Container style={{ maxWidth: 580, paddingTop: '3rem', paddingBottom: '4rem' }}>
        <h1 style={{ fontFamily: 'var(--ss-font-display)', fontSize: '2.5rem', fontWeight: 600, marginBottom: '2rem' }}>My Profile</h1>

        <div style={{ background: 'var(--ss-surface)', border: '1.5px solid var(--ss-border)', borderRadius: 20, padding: '2rem' }}>
          <div className="d-flex align-items-center gap-4 mb-3">
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--ss-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.8rem', fontWeight: 700 }}>
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <div>
              <h2 style={{ fontFamily: 'var(--ss-font-display)', fontSize: '1.6rem', margin: 0 }}>{user?.username}</h2>
              <p style={{ color: 'var(--ss-text-muted)', margin: 0 }}>{user?.email}</p>
            </div>
          </div>
          <hr style={{ borderColor: 'var(--ss-border)' }} />
          <div className="d-flex gap-4 mt-2">
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.3rem', fontWeight: 600 }}>{user?.wishlist?.length || 0}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--ss-text-muted)' }}>Saved</div>
            </div>
          </div>
          <p style={{ color: 'var(--ss-text-muted)', fontSize: '0.85rem', marginTop: '1.5rem', marginBottom: 0 }}>
            Member since {new Date(user?.createdAt || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
          </p>
        </div>
      </Container>
    </div>
  );
}
