import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form);
      toast.success('Welcome back! 👋');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-enter" style={{ display: 'flex', alignItems: 'center', minHeight: '80vh' }}>
      <Container style={{ maxWidth: 440 }}>
        <div style={{ background: 'var(--ss-surface)', border: '1.5px solid var(--ss-border)', borderRadius: 20, padding: '2.5rem 2rem' }}>
          <h1 style={{ fontFamily: 'var(--ss-font-display)', fontSize: '2.2rem', fontWeight: 600, textAlign: 'center', marginBottom: '0.25rem' }}>Welcome back</h1>
          <p style={{ textAlign: 'center', color: 'var(--ss-text-muted)', marginBottom: '2rem' }}>Log in to your StayScape account</p>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label style={{ fontWeight: 500, fontSize: '0.9rem', display: 'block', marginBottom: 6 }}>Email</label>
              <input className="ss-form-control" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" required />
            </div>
            <div className="mb-4">
              <label style={{ fontWeight: 500, fontSize: '0.9rem', display: 'block', marginBottom: 6 }}>Password</label>
              <input className="ss-form-control" type="password" value={form.password} onChange={set('password')} placeholder="••••••••" required />
            </div>
            <button type="submit" className="btn-ss w-100" style={{ padding: '0.75rem', fontSize: '1rem', borderRadius: 12 }} disabled={loading}>
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--ss-text-muted)' }}>
            No account yet? <Link to="/register" style={{ color: 'var(--ss-primary)', fontWeight: 500 }}>Sign up</Link>
          </p>
        </div>
      </Container>
    </div>
  );
}
