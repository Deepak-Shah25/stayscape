const Review = require('../models/Review');
const Listing = require('../models/Listing');

const recalcRating = async (listingId) => {
  const reviews = await Review.find({ listing: listingId });
  const count = reviews.length;
  const avg = count > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / count : 0;
  await Listing.findByIdAndUpdate(listingId, {
    avgRating: Math.round(avg * 10) / 10,
    reviewCount: count,
  });
};

// POST /api/reviews/:listingId
exports.addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const { listingId } = req.params;

    const listing = await Listing.findById(listingId);
    if (!listing) return res.status(404).json({ success: false, message: 'Listing not found.' });

    const existing = await Review.findOne({ listing: listingId, author: req.user._id });
    if (existing) return res.status(409).json({ success: false, message: 'You already reviewed this listing.' });

    const review = await Review.create({
      rating: Number(rating), comment, author: req.user._id, listing: listingId,
    });

    listing.reviews.push(review._id);
    await listing.save();
    await recalcRating(listingId);

    const populated = await review.populate('author', 'username');
    res.status(201).json({ success: true, review: populated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// DELETE /api/reviews/:reviewId
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.reviewId);
    if (!review) return res.status(404).json({ success: false, message: 'Review not found.' });
    if (review.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this review.' });
    }

    await Listing.findByIdAndUpdate(review.listing, { $pull: { reviews: review._id } });
    await review.deleteOne();
    await recalcRating(review.listing);

    res.json({ success: true, message: 'Review deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
