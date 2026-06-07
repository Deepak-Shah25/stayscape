import { useState, useEffect, useCallback } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import { listingsAPI, wishlistAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ListingCard from '../components/listings/ListingCard';
import Spinner from '../components/common/Spinner';

const CATEGORIES = ['','Apartments','Villas','Cabins','Treehouses','Beach Houses','Farmhouses','Luxury Homes','Camping Sites'];

export default function Listings() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useAuth();

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'newest';
  const page = Number(searchParams.get('page') || 1);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [lRes, wRes] = await Promise.all([
        listingsAPI.getAll({ search, category, sort, page }),
        user ? wishlistAPI.get() : Promise.resolve({ data: { wishlist: [] } }),
      ]);
      setListings(lRes.data.listings);
      setTotalPages(lRes.data.totalPages);
      setWishlist(wRes.data.wishlist.map((i) => i._id || i));
    } catch {
      setListings([]);
    } finally {
      setLoading(false);
    }
  }, [search, category, sort, page, user]);

  useEffect(() => { load(); }, [load]);

  const update = (key, val) => {
    const next = new URLSearchParams(searchParams);
    if (val) next.set(key, val); else next.delete(key);
    if (key !== 'page') next.delete('page');
    setSearchParams(next);
  };

  return (
    <div className="page-enter">
      <Container>
        <div className="ss-page-header">
          <h1 className="ss-page-title">Explore Stays</h1>
          <p style={{ color: 'var(--ss-text-muted)' }}>Find the perfect place for your next getaway</p>
        </div>

        {/* Filters */}
        <div className="d-flex flex-wrap gap-3 align-items-center mb-4 p-3" style={{ background: 'var(--ss-surface)', borderRadius: 14, border: '1px solid var(--ss-border)' }}>
          <input
            className="ss-form-control"
            style={{ maxWidth: 260 }}
            placeholder="Search listings..."
            defaultValue={search}
            onKeyDown={(e) => { if (e.key === 'Enter') update('search', e.target.value); }}
            onChange={(e) => { if (!e.target.value) update('search', ''); }}
          />
          <select className="ss-form-control" style={{ maxWidth: 180 }} value={category} onChange={(e) => update('category', e.target.value)}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c || 'All Categories'}</option>)}
          </select>
          <select className="ss-form-control" style={{ maxWidth: 200 }} value={sort} onChange={(e) => update('sort', e.target.value)}>
            <option value="newest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Most Rated</option>
            <option value="trending">Trending</option>
          </select>
        </div>

        {loading ? <Spinner /> : (
          <>
            <Row className="g-3">
              {listings.map((l) => (
                <Col key={l._id} xs={12} sm={6} md={4} lg={3}>
                  <ListingCard listing={l} wishlist={wishlist} onWishlistChange={load} />
                </Col>
              ))}
              {listings.length === 0 && (
                <Col xs={12}>
                  <div className="text-center py-5" style={{ color: 'var(--ss-text-muted)' }}>
                    <div style={{ fontSize: '3rem', marginBottom: 12 }}>🔍</div>
                    <p>No listings match your search. Try different filters.</p>
                  </div>
                </Col>
              )}
            </Row>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="d-flex justify-content-center gap-2 mt-4 mb-3">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => update('page', p)}
                    className={p === page ? 'btn-ss' : 'btn-ss-outline'}
                    style={{ minWidth: 40, padding: '0.4rem 0.8rem' }}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </Container>
    </div>
  );
}
