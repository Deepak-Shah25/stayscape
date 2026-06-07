const Listing = require('../models/Listing');
const Review = require('../models/Review');

// GET /api/listings
exports.getListings = async (req, res) => {
  try {
    const { search, category, sort, page = 1, limit = 12 } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { country: { $regex: search, $options: 'i' } },
      ];
    }
    if (category) query.category = category;

    const sortOptions = {
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      rating: { avgRating: -1 },
      trending: { reviewCount: -1 },
      newest: { createdAt: -1 },
    };
    const sortObj = sortOptions[sort] || { createdAt: -1 };

    const skip = (Number(page) - 1) * Number(limit);
    const [listings, total] = await Promise.all([
      Listing.find(query).sort(sortObj).skip(skip).limit(Number(limit)).populate('owner', 'username'),
      Listing.countDocuments(query),
    ]);

    res.json({
      success: true,
      listings,
      totalPages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
      total,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/listings/:id
exports.getListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id)
      .populate('owner', 'username email')
      .populate({ path: 'reviews', populate: { path: 'author', select: 'username' } });
    if (!listing) return res.status(404).json({ success: false, message: 'Listing not found.' });
    res.json({ success: true, listing });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// POST /api/listings
exports.createListing = async (req, res) => {
  try {
    const { title, description, price, location, country, category } = req.body;
    const images = req.files ? req.files.map((f) => f.path) : [];
    const image = images[0] || req.body.image || '';

    const listing = await Listing.create({
      title, description, price: Number(price),
      location, country, category,
      images, image,
      owner: req.user._id,
    });
    res.status(201).json({ success: true, listing });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// PUT /api/listings/:id
exports.updateListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ success: false, message: 'Listing not found.' });
    if (listing.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to edit this listing.' });
    }

    const updates = { ...req.body };
    if (req.files && req.files.length > 0) {
      updates.images = req.files.map((f) => f.path);
      updates.image = updates.images[0];
    }

    const updated = await Listing.findByIdAndUpdate(req.params.id, updates, {
      new: true, runValidators: true,
    });
    res.json({ success: true, listing: updated });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

// DELETE /api/listings/:id
exports.deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ success: false, message: 'Listing not found.' });
    if (listing.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this listing.' });
    }
    await Review.deleteMany({ listing: listing._id });
    await listing.deleteOne();
    res.json({ success: true, message: 'Listing deleted successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/listings/owner/my-listings
exports.getMyListings = async (req, res) => {
  try {
    const listings = await Listing.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, listings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
