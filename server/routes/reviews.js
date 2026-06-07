const express = require('express');
const router = express.Router();
const { addReview, deleteReview } = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

router.post('/:listingId', protect, addReview);
router.delete('/:reviewId', protect, deleteReview);

module.exports = router;
