import { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { listingsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/common/Spinner';
import toast from 'react-hot-toast';

const CATEGORIES = ['Apartments','Villas','Cabins','Treehouses','Beach Houses','Farmhouses','Luxury Homes','Camping Sites'];
const Field = ({ label, children }) => (
  <div className="mb-3">
    <label style={{ display: 'block', fontWeight: 500, fontSize: '0.9rem', marginBottom: 6 }}>{label}</label>
    {children}
  </div>
);

export default function EditListing() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', price: '', location: '', country: '', category: '' });
  const [files, setFiles] = useState([]);

  useEffect(() => {
    listingsAPI.getOne(id).then(({ data }) => {
      const l = data.listing;
      if (l.owner._id !== user._id) { toast.error('Not authorized'); navigate('/'); return; }
      setForm({ title: l.title, description: l.description, price: l.price, location: l.location, country: l.country, category: l.category });
    }).catch(() => navigate('/listings')).finally(() => setLoading(false));
  }, [id]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      files.forEach((f) => fd.append('images', f));
      await listingsAPI.update(id, fd);
      toast.success('Listing updated!');
      navigate(`/listings/${id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error updating listing');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Spinner />;

  return (
    <div className="page-enter">
      <Container style={{ maxWidth: 680, paddingTop: '2.5rem', paddingBottom: '4rem' }}>
        <h1 style={{ fontFamily: 'var(--ss-font-display)', fontSize: '2.5rem', fontWeight: 600, marginBottom: '2rem' }}>Edit Listing</h1>
        <form onSubmit={handleSubmit}>
          <Field label="Title *"><input className="ss-form-control" value={form.title} onChange={set('title')} required /></Field>
          <Field label="Description *"><textarea className="ss-form-control" rows={5} value={form.description} onChange={set('description')} required /></Field>
          <div className="row g-3 mb-1">
            <div className="col-md-6"><Field label="Price (USD) *"><input className="ss-form-control" type="number" min={1} value={form.price} onChange={set('price')} required /></Field></div>
            <div className="col-md-6"><Field label="Category *"><select className="ss-form-control" value={form.category} onChange={set('category')}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></Field></div>
            <div className="col-md-6"><Field label="Location *"><input className="ss-form-control" value={form.location} onChange={set('location')} required /></Field></div>
            <div className="col-md-6"><Field label="Country *"><input className="ss-form-control" value={form.country} onChange={set('country')} required /></Field></div>
          </div>
          <Field label="Replace Photos (optional)">
            <input type="file" accept="image/*" multiple className="ss-form-control" style={{ padding: '0.5rem' }} onChange={(e) => setFiles(Array.from(e.target.files).slice(0, 6))} />
          </Field>
          <div className="d-flex gap-3 mt-4">
            <button type="submit" className="btn-ss" disabled={saving} style={{ padding: '0.7rem 2rem' }}>{saving ? 'Saving...' : 'Save Changes'}</button>
            <button type="button" className="btn-ss-outline" onClick={() => navigate(-1)}>Cancel</button>
          </div>
        </form>
      </Container>
    </div>
  );
}
