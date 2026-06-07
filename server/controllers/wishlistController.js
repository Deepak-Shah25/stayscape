const User = require('../models/User');
const Listing = require('../models/Listing');

// GET /api/wishlist
exports.getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('wishlist');
    res.json({ success: true, wishlist: user.wishlist });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/wishlist/:listingId
exports.addToWishlist = async (req, res) => {
  try {
    const { listingId } = req.params;
    const listing = await Listing.findById(listingId);
    if (!listing) return res.status(404).json({ success: false, message: 'Listing not found.' });

    const user = await User.findById(req.user._id);
    if (user.wishlist.includes(listingId)) {
      return res.status(409).json({ success: false, message: 'Already in wishlist.' });
    }
    user.wishlist.push(listingId);
    await user.save();
    res.json({ success: true, message: 'Added to wishlist.', wishlist: user.wishlist });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE /api/wishlist/:listingId
exports.removeFromWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.wishlist = user.wishlist.filter((id) => id.toString() !== req.params.listingId);
    await user.save();
    res.json({ success: true, message: 'Removed from wishlist.', wishlist: user.wishlist });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
