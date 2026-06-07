import { useState } from 'react';
import { Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { listingsAPI } from '../services/api';
import toast from 'react-hot-toast';

const CATEGORIES = ['Apartments','Villas','Cabins','Treehouses','Beach Houses','Farmhouses','Luxury Homes','Camping Sites'];

const Field = ({ label, children }) => (
  <div className="mb-3">
    <label style={{ display: 'block', fontWeight: 500, fontSize: '0.9rem', marginBottom: 6 }}>{label}</label>
    {children}
  </div>
);

export default function CreateListing() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', price: '', location: '', country: '', category: 'Apartments' });
  const [files, setFiles] = useState([]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      files.forEach((f) => fd.append('images', f));
      const { data } = await listingsAPI.create(fd);
      toast.success('Listing created!');
      navigate(`/listings/${data.listing._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error creating listing');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-enter">
      <Container style={{ maxWidth: 680, paddingTop: '2.5rem', paddingBottom: '4rem' }}>
        <h1 style={{ fontFamily: 'var(--ss-font-display)', fontSize: '2.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>List Your Space</h1>
        <p style={{ color: 'var(--ss-text-muted)', marginBottom: '2rem' }}>Share your property with travelers around the world.</p>

        <form onSubmit={handleSubmit}>
          <Field label="Listing Title *">
            <input className="ss-form-control" value={form.title} onChange={set('title')} placeholder="Cozy Mountain Cabin with Fireplace" required maxLength={100} />
          </Field>

          <Field label="Description *">
            <textarea className="ss-form-control" rows={5} value={form.description} onChange={set('description')} placeholder="Describe your space, amenities, nearby attractions..." required maxLength={2000} />
          </Field>

          <div className="row g-3 mb-1">
            <div className="col-md-6">
              <Field label="Price per Night (USD) *">
                <input className="ss-form-control" type="number" min={1} value={form.price} onChange={set('price')} placeholder="150" required />
              </Field>
            </div>
            <div className="col-md-6">
              <Field label="Category *">
                <select className="ss-form-control" value={form.category} onChange={set('category')}>
                  {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </Field>
            </div>
            <div className="col-md-6">
              <Field label="Location / City *">
                <input className="ss-form-control" value={form.location} onChange={set('location')} placeholder="Asheville" required />
              </Field>
            </div>
            <div className="col-md-6">
              <Field label="Country *">
                <input className="ss-form-control" value={form.country} onChange={set('country')} placeholder="United States" required />
              </Field>
            </div>
          </div>

          <Field label="Photos (up to 6)">
            <input
              type="file"
              accept="image/*"
              multiple
              className="ss-form-control"
              style={{ padding: '0.5rem' }}
              onChange={(e) => setFiles(Array.from(e.target.files).slice(0, 6))}
            />
            {files.length > 0 && (
              <div className="d-flex gap-2 flex-wrap mt-2">
                {files.map((f, i) => (
                  <img key={i} src={URL.createObjectURL(f)} alt="" style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 8 }} />
                ))}
              </div>
            )}
          </Field>

          <div className="d-flex gap-3 mt-4">
            <button type="submit" className="btn-ss" disabled={loading} style={{ padding: '0.7rem 2rem', fontSize: '1rem' }}>
              {loading ? 'Creating...' : 'Create Listing'}
            </button>
            <button type="button" className="btn-ss-outline" onClick={() => navigate(-1)}>Cancel</button>
          </div>
        </form>
      </Container>
    </div>
  );
}
