import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container, Dropdown } from 'react-bootstrap';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <nav className="ss-navbar">
      <Container>
        <div className="d-flex align-items-center justify-content-between">
          <Link to="/" className="ss-navbar-brand text-decoration-none">StayScape</Link>

          <div className="d-flex align-items-center gap-2">
            <Link to="/listings" className="ss-nav-link">Explore</Link>

            <button
              onClick={() => setDark((d) => !d)}
              className="wishlist-btn ms-1"
              title="Toggle dark mode"
              aria-label="Toggle dark mode"
            >
              {dark ? '☀️' : '🌙'}
            </button>

            {user ? (
              <Dropdown>
                <Dropdown.Toggle
                  variant="link"
                  className="ss-nav-link border-0 p-0 ms-2 text-decoration-none"
                  style={{ color: 'var(--ss-text)' }}
                >
                  <span
                    style={{
                      width: 36, height: 36, borderRadius: '50%', background: 'var(--ss-primary)',
                      color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 600, fontSize: '0.9rem',
                    }}
                  >
                    {user.username[0].toUpperCase()}
                  </span>
                </Dropdown.Toggle>
                <Dropdown.Menu align="end" style={{ borderRadius: 12, border: '1px solid var(--ss-border)', background: 'var(--ss-surface)', minWidth: 200 }}>
                  <Dropdown.Header style={{ color: 'var(--ss-text-muted)', fontSize: '0.8rem' }}>{user.email}</Dropdown.Header>
                  <Dropdown.Item as={Link} to="/profile">My Profile</Dropdown.Item>
                  <Dropdown.Item as={Link} to="/my-listings">My Listings</Dropdown.Item>
                  <Dropdown.Item as={Link} to="/wishlist">❤️ Wishlist</Dropdown.Item>
                  <Dropdown.Item as={Link} to="/listings/create">+ Add Listing</Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout} style={{ color: '#dc2626' }}>Log Out</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              <div className="d-flex gap-2 ms-2">
                <Link to="/login"><button className="btn-ss-outline">Log In</button></Link>
                <Link to="/register"><button className="btn-ss">Sign Up</button></Link>
              </div>
            )}
          </div>
        </div>
      </Container>
    </nav>
  );
}
