const Product = require('../models/Product');

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({}).populate('category').sort({ createdAt: -1 }).limit(200);
    return res.status(200).json({ data: { products } });
  } catch (error) {
    console.error('Fetch products error:', error.message);
    return res.status(500).json({ message: 'Unable to fetch products' });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.productId).populate('category');
    if (!product) return res.status(404).json({ message: 'Product not found' });
    return res.status(200).json({ data: { product } });
  } catch (error) {
    return res.status(400).json({ message: 'Invalid product ID' });
  }
};

const createProduct = async (req, res) => {
  try {
    const { name, price, description, image, category } = req.body;
    if (!name || !description || !image || !Number.isFinite(price) || price < 0) {
      return res.status(400).json({ message: 'Name, description, image URL and a valid non-negative price are required' });
    }
    const product = await Product.create({ name, price, description, image, category });
    return res.status(201).json({ data: { product } });
  } catch (error) {
    console.error('Create product error:', error.message);
    return res.status(400).json({ message: 'Unable to create product' });
  }
};

module.exports = { getAllProducts, getProductById, createProduct };
