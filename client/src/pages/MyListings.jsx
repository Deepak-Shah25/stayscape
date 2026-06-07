import { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { listingsAPI } from '../services/api';
import Spinner from '../components/common/Spinner';
import toast from 'react-hot-toast';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&auto=format&fit=crop';

export default function MyListings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = async () => {
    try {
      const { data } = await listingsAPI.getMyListings();
      setListings(data.listings);
    } catch { toast.error('Failed to load listings'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this listing?')) return;
    try {
      await listingsAPI.delete(id);
      toast.success('Listing deleted');
      setListings((l) => l.filter((x) => x._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="page-enter">
      <Container>
        <div className="ss-page-header d-flex justify-content-between align-items-center">
          <h1 className="ss-page-title">My Listings</h1>
          <Link to="/listings/create"><button className="btn-ss">+ New Listing</button></Link>
        </div>

        {loading ? <Spinner /> : listings.length === 0 ? (
          <div className="text-center py-5">
            <div style={{ fontSize: '3rem', marginBottom: 12 }}>🏠</div>
            <h3 style={{ fontFamily: 'var(--ss-font-display)' }}>No listings yet</h3>
            <p style={{ color: 'var(--ss-text-muted)' }}>Start hosting by creating your first listing.</p>
            <Link to="/listings/create"><button className="btn-ss mt-2">Create Listing</button></Link>
          </div>
        ) : (
          <Row className="g-3 pb-4">
            {listings.map((l) => (
              <Col key={l._id} xs={12} sm={6} md={4}>
                <div style={{ background: 'var(--ss-surface)', border: '1.5px solid var(--ss-border)', borderRadius: 14, overflow: 'hidden' }}>
                  <img src={l.image || l.images?.[0] || PLACEHOLDER} alt={l.title} style={{ width: '100%', height: 180, objectFit: 'cover' }} onError={(e) => { e.target.src = PLACEHOLDER; }} />
                  <div style={{ padding: '1rem 1.1rem' }}>
                    <span className="category-badge">{l.category}</span>
                    <h5 style={{ fontFamily: 'var(--ss-font-display)', fontWeight: 600, marginBottom: 2 }}>{l.title}</h5>
                    <p style={{ color: 'var(--ss-text-muted)', fontSize: '0.85rem', margin: '0 0 0.75rem' }}>📍 {l.location}, {l.country}</p>
                    <p style={{ fontWeight: 600, color: 'var(--ss-primary)', marginBottom: '0.75rem' }}>${l.price}/night</p>
                    <div className="d-flex gap-2">
                      <button className="btn-ss-outline" style={{ flex: 1, padding: '0.4rem' }} onClick={() => navigate(`/listings/${l._id}`)}>View</button>
                      <button className="btn-ss-outline" style={{ flex: 1, padding: '0.4rem' }} onClick={() => navigate(`/listings/${l._id}/edit`)}>Edit</button>
                      <button className="btn-ss" style={{ flex: 1, padding: '0.4rem', background: '#dc2626', border: 'none' }} onClick={() => handleDelete(l._id)}>Delete</button>
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
}
