const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

// Get all products
router.get('/', async (req, res) => {
  try {
    console.log('📦 Fetching all products...');
    const products = await Product.find().sort({ createdAt: -1 });
    console.log(`✅ Found ${products.length} products`);
    res.status(200).json(products);
  } catch (error) {
    console.error('❌ Fetch products error:', error.message);
    res.status(500).json({ message: 'Failed to fetch products', error: error.message });
  }
});

// Get single product
router.get('/:productId', async (req, res) => {
  try {
    const product = await Product.findById(req.params.productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json(product);
  } catch (error) {
    console.error('❌ Fetch product error:', error.message);
    res.status(500).json({ message: 'Failed to fetch product', error: error.message });
  }
});

// Create product
router.post('/', async (req, res) => {
  try {
    const { name, description, price, stock, category, image } = req.body;

    console.log('🍪 Creating product:', { name, price, stock, category });

    // Validate required fields
    if (!name || price === undefined || stock === undefined) {
      console.log('❌ Missing required fields');
      return res.status(400).json({ message: 'Missing required fields: name, price, stock' });
    }

    const product = new Product({
      name,
      description: description || '',
      price: parseFloat(price),
      stock: parseInt(stock),
      category: category || '',
      image: image || null
    });

    console.log('💾 Saving product...');
    await product.save();
    console.log('✅ Product saved:', product._id);

    res.status(201).json({
      message: 'Product created successfully',
      product
    });
  } catch (error) {
    console.error('❌ Create product error:', error.message);
    res.status(500).json({ message: 'Failed to create product', error: error.message });
  }
});

// Update product
router.put('/:productId', async (req, res) => {
  try {
    const { name, description, price, stock, category, image } = req.body;

    console.log('✏️ Updating product:', req.params.productId);

    const updateData = {};
    if (name) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (price !== undefined) updateData.price = parseFloat(price);
    if (stock !== undefined) updateData.stock = parseInt(stock);
    if (category !== undefined) updateData.category = category;
    if (image !== undefined) updateData.image = image;

    updateData.updatedAt = new Date();

    const product = await Product.findByIdAndUpdate(
      req.params.productId,
      updateData,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    console.log('✅ Product updated:', product._id);

    res.status(200).json({
      message: 'Product updated successfully',
      product
    });
  } catch (error) {
    console.error('❌ Update product error:', error.message);
    res.status(500).json({ message: 'Failed to update product', error: error.message });
  }
});

// Delete product
router.delete('/:productId', async (req, res) => {
  try {
    console.log('🗑️ Deleting product:', req.params.productId);
    const product = await Product.findByIdAndDelete(req.params.productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    console.log('✅ Product deleted:', product._id);
    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('❌ Delete product error:', error.message);
    res.status(500).json({ message: 'Failed to delete product', error: error.message });
  }
});

// Search products
router.get('/search/:query', async (req, res) => {
  try {
    const searchQuery = req.params.query;
    console.log('🔍 Searching products:', searchQuery);
    const products = await Product.find({
      $or: [
        { name: { $regex: searchQuery, $options: 'i' } },
        { category: { $regex: searchQuery, $options: 'i' } },
        { description: { $regex: searchQuery, $options: 'i' } }
      ]
    });
    console.log(`✅ Found ${products.length} products`);
    res.status(200).json(products);
  } catch (error) {
    console.error('❌ Search error:', error.message);
    res.status(500).json({ message: 'Search failed', error: error.message });
  }
});

module.exports = router;