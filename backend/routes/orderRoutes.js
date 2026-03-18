const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// @POST /api/orders (Place order)
router.post('/', protect, async (req, res) => {
  try {
    const { products, deliveryAddress } = req.body;
    if (!products || products.length === 0)
      return res.status(400).json({ message: 'No products in order' });

    let totalPrice = 0;
    const orderProducts = [];
    for (const item of products) {
      const product = await Product.findById(item.productId);
      if (!product) return res.status(404).json({ message: `Product ${item.productId} not found` });
      totalPrice += product.price * item.quantity;
      orderProducts.push({ productId: item.productId, quantity: item.quantity, price: product.price });
    }

    const order = await Order.create({
      userId: req.user._id,
      products: orderProducts,
      totalPrice,
      deliveryAddress,
      paymentMethod: 'Cash on Delivery'
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @GET /api/orders/myorders (User's own orders)
router.get('/myorders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .populate('products.productId', 'title image price')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @GET /api/orders (Admin - all orders)
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('userId', 'name email')
      .populate('products.productId', 'title image price')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @PUT /api/orders/:id/status (Admin)
router.put('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { orderStatus } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
