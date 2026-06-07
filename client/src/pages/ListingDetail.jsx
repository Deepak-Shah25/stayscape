import { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { listingsAPI, reviewsAPI, wishlistAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/common/Spinner';
import toast from 'react-hot-toast';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&auto=format&fit=crop';

export default function ListingDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [review, setReview] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    try {
      const [lRes, wRes] = await Promise.all([
        listingsAPI.getOne(id),
        user ? wishlistAPI.get() : Promise.resolve({ data: { wishlist: [] } }),
      ]);
      setListing(lRes.data.listing);
      const ids = wRes.data.wishlist.map((i) => i._id || i);
      setIsSaved(ids.includes(id));
    } catch {
      toast.error('Listing not found');
      navigate('/listings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [id]);

  const toggleWishlist = async () => {
    if (!user) { toast.error('Log in to save listings'); return; }
    try {
      if (isSaved) { await wishlistAPI.remove(id); toast.success('Removed from wishlist'); }
      else { await wishlistAPI.add(id); toast.success('Saved to wishlist ❤️'); }
      setIsSaved((v) => !v);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this listing?')) return;
    try {
      await listingsAPI.delete(id);
      toast.success('Listing deleted');
      navigate('/my-listings');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!review.comment.trim()) { toast.error('Please write a comment'); return; }
    setSubmitting(true);
    try {
      await reviewsAPI.add(id, review);
      toast.success('Review added!');
      setReview({ rating: 5, comment: '' });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error adding review');
    } finally {
      setSubmitting(false);
    }
  };

  const deleteReview = async (reviewId) => {
    try {
      await reviewsAPI.delete(reviewId);
      toast.success('Review deleted');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error');
    }
  };

  if (loading) return <Spinner />;
  if (!listing) return null;

  const isOwner = user && listing.owner?._id === user._id;
  const mainImg = listing.image || listing.images?.[0] || PLACEHOLDER;

  return (
    <div className="page-enter">
      <Container style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        {/* Header */}
        <div className="d-flex justify-content-between align-items-start mb-3 flex-wrap gap-2">
          <div>
            <span className="category-badge">{listing.category}</span>
            <h1 style={{ fontFamily: 'var(--ss-font-display)', fontSize: '2.5rem', fontWeight: 600, margin: '0.3rem 0' }}>{listing.title}</h1>
            <p style={{ color: 'var(--ss-text-muted)' }}>📍 {listing.location}, {listing.country}</p>
          </div>
          <div className="d-flex gap-2 align-items-center">
            <button className="wishlist-btn" onClick={toggleWishlist} style={{ fontSize: '1.8rem' }}>{isSaved ? '❤️' : '🤍'}</button>
            {isOwner && (
              <>
                <button className="btn-ss-outline" onClick={() => navigate(`/listings/${id}/edit`)}>Edit</button>
                <button className="btn-ss" style={{ background: '#dc2626' }} onClick={handleDelete}>Delete</button>
              </>
            )}
          </div>
        </div>

        {/* Images */}
        <div style={{ borderRadius: 16, overflow: 'hidden', marginBottom: '2rem' }}>
          <Row className="g-2">
            <Col xs={12} md={listing.images?.length > 1 ? 8 : 12}>
              <img src={mainImg} alt={listing.title} style={{ width: '100%', height: 420, objectFit: 'cover', borderRadius: listing.images?.length > 1 ? '16px 0 0 16px' : 16 }} onError={(e) => { e.target.src = PLACEHOLDER; }} />
            </Col>
            {listing.images?.slice(1, 3).map((img, i) => (
              <Col key={i} xs={6} md={2}>
                <img src={img} alt="" style={{ width: '100%', height: 205, objectFit: 'cover', borderRadius: 8 }} onError={(e) => { e.target.src = PLACEHOLDER; }} />
              </Col>
            ))}
          </Row>
        </div>

        <Row>
          <Col md={7}>
            {/* Host */}
            <div className="d-flex align-items-center gap-3 mb-3">
              <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'var(--ss-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>
                {listing.owner?.username?.[0]?.toUpperCase()}
              </div>
              <div>
                <p style={{ margin: 0, fontWeight: 600 }}>Hosted by {listing.owner?.username}</p>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--ss-text-muted)' }}>{listing.owner?.email}</p>
              </div>
            </div>
            <hr className="ss-divider" />
            <h3 style={{ fontFamily: 'var(--ss-font-display)', fontSize: '1.3rem', marginBottom: '0.75rem' }}>About this place</h3>
            <p style={{ color: 'var(--ss-text-muted)', lineHeight: 1.7 }}>{listing.description}</p>
            <hr className="ss-divider" />

            {/* Reviews */}
            <div>
              <h3 style={{ fontFamily: 'var(--ss-font-display)', fontSize: '1.5rem', marginBottom: '1rem' }}>
                {listing.avgRating > 0 ? <><span className="ss-star">★</span> {listing.avgRating.toFixed(1)} · {listing.reviewCount} review{listing.reviewCount !== 1 ? 's' : ''}</> : 'Reviews'}
              </h3>
              {listing.reviews?.map((r) => (
                <div key={r._id} className="review-card">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <strong>{r.author?.username}</strong>
                      <div style={{ color: '#f59e0b', marginBottom: 4 }}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
                      <p style={{ margin: 0, color: 'var(--ss-text-muted)', fontSize: '0.9rem' }}>{r.comment}</p>
                    </div>
                    {user && r.author?._id === user._id && (
                      <button onClick={() => deleteReview(r._id)} style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', fontSize: '0.85rem' }}>Delete</button>
                    )}
                  </div>
                </div>
              ))}
              {listing.reviews?.length === 0 && <p style={{ color: 'var(--ss-text-muted)' }}>No reviews yet. Be the first!</p>}

              {user && (
                <form onSubmit={submitReview} style={{ marginTop: '1.5rem' }}>
                  <h5 style={{ fontWeight: 600, marginBottom: '0.75rem' }}>Leave a Review</h5>
                  <div className="d-flex gap-2 mb-3">
                    {[1,2,3,4,5].map((n) => (
                      <button type="button" key={n} onClick={() => setReview((r) => ({ ...r, rating: n }))}
                        style={{ background: 'none', border: 'none', fontSize: '1.6rem', cursor: 'pointer', filter: n <= review.rating ? 'none' : 'grayscale(1)' }}>⭐</button>
                    ))}
                  </div>
                  <textarea
                    className="ss-form-control mb-3"
                    rows={3}
                    placeholder="Share your experience..."
                    value={review.comment}
                    onChange={(e) => setReview((r) => ({ ...r, comment: e.target.value }))}
                  />
                  <button type="submit" className="btn-ss" disabled={submitting}>{submitting ? 'Posting...' : 'Post Review'}</button>
                </form>
              )}
            </div>
          </Col>

          {/* Booking card */}
          <Col md={5}>
            <div style={{ background: 'var(--ss-surface)', border: '1.5px solid var(--ss-border)', borderRadius: 16, padding: '1.5rem', position: 'sticky', top: 100, boxShadow: 'var(--ss-shadow)' }}>
              <div style={{ fontFamily: 'var(--ss-font-display)', fontSize: '1.8rem', fontWeight: 600, marginBottom: 4 }}>
                ${listing.price} <span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--ss-text-muted)' }}>/ night</span>
              </div>
              {listing.avgRating > 0 && (
                <div style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>
                  <span className="ss-star">★</span> {listing.avgRating.toFixed(1)} · {listing.reviewCount} reviews
                </div>
              )}
              <hr className="ss-divider" />
              <p style={{ color: 'var(--ss-text-muted)', fontSize: '0.9rem' }}>Booking functionality coming soon. Contact the host to reserve your stay.</p>
              <button
                className="btn-ss w-100"
                style={{ padding: '0.8rem', fontSize: '1rem', borderRadius: 12 }}
                onClick={() => { if (!user) { toast.error('Log in to book'); return; } toast.success('Booking request sent! (demo)'); }}
              >
                Reserve Now
              </button>
              <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--ss-text-muted)', marginTop: 8 }}>You won't be charged yet</p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}
