import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { wishlistAPI } from '../../services/api';
import toast from 'react-hot-toast';

const PLACEHOLDER = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&auto=format&fit=crop';

export default function ListingCard({ listing, wishlist, onWishlistChange }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isSaved = wishlist?.includes(listing._id);

  const toggleWishlist = async (e) => {
    e.stopPropagation();
    if (!user) { toast.error('Log in to save listings'); return; }
    try {
      if (isSaved) {
        await wishlistAPI.remove(listing._id);
        toast.success('Removed from wishlist');
      } else {
        await wishlistAPI.add(listing._id);
        toast.success('Saved to wishlist ❤️');
      }
      onWishlistChange?.();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="listing-card" onClick={() => navigate(`/listings/${listing._id}`)}>
      <div style={{ position: 'relative' }}>
        <img
          src={listing.image || listing.images?.[0] || PLACEHOLDER}
          alt={listing.title}
          className="listing-card-img"
          onError={(e) => { e.target.src = PLACEHOLDER; }}
        />
        <button
          className="wishlist-btn"
          onClick={toggleWishlist}
          style={{ position: 'absolute', top: 10, right: 12, fontSize: '1.4rem', filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' }}
          aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {isSaved ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="listing-card-body">
        <span className="category-badge">{listing.category}</span>
        <div className="listing-card-title text-truncate">{listing.title}</div>
        <div className="listing-card-location">📍 {listing.location}, {listing.country}</div>
        <div className="d-flex justify-content-between align-items-center mt-2">
          <div className="listing-card-price">${listing.price} <span style={{ color: 'var(--ss-text-muted)', fontWeight: 400, fontSize: '0.85rem' }}>/night</span></div>
          {listing.avgRating > 0 && (
            <div style={{ fontSize: '0.85rem' }}>
              <span className="ss-star">★</span> {listing.avgRating.toFixed(1)}
              <span style={{ color: 'var(--ss-text-muted)', marginLeft: 2 }}>({listing.reviewCount})</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
