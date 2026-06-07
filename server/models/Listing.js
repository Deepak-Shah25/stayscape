const mongoose = require('mongoose');

const CATEGORIES = [
  'Apartments', 'Villas', 'Cabins', 'Treehouses',
  'Beach Houses', 'Farmhouses', 'Luxury Homes', 'Camping Sites',
];

const listingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, required: true, maxlength: 2000 },
    images: [{ type: String }],
    image: { type: String, default: '' }, // primary image (backward compat)
    price: { type: Number, required: true, min: 1 },
    location: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
    category: { type: String, required: true, enum: CATEGORIES, default: 'Apartments' },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Review' }],
    avgRating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

listingSchema.index({ title: 'text', location: 'text', country: 'text' });

module.exports = mongoose.model('Listing', listingSchema);
