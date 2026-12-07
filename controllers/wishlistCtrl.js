const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');

const getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user.id }).populate('products');
    return res.status(200).json({ data: { wishlist: wishlist || { products: [] } } });
  } catch (error) {
    console.error('Get wishlist error:', error.message);
    return res.status(500).json({ message: 'Unable to fetch wishlist' });
  }
};

const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    if (!productId) return res.status(400).json({ message: 'Product is required' });
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    let wishlist = await Wishlist.findOne({ user: req.user.id });
    if (!wishlist) {
      wishlist = await Wishlist.create({ user: req.user.id, products: [productId] });
    } else if (!wishlist.products.some(id => id.toString() === productId)) {
      wishlist.products.push(productId);
      await wishlist.save();
    }
    await wishlist.populate('products');
    return res.status(200).json({ data: { wishlist }, message: 'Product added to wishlist' });
  } catch (error) {
    console.error('Add wishlist error:', error.message);
    return res.status(500).json({ message: 'Unable to update wishlist' });
  }
};

const removeFromWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user.id });
    if (!wishlist) return res.status(404).json({ message: 'Wishlist not found' });
    wishlist.products = wishlist.products.filter(id => id.toString() !== req.params.productId);
    await wishlist.save();
    await wishlist.populate('products');
    return res.status(200).json({ data: { wishlist }, message: 'Product removed from wishlist' });
  } catch (error) {
    console.error('Remove wishlist error:', error.message);
    return res.status(500).json({ message: 'Unable to update wishlist' });
  }
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
