const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const Product = require('../models/Product');
const { protect } = require('../middleware/authMiddleware');

// @GET /api/reviews/:productId
router.get('/:productId', async (req, res) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId })
      .populate('userId', 'name')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @POST /api/reviews/:productId
router.post('/:productId', protect, async (req, res) => {
  try {
    const { comment, rating } = req.body;
    const existing = await Review.findOne({ userId: req.user._id, productId: req.params.productId });
    if (existing) return res.status(400).json({ message: 'You already reviewed this product' });

    const review = await Review.create({
      userId: req.user._id,
      productId: req.params.productId,
      comment,
      rating
    });

    // Update product average rating
    const reviews = await Review.find({ productId: req.params.productId });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    await Product.findByIdAndUpdate(req.params.productId, {
      averageRating: avgRating.toFixed(1),
      numReviews: reviews.length
    });

    const populated = await review.populate('userId', 'name');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
