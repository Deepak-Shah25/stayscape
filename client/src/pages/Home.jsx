import { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { listingsAPI, wishlistAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ListingCard from '../components/listings/ListingCard';
import Spinner from '../components/common/Spinner';

const CATEGORIES = ['Apartments','Villas','Cabins','Treehouses','Beach Houses','Farmhouses','Luxury Homes','Camping Sites'];
const CATEGORY_ICONS = { 'Apartments':'🏢','Villas':'🏰','Cabins':'🛖','Treehouses':'🌳','Beach Houses':'🏖️','Farmhouses':'🌾','Luxury Homes':'👑','Camping Sites':'⛺' };

export default function Home() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);
  const [search, setSearch] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  const loadData = async () => {
    setLoading(true);
    try {
      const [lRes, wRes] = await Promise.all([
        listingsAPI.getAll({ limit: 8, sort: 'newest' }),
        user ? wishlistAPI.get() : Promise.resolve({ data: { wishlist: [] } }),
      ]);
      setListings(lRes.data.listings);
      setWishlist(wRes.data.wishlist.map((i) => i._id || i));
    } catch {
      setListings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, [user]);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/listings?search=${encodeURIComponent(search)}`);
  };

  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="hero-section">
        <Container>
          <h1 className="hero-title">Find Your Perfect<br />Place to Stay</h1>
          <p className="hero-sub">Discover unique homes, villas, cabins and more — handpicked for every kind of traveler.</p>
          <form onSubmit={handleSearch}>
            <div className="hero-search-bar">
              <input
                className="hero-search-input"
                placeholder="Search by location, name, or country..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button type="submit" className="btn-ss" style={{ borderRadius: 40, padding: '0.5rem 1.4rem' }}>Search</button>
            </div>
          </form>
        </Container>
      </section>

      {/* Categories */}
      <section style={{ paddingBottom: '3rem' }}>
        <Container>
          <h2 style={{ fontFamily: 'var(--ss-font-display)', fontSize: '1.8rem', marginBottom: '1.5rem' }}>Browse by Category</h2>
          <div className="d-flex gap-3 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => navigate(`/listings?category=${encodeURIComponent(cat)}`)}
                style={{
                  background: 'var(--ss-surface)', border: '1.5px solid var(--ss-border)',
                  borderRadius: 12, padding: '0.7rem 1.2rem', cursor: 'pointer',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                  fontSize: '0.85rem', fontWeight: 500, color: 'var(--ss-text)',
                  transition: 'all 0.2s', minWidth: 90,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--ss-primary)'; e.currentTarget.style.color = 'var(--ss-primary)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--ss-border)'; e.currentTarget.style.color = 'var(--ss-text)'; }}
              >
                <span style={{ fontSize: '1.6rem' }}>{CATEGORY_ICONS[cat]}</span>
                {cat}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Listings */}
      <section style={{ paddingBottom: '4rem' }}>
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 style={{ fontFamily: 'var(--ss-font-display)', fontSize: '1.8rem', margin: 0 }}>Latest Listings</h2>
            <button className="btn-ss-outline" onClick={() => navigate('/listings')}>View All →</button>
          </div>
          {loading ? <Spinner /> : (
            <Row className="g-3">
              {listings.map((l) => (
                <Col key={l._id} xs={12} sm={6} md={4} lg={3}>
                  <ListingCard listing={l} wishlist={wishlist} onWishlistChange={loadData} />
                </Col>
              ))}
              {listings.length === 0 && (
                <Col><p style={{ color: 'var(--ss-text-muted)' }}>No listings yet. Be the first to add one!</p></Col>
              )}
            </Row>
          )}
        </Container>
      </section>
    </div>
  );
}
