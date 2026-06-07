import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return; }
    setLoading(true);
    try {
      await register(form);
      toast.success('Account created! Welcome to StayScape 🏡');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-enter" style={{ display: 'flex', alignItems: 'center', minHeight: '80vh' }}>
      <Container style={{ maxWidth: 460 }}>
        <div style={{ background: 'var(--ss-surface)', border: '1.5px solid var(--ss-border)', borderRadius: 20, padding: '2.5rem 2rem' }}>
          <h1 style={{ fontFamily: 'var(--ss-font-display)', fontSize: '2.2rem', fontWeight: 600, textAlign: 'center', marginBottom: '0.25rem' }}>Create Account</h1>
          <p style={{ textAlign: 'center', color: 'var(--ss-text-muted)', marginBottom: '2rem' }}>Join StayScape and start exploring</p>

          <form onSubmit={handleSubmit}>
            {[
              { key: 'username', label: 'Username', type: 'text', placeholder: 'johndoe' },
              { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
              { key: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
              { key: 'confirmPassword', label: 'Confirm Password', type: 'password', placeholder: '••••••••' },
            ].map(({ key, label, type, placeholder }) => (
              <div className="mb-3" key={key}>
                <label style={{ fontWeight: 500, fontSize: '0.9rem', display: 'block', marginBottom: 6 }}>{label}</label>
                <input className="ss-form-control" type={type} value={form[key]} onChange={set(key)} placeholder={placeholder} required />
              </div>
            ))}
            <button type="submit" className="btn-ss w-100" style={{ padding: '0.75rem', fontSize: '1rem', borderRadius: 12, marginTop: 8 }} disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--ss-text-muted)' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--ss-primary)', fontWeight: 500 }}>Log in</Link>
          </p>
        </div>
      </Container>
    </div>
  );
}
