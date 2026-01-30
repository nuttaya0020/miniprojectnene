const express = require('express');
const Order = require('../models/Order');

const router = express.Router();

// Get all orders
router.get('/', async (req, res) => {
  try {
    console.log('📦 Fetching all orders...');
    const orders = await Order.find().sort({ orderDate: -1 });
    console.log(`✅ Found ${orders.length} orders`);
    res.status(200).json(orders);
  } catch (error) {
    console.error('❌ Fetch orders error:', error.message);
    res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
  }
});

// Get single order
router.get('/:orderId', async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(200).json(order);
  } catch (error) {
    console.error('❌ Fetch order error:', error.message);
    res.status(500).json({ message: 'Failed to fetch order', error: error.message });
  }
});

// Create order
router.post('/', async (req, res) => {
  try {
    const { customerName, customerPhone, productName, quantity, totalPrice, orderType, deliveryDate, notes } = req.body;

    console.log('📝 Creating order:', { customerName, productName, quantity, totalPrice });

    // Validate required fields
    if (!customerName || !productName || !quantity || totalPrice === undefined) {
      console.log('❌ Missing required fields');
      return res.status(400).json({ message: 'Missing required fields: customerName, productName, quantity, totalPrice' });
    }

    const order = new Order({
      customerName,
      customerPhone: customerPhone || '',
      productName,
      quantity: parseInt(quantity),
      totalPrice: parseFloat(totalPrice),
      status: 'pending',
      orderType: orderType || 'purchase',
      deliveryDate: deliveryDate || null,
      notes: notes || ''
    });

    console.log('💾 Saving order...');
    await order.save();
    console.log('✅ Order saved:', order._id);

    res.status(201).json({
      message: 'Order created successfully',
      order
    });
  } catch (error) {
    console.error('❌ Create order error:', error.message);
    res.status(500).json({ message: 'Failed to create order', error: error.message });
  }
});

// Update order
router.put('/:orderId', async (req, res) => {
  try {
    const { customerName, customerPhone, productName, quantity, totalPrice, orderType, deliveryDate, notes } = req.body;

    console.log('✏️ Updating order:', req.params.orderId);

    const updateData = {};
    if (customerName) updateData.customerName = customerName;
    if (customerPhone) updateData.customerPhone = customerPhone;
    if (productName) updateData.productName = productName;
    if (quantity !== undefined) updateData.quantity = parseInt(quantity);
    if (totalPrice !== undefined) updateData.totalPrice = parseFloat(totalPrice);
    if (orderType) updateData.orderType = orderType;
    if (deliveryDate) updateData.deliveryDate = deliveryDate;
    if (notes) updateData.notes = notes;

    updateData.updatedAt = new Date();

    const order = await Order.findByIdAndUpdate(
      req.params.orderId,
      updateData,
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    console.log('✅ Order updated:', order._id);

    res.status(200).json({
      message: 'Order updated successfully',
      order
    });
  } catch (error) {
    console.error('❌ Update order error:', error.message);
    res.status(500).json({ message: 'Failed to update order', error: error.message });
  }
});

// Update order status
router.put('/:orderId/status', async (req, res) => {
  try {
    const { status } = req.body;

    console.log('📊 Updating order status:', req.params.orderId, '→', status);

    // Validate status
    const validStatuses = ['pending', 'confirmed', 'ready', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.orderId,
      { status, updatedAt: new Date() },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    console.log('✅ Order status updated:', order._id);

    res.status(200).json({
      message: 'Order status updated successfully',
      order
    });
  } catch (error) {
    console.error('❌ Update status error:', error.message);
    res.status(500).json({ message: 'Failed to update order status', error: error.message });
  }
});

// Delete order
router.delete('/:orderId', async (req, res) => {
  try {
    console.log('🗑️ Deleting order:', req.params.orderId);
    const order = await Order.findByIdAndDelete(req.params.orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    console.log('✅ Order deleted:', order._id);
    res.status(200).json({ message: 'Order deleted successfully' });
  } catch (error) {
    console.error('❌ Delete order error:', error.message);
    res.status(500).json({ message: 'Failed to delete order', error: error.message });
  }
});

// Get orders by status
router.get('/status/:status', async (req, res) => {
  try {
    const validStatuses = ['pending', 'confirmed', 'ready', 'completed', 'cancelled'];
    if (!validStatuses.includes(req.params.status)) {
      return res.status(400).json({ message: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });
    }

    console.log('📊 Fetching orders by status:', req.params.status);
    const orders = await Order.find({ status: req.params.status }).sort({ orderDate: -1 });
    console.log(`✅ Found ${orders.length} orders`);
    res.status(200).json(orders);
  } catch (error) {
    console.error('❌ Fetch orders error:', error.message);
    res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
  }
});

// Get statistics
router.get('/stats/summary', async (req, res) => {
  try {
    console.log('📊 Fetching order statistics...');
    const totalOrders = await Order.countDocuments();
    const pendingOrders = await Order.countDocuments({ status: 'pending' });
    const completedOrders = await Order.countDocuments({ status: 'completed' });
    const totalRevenue = await Order.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } }
    ]);

    const stats = {
      totalOrders,
      pendingOrders,
      completedOrders,
      totalRevenue: totalRevenue.length > 0 ? totalRevenue[0].total : 0
    };

    console.log('✅ Statistics:', stats);
    res.status(200).json(stats);
  } catch (error) {
    console.error('❌ Fetch statistics error:', error.message);
    res.status(500).json({ message: 'Failed to fetch statistics', error: error.message });
  }
});

module.exports = router;