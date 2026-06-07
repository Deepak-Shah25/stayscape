import { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { wishlistAPI } from '../services/api';
import ListingCard from '../components/listings/ListingCard';
import Spinner from '../components/common/Spinner';

export default function Wishlist() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const { data } = await wishlistAPI.get();
      setItems(data.wishlist);
    } catch { setItems([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const wishlistIds = items.map((i) => i._id);

  return (
    <div className="page-enter">
      <Container>
        <div className="ss-page-header">
          <h1 className="ss-page-title">❤️ My Wishlist</h1>
          <p style={{ color: 'var(--ss-text-muted)' }}>Your saved properties</p>
        </div>

        {loading ? <Spinner /> : items.length === 0 ? (
          <div className="text-center py-5">
            <div style={{ fontSize: '3rem', marginBottom: 12 }}>🤍</div>
            <h3 style={{ fontFamily: 'var(--ss-font-display)' }}>Nothing saved yet</h3>
            <p style={{ color: 'var(--ss-text-muted)' }}>Tap the heart on any listing to save it here.</p>
          </div>
        ) : (
          <Row className="g-3 pb-4">
            {items.map((l) => (
              <Col key={l._id} xs={12} sm={6} md={4} lg={3}>
                <ListingCard listing={l} wishlist={wishlistIds} onWishlistChange={load} />
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
}
